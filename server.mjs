import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const GEMINI_MODEL = "gemini-4-hydrogen";
const DEFAULT_MISTRAL_BASE_URL = "https://api.mistral.ai/v1";
const DEFAULT_MISTRAL_MODEL = "mistral-large-latest";
const INLINE_DATA_LIMIT_BYTES = 10 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

const ALLOWED_EXTENSIONS = new Map([
  [".pdf", "application/pdf"],
  [".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  [".xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  [".pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
]);

const BLOCKED_PATHS = new Set([
  "/server.js",
  "/server.mjs",
  "/package.json",
  "/package-lock.json",
  "/metadata.json",
  "/.env",
  "/.env.example",
]);

app.use(express.json({ limit: "2mb" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_BYTES, files: 1 },
});

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getMistralConfig() {
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) return null;
  const rawBase = (process.env.MISTRAL_BASE_URL || DEFAULT_MISTRAL_BASE_URL).trim();
  let parsed;
  try {
    parsed = new URL(rawBase);
  } catch {
    throw new Error("Invalid MISTRAL_BASE_URL configuration on server.");
  }
  if (!["https:", "http:"].includes(parsed.protocol)) {
    throw new Error("MISTRAL_BASE_URL must use http or https.");
  }
  const baseUrl = rawBase.replace(/\/+$/, "");
  const model = (process.env.MISTRAL_MODEL || DEFAULT_MISTRAL_MODEL).trim();
  return { apiKey, baseUrl, model };
}

async function callMistralChat({ messages, jsonMode = false }) {
  const cfg = getMistralConfig();
  if (!cfg) {
    const err = new Error("MISTRAL_API_KEY n’est pas configurée sur le serveur. Ajoutez-la dans Settings > Secrets ou utilisez le mode manuel Mistral ESR.");
    err.status = 503;
    throw err;
  }
  const body = {
    model: cfg.model,
    messages,
  };
  if (jsonMode) {
    body.response_format = { type: "json_object" };
  }
  const response = await fetch(`${cfg.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cfg.apiKey}`,
    },
    body: JSON.stringify(body),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = payload?.message || payload?.error?.message || `Mistral API HTTP ${response.status}`;
    const err = new Error(detail);
    err.status = response.status;
    throw err;
  }
  const content = payload?.choices?.[0]?.message?.content;
  const text = Array.isArray(content)
    ? content.map((c) => (typeof c === "string" ? c : c?.text || "")).join("")
    : (content || "");
  return { text, model: payload?.model || cfg.model };
}

async function extractPdfViaMistralOcr(fileBuffer) {
  const cfg = getMistralConfig();
  if (!cfg) {
    const err = new Error("MISTRAL_API_KEY n’est pas configurée sur le serveur.");
    err.status = 503;
    throw err;
  }
  const response = await fetch(`${cfg.baseUrl}/ocr`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cfg.apiKey}`,
    },
    body: JSON.stringify({
      model: "mistral-ocr-latest",
      document: {
        type: "document_url",
        document_url: `data:application/pdf;base64,${fileBuffer.toString("base64")}`,
      },
    }),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = payload?.message || payload?.error?.message || `Mistral OCR HTTP ${response.status}`;
    const err = new Error(detail);
    err.status = response.status;
    throw err;
  }
  const pages = Array.isArray(payload?.pages) ? payload.pages : [];
  return pages
    .map((page, idx) => `--- Page ${idx + 1} ---\n${page?.markdown || ""}`)
    .join("\n\n")
    .slice(0, 120_000);
}

function sanitizeHttpUrl(uri) {
  if (typeof uri !== "string") return null;
  try {
    const parsed = new URL(uri);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function parseStructuredJson(rawText) {
  const trimmed = String(rawText || "").trim();
  const fenced = /^```(?:json)?\s*([\s\S]*?)\s*```$/i.exec(trimmed);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    const err = new Error("La réponse structurée du modèle n’est pas un JSON valide. Réessayez l’analyse.");
    err.status = 502;
    throw err;
  }
}

function formatApiError(error) {
  const status = Number(error?.status) || Number(error?.statusCode) || 500;
  const msg = String(error?.message || "Erreur serveur inattendue.");
  if (status === 403 || msg.includes("PERMISSION_DENIED") || msg.includes("API_KEY_INVALID")) {
    return { status: 403, error: "Clé API Gemini invalide ou non autorisée. Vérifiez Settings > Secrets." };
  }
  if (status === 429 || msg.includes("RESOURCE_EXHAUSTED")) {
    return { status: 429, error: "Quota API dépassé. Réessayez dans un instant ou vérifiez votre quota dans Settings > Secrets." };
  }
  return { status: status >= 400 && status < 600 ? status : 500, error: msg };
}

function resolveMimeType(file) {
  const ext = path.extname(file.originalname || "").toLowerCase();
  const allowedMime = ALLOWED_EXTENSIONS.get(ext);
  if (!allowedMime) return null;
  return allowedMime;
}

const DOC_SUMMARY_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Document title or topic." },
    document_type: { type: Type.STRING, description: "Type of document (syllabus, rubric, lab sheet, slide deck, table, article, etc.)." },
    summary: { type: Type.STRING, description: "Concise executive summary grounded strictly in the document." },
    key_points: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "5 to 8 key findings or takeaways grounded in the file.",
    },
    extracted_data: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING },
          value: { type: Type.STRING },
          source_location: { type: Type.STRING },
        },
        required: ["label", "value"],
      },
      description: "Structured facts, numbers, dates, criteria, or metrics extracted from the file.",
    },
    didactic_signals: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Pedagogical observations: stated objectives, student tasks, assessment criteria, AI rules, or blind spots.",
    },
    limitations: {
      type: Type.STRING,
      description: "What is missing or cannot be inferred from this document alone.",
    },
  },
  required: ["title", "document_type", "summary", "key_points", "extracted_data", "didactic_signals"],
};

const DOC_SITUATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    discipline: { type: Type.STRING },
    niveau: { type: Type.STRING },
    objectifs: { type: Type.ARRAY, items: { type: Type.STRING } },
    taches: { type: Type.ARRAY, items: { type: Type.STRING } },
    effectif: { type: Type.INTEGER, nullable: true },
    presentiel_minutes: { type: Type.INTEGER, nullable: true },
    asynchrone_minutes: { type: Type.INTEGER, nullable: true },
    ressources: { type: Type.STRING, nullable: true },
    assistance: { type: Type.STRING, nullable: true },
    evaluation: { type: Type.STRING, nullable: true },
    observations: { type: Type.ARRAY, items: { type: Type.STRING } },
    extraction_notes: { type: Type.STRING },
  },
  required: ["discipline", "niveau", "objectifs", "taches", "observations", "extraction_notes"],
};

// Capabilities discovery (booleans only, never secrets)
app.get("/api/capabilities", (_req, res) => {
  res.json({
    gemini: Boolean(process.env.GEMINI_API_KEY),
    mistral: Boolean(process.env.MISTRAL_API_KEY),
    geminiModel: GEMINI_MODEL,
    mistralModel: (process.env.MISTRAL_MODEL || DEFAULT_MISTRAL_MODEL).trim(),
  });
});

// Direct C1 analysis / revision (Gemini or Mistral AI)
app.post("/api/ai/analyze", async (req, res) => {
  try {
    const {
      prompt,
      provider = "gemini",
      language = "fr",
      previousResponse = null,
      correctionPrompt = null,
    } = req.body || {};

    if (!["gemini", "mistral"].includes(provider)) {
      return res.status(400).json({ error: "Fournisseur IA invalide (gemini ou mistral attendu)." });
    }
    if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 250_000) {
      return res.status(400).json({ error: "Consignes manquantes ou trop volumineuses." });
    }
    if (correctionPrompt && (typeof correctionPrompt !== "string" || correctionPrompt.length > 50_000)) {
      return res.status(400).json({ error: "Demande de correction invalide." });
    }

    const langRule = language === "en"
      ? "Respond with a single valid C1 JSON object. Write narrative strings in English and preserve exact C1 JSON keys and technical enum literals."
      : "Renvoyer un unique objet JSON C1 valide. Rédiger les textes narratifs en français et conserver exactement les clés JSON et valeurs énumérées techniques.";

    if (provider === "mistral") {
      const messages = [
        { role: "system", content: langRule },
        { role: "user", content: prompt },
      ];
      if (previousResponse && correctionPrompt) {
        messages.push({ role: "assistant", content: String(previousResponse) });
        messages.push({ role: "user", content: correctionPrompt });
      }
      const { text, model } = await callMistralChat({ messages, jsonMode: true });
      return res.json({ raw: text, provider: "mistral", model });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({ error: "GEMINI_API_KEY n’est pas configurée sur le serveur. Vérifiez Settings > Secrets." });
    }

    const contents = previousResponse && correctionPrompt
      ? [
          { role: "user", parts: [{ text: prompt }] },
          { role: "model", parts: [{ text: String(previousResponse) }] },
          { role: "user", parts: [{ text: correctionPrompt }] },
        ]
      : prompt;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        systemInstruction: langRule,
        responseMimeType: "application/json",
      },
    });

    return res.json({ raw: response.text || "", provider: "gemini", model: GEMINI_MODEL });
  } catch (error) {
    const formatted = formatApiError(error);
    return res.status(formatted.status).json({ error: formatted.error });
  }
});

// Document & file analysis (.pdf, .docx, .xlsx, .pptx)
app.post("/api/ai/document", (req, res, next) => {
  upload.single("file")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({ error: "Le fichier dépasse la limite de 15 Mo." });
      }
      return res.status(400).json({ error: err.message });
    }
    if (err) return res.status(400).json({ error: err.message });
    next();
  });
}, async (req, res) => {
  let uploadedFile = null;
  let ai = null;
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: "Aucun fichier reçu." });
    }
    const mimeType = resolveMimeType(file);
    if (!mimeType) {
      return res.status(400).json({
        error: "Format non pris en charge. Formats acceptés : PDF (.pdf), Word (.docx), Excel (.xlsx), PowerPoint (.pptx).",
      });
    }

    const mode = String(req.body?.mode || "summary");
    const provider = String(req.body?.provider || "gemini");
    const language = req.body?.language === "en" ? "en" : "fr";
    const question = typeof req.body?.question === "string" ? req.body.question.trim().slice(0, 3000) : "";

    if (!["summary", "extract_situation", "qa"].includes(mode)) {
      return res.status(400).json({ error: "Mode d’analyse invalide." });
    }
    if (!["gemini", "mistral"].includes(provider)) {
      return res.status(400).json({ error: "Fournisseur IA invalide." });
    }
    if (mode === "qa" && !question) {
      return res.status(400).json({ error: "Saisissez une question à poser sur le document." });
    }

    const langDirective = language === "en"
      ? "Write all narrative text in English."
      : "Rédiger tous les textes narratifs en français.";

    let instruction = "";
    if (mode === "summary") {
      instruction = `${langDirective} Analyze the uploaded file strictly based on its contents. Never invent facts not present in the file. Summarize key points, extract structured data (figures, dates, grading criteria, schedules, tables) with source locations (page/slide/sheet/section), and highlight pedagogical/didactic signals (learning objectives, student tasks, evaluation criteria, AI guidance, or potential blind spots).`;
    } else if (mode === "extract_situation") {
      instruction = `${langDirective} Extract a Didalens teaching situation strictly from this uploaded course document (syllabus, assignment brief, rubric, slide deck, or worksheet). Fill discipline, niveau (academic level), objectifs (array of clear objectives), taches (array of student tasks), optional integers effectif / presentiel_minutes / asynchrone_minutes (null if not mentioned), ressources, assistance (AI/tool rules if stated), evaluation, and observations (empty array if no student work is observed). Never fabricate missing numbers. Explain what was missing in extraction_notes.`;
    } else {
      instruction = `${langDirective} Answer the user's question strictly grounded in the uploaded file. Cite exact page, slide, sheet, or section references whenever possible. If the document does not contain the answer, state it explicitly instead of guessing.\n\nQuestion: ${question}`;
    }

    if (provider === "mistral") {
      if (mimeType !== "application/pdf") {
        return res.status(400).json({
          error: "L’analyse native des fichiers Office (.docx, .xlsx, .pptx) utilise Gemini (gemini-4-hydrogen). Sélectionnez Gemini pour ce format, ou importez un PDF pour utiliser Mistral OCR.",
        });
      }
      const extractedText = await extractPdfViaMistralOcr(file.buffer);
      const schemaHint = mode === "summary"
        ? "Return valid JSON with keys: title (string), document_type (string), summary (string), key_points (string[]), extracted_data ({label, value, source_location}[]), didactic_signals (string[]), limitations (string)."
        : mode === "extract_situation"
          ? "Return valid JSON with keys: discipline, niveau, objectifs (string[]), taches (string[]), effectif (int|null), presentiel_minutes (int|null), asynchrone_minutes (int|null), ressources (string|null), assistance (string|null), evaluation (string|null), observations (string[]), extraction_notes (string)."
          : "Answer in clear structured prose with page citations.";
      const { text, model } = await callMistralChat({
        messages: [
          { role: "system", content: `${instruction}\n${schemaHint}` },
          { role: "user", content: `Document (${file.originalname}):\n\n${extractedText}` },
        ],
        jsonMode: mode !== "qa",
      });
      if (mode === "qa") {
        return res.json({ mode, provider: "mistral", model, fileName: file.originalname, mimeType, answer: text });
      }
      return res.json({ mode, provider: "mistral", model, fileName: file.originalname, mimeType, data: parseStructuredJson(text) });
    }

    ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({ error: "GEMINI_API_KEY n’est pas configurée sur le serveur. Vérifiez Settings > Secrets." });
    }

    let filePart;
    if (file.size <= INLINE_DATA_LIMIT_BYTES) {
      filePart = {
        inlineData: {
          mimeType,
          data: file.buffer.toString("base64"),
        },
      };
    } else {
      const safeDisplayName = path.basename(file.originalname || "document").replace(/[^\w.\-]/g, "_").slice(0, 80);
      uploadedFile = await ai.files.upload({
        file: new Blob([file.buffer], { type: mimeType }),
        config: { mimeType, displayName: safeDisplayName },
      });
      filePart = {
        fileData: {
          fileUri: uploadedFile.uri,
          mimeType: uploadedFile.mimeType || mimeType,
        },
      };
    }

    const config = {
      systemInstruction: "You are a rigorous higher-education didactic document analyst. Stay strictly grounded in the uploaded file and distinguish explicit facts from missing information.",
    };
    if (mode === "summary") {
      config.responseMimeType = "application/json";
      config.responseSchema = DOC_SUMMARY_SCHEMA;
    } else if (mode === "extract_situation") {
      config.responseMimeType = "application/json";
      config.responseSchema = DOC_SITUATION_SCHEMA;
    }

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: { parts: [filePart, { text: instruction }] },
      config,
    });

    const rawText = (response.text || "").trim();
    if (mode === "qa") {
      return res.json({
        mode,
        provider: "gemini",
        model: GEMINI_MODEL,
        fileName: file.originalname,
        mimeType,
        answer: rawText,
      });
    }

    return res.json({
      mode,
      provider: "gemini",
      model: GEMINI_MODEL,
      fileName: file.originalname,
      mimeType,
      data: parseStructuredJson(rawText),
    });
  } catch (error) {
    const formatted = formatApiError(error);
    return res.status(formatted.status).json({ error: formatted.error });
  } finally {
    if (ai && uploadedFile?.name) {
      ai.files.delete({ name: uploadedFile.name }).catch(() => {});
    }
  }
});

// Grounded didactic web research (Gemini googleSearch grounding or Mistral synthesis)
app.post("/api/ai/research", async (req, res) => {
  try {
    const {
      query,
      discipline = "",
      level = "",
      language = "fr",
      provider = "gemini",
    } = req.body || {};

    if (typeof query !== "string" || !query.trim() || query.length > 4000) {
      return res.status(400).json({ error: "Saisissez une question de recherche didactique (max 4000 caractères)." });
    }
    if (!["gemini", "mistral"].includes(provider)) {
      return res.status(400).json({ error: "Fournisseur IA invalide." });
    }

    const langDirective = language === "en"
      ? "Write the entire research synthesis in English."
      : "Rédige l’intégralité de la synthèse de recherche en français.";

    const contextLines = [
      discipline ? `Discipline: ${String(discipline).slice(0, 200)}` : null,
      level ? `Niveau / Level: ${String(level).slice(0, 200)}` : null,
    ].filter(Boolean).join("\n");

    const researchPrompt = [
      langDirective,
      "Conduct a rigorous educational & didactic research synthesis for a higher-education teacher.",
      "Structure your answer clearly with:",
      "1. Key findings & consensus (distinguishing empirical evidence from conceptual frameworks)",
      "2. Concrete teaching & assessment implications (including AI-assisted contexts when relevant)",
      "3. Methodological limits & points of vigilance",
      "4. Suggested reference identifiers (author/institution + year + title) that can be added to source_refs.",
      contextLines ? `\nContext:\n${contextLines}` : "",
      `\nResearch question:\n${query.trim()}`,
    ].join("\n");

    if (provider === "mistral") {
      const { text, model } = await callMistralChat({
        messages: [
          {
            role: "system",
            content: "You are a rigorous higher-education didactics researcher. Never fabricate DOIs or URLs; clearly mark any reference that requires verification against primary sources.",
          },
          { role: "user", content: researchPrompt },
        ],
      });
      return res.json({
        provider: "mistral",
        model,
        report: text,
        sources: [],
        searchQueries: [],
        webGrounded: false,
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({ error: "GEMINI_API_KEY n’est pas configurée sur le serveur. Vérifiez Settings > Secrets." });
    }

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: researchPrompt,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: "You are a rigorous higher-education didactics researcher. Ground your synthesis in reliable academic, institutional, and peer-reviewed web sources returned by Google Search. Do not fabricate citations.",
      },
    });

    const grounding = response.candidates?.[0]?.groundingMetadata;
    const chunks = Array.isArray(grounding?.groundingChunks) ? grounding.groundingChunks : [];
    const seen = new Set();
    const sources = [];
    for (const chunk of chunks) {
      const safeUri = sanitizeHttpUrl(chunk?.web?.uri);
      if (!safeUri || seen.has(safeUri)) continue;
      seen.add(safeUri);
      sources.push({
        title: String(chunk?.web?.title || safeUri).slice(0, 240),
        uri: safeUri,
      });
    }
    const searchQueries = Array.isArray(grounding?.webSearchQueries)
      ? grounding.webSearchQueries.map((q) => String(q)).slice(0, 12)
      : [];

    return res.json({
      provider: "gemini",
      model: GEMINI_MODEL,
      report: response.text || "",
      sources,
      searchQueries,
      webGrounded: true,
    });
  } catch (error) {
    const formatted = formatApiError(error);
    return res.status(formatted.status).json({ error: formatted.error });
  }
});

// Block server & config files from static serving
app.use((req, res, next) => {
  const normalizedPath = req.path.toLowerCase();
  if (
    BLOCKED_PATHS.has(normalizedPath) ||
    normalizedPath.startsWith("/node_modules/") ||
    normalizedPath === "/node_modules"
  ) {
    return res.status(404).send("Not Found");
  }
  next();
});

app.use(express.static(path.resolve(__dirname), { dotfiles: "deny" }));

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
