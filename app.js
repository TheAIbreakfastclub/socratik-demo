"use strict";

const $ = (id) => document.getElementById(id);
const controls = {
  H01: "Structure", H02: "Durées", H03: "Contraintes",
  H04: "Couverture individuelle", H05: "Observations", H06: "Références",
};
const labels = {
  CONFORME: "Conforme", NON_CONFORME: "Non conforme",
  INDETERMINE: "Indéterminé", REVUE_HUMAINE_REQUISE: "À examiner",
};
const textFields = ["id", "discipline", "niveau", "ressources", "assistance", "evaluation"];
const listFields = ["objectifs", "taches", "observations", "source_refs"];
const timeFields = ["presentiel_minutes", "asynchrone_minutes"];
const resources = globalThis.SocratikResources;
const cases = resources.cas;
let base = {};
const histories = new Map();
const prompts = new Map();
let active = [];
let selected = 0;
let busy = false;
let imported = null;
const MAX_FILE = 2_000_000;

function note(message, error = false) {
  $("notice").textContent = message;
  $("notice").classList.toggle("error", error);
}

function go(step, focus = true) {
  for (const panel of document.querySelectorAll("[data-panel]")) panel.hidden = panel.dataset.panel !== step;
  for (const button of document.querySelectorAll("[data-step]")) {
    if (button.dataset.step === step) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  }
  if (focus) document.querySelector(`[data-panel="${step}"] h2`).focus();
}

function element(tag, value) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  return node;
}

function loadSituation(value) {
  base = value;
  const options = resources.options_cas[value.id];
  $("domain-pack").value = options?.domaine ?? "";
  $("analysis-language").value = options?.langue ?? "fr";
  for (const field of textFields) $(field).value = value[field] ?? "";
  for (const field of listFields) $(field).value = (value[field] ?? []).join("\n");
  $("effectif").value = value.effectif ?? "";
  for (const field of ["nombre", "taille"]) $(field).value = value.groupes?.[field] ?? "";
  for (const field of timeFields) $(field).value = value.contraintes?.[field] ?? "";
  $("response").value = "";
  $("response-file").value = "";
  imported = null;
  situationChanged();
}

function situation() {
  const data = {...base, fictif: true};
  for (const field of textFields) {
    const value = $(field).value.trim();
    if (value || field in base || field === "id") data[field] = value || null;
  }
  for (const field of listFields) {
    const values = $(field).value.split("\n").map((line) => line.trim()).filter(Boolean);
    if (values.length || field in base || ["objectifs", "taches"].includes(field)) data[field] = values;
  }
  for (const field of ["effectif", "nombre", "taille", ...timeFields]) {
    if (!$(field).validity.valid) throw new Error("Vérifiez les valeurs numériques de la situation.");
  }
  const number = (field) => $(field).value === "" ? null : Number($(field).value);
  if (["effectif", "nombre", "taille", ...timeFields].some(
    (field) => number(field) !== null && !Number.isSafeInteger(number(field)),
  )) throw new Error("Utilisez des entiers dans la plage prise en charge.");
  if ($("effectif").value || "effectif" in base) data.effectif = number("effectif");
  const nombre = number("nombre"), taille = number("taille");
  if (nombre !== null || taille !== null || "groupes" in base) {
    if ((nombre === null) !== (taille === null)) throw new Error("Renseignez le nombre et la taille des groupes.");
    data.groupes = nombre === null && taille === null ? null : {nombre, taille};
  }
  const constraints = {...base.contraintes};
  for (const field of timeFields) {
    if ($(field).value || field in constraints) constraints[field] = number(field);
  }
  if (Object.keys(constraints).length) data.contraintes = constraints;
  return data;
}

function scenarioKey(data) {
  return JSON.stringify(data, (_, value) => {
    if (!value || Array.isArray(value) || typeof value !== "object") return value;
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, value[key]]));
  });
}

function promptOptions() {
  return {domaine: $("domain-pack").value, langue: $("analysis-language").value};
}

function analysisInstruction(language) {
  return language === "en"
    ? "Write narrative field values in English, regardless of the input language. Preserve C1 JSON keys, exact skill names, technical enumerated values and identifiers."
    : "Rédiger les valeurs narratives en français, quelle que soit la langue de la situation. Conserver les clés JSON C1, les noms exacts des compétences, les valeurs techniques énumérées et les identifiants.";
}

function promptKey(data, options) {
  return scenarioKey({data, options});
}

function requiredSituation() {
  for (const id of ["id", "discipline", "niveau", "objectifs", "taches"]) {
    if (!$(id).value.trim()) {
      go("1", false);
      $(id).focus();
      throw new Error("Renseignez l’identifiant, la discipline, le niveau, les objectifs et les tâches.");
    }
  }
  return situation();
}

function situationChanged() {
  $("prompt").value = "";
  $("copy-prompt").disabled = true;
  $("download-prompt").disabled = true;
  $("case-note").textContent = resources.demos_langues[$("cas").value]
    ? "Le bouton de démonstration rejoue les deux réponses simulées de ce cas."
    : "Utilisez des données fictives sans informations personnelles.";
  try { active = histories.get(scenarioKey(situation())) ?? []; }
  catch { active = []; }
  selected = Math.max(0, active.length - 1);
  render();
}

function statuses(attempt, id) {
  return [...new Set(attempt.rapport.controles.filter(
    (item) => item.controle === id && item.type === "automatique").map((item) => item.statut))];
}

function render() {
  $("results").hidden = !active.length;
  $("no-result").hidden = Boolean(active.length);
  for (const id of ["export", "export-json", "report-attempt"]) $(id).disabled = !active.length;
  if (!active.length) {
    $("comparison").replaceChildren();
    $("report-attempt").replaceChildren();
    $("correction-box").hidden = true;
    return;
  }
  const table = element("table");
  const header = table.createTHead().insertRow();
  for (const title of ["Contrôle", ...active.map((item, i) => `Tentative ${i + 1} · ${item.origine}`)]) {
    const th = element("th", title);
    th.scope = "col";
    header.append(th);
  }
  const body = table.createTBody();
  for (const [id, label] of Object.entries(controls)) {
    const row = body.insertRow();
    const heading = element("th", `${id} · ${label}`);
    heading.scope = "row";
    row.append(heading);
    for (const attempt of active) {
      const cell = row.insertCell();
      for (const status of statuses(attempt, id)) {
        const line = element("div", labels[status]);
        line.className = status;
        cell.append(line);
      }
    }
  }
  $("comparison").replaceChildren(table);
  for (const id of ["attempt", "report-attempt"]) {
    $(id).replaceChildren(...active.map((item, i) => {
      const option = element("option", `${i + 1} · ${item.origine}`);
      option.value = i;
      return option;
    }));
    $(id).value = selected;
  }
  renderDiagnostic();
}

function renderDiagnostic() {
  const attempt = active[selected];
  if (!attempt) return;
  $("diagnostic").replaceChildren(...Object.entries(controls).map(([id, label]) => {
    const card = element("article");
    card.className = "control";
    card.append(element("h3", `${id} · ${label}`));
    const list = element("ul");
    for (const item of attempt.rapport.controles.filter((entry) => entry.controle === id)) {
      const line = element("li");
      const status = element("span", `${labels[item.statut]} · `);
      status.className = `badge ${item.statut}`;
      line.append(status, document.createTextNode(item.message));
      list.append(line);
    }
    card.append(list);
    return card;
  }));
  $("correction-box").hidden = !attempt.correction;
  $("correction").value = attempt.correction ?? "";
  $("archived-response").value = attempt.reponse_brute;
}

async function check(data, raw, origin, options = promptOptions()) {
  if (!raw.trim()) throw new Error("Collez ou chargez une réponse avant le contrôle.");
  const bytes = new TextEncoder().encode(raw);
  if (bytes.length > MAX_FILE) throw new Error("La réponse dépasse 2 Mo.");
  const findings = SocratikHarness.audit(raw, data);
  const digest = globalThis.crypto?.subtle ? await crypto.subtle.digest("SHA-256", bytes) : null;
  const hash = digest ? Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("") : null;
  const correction = SocratikHarness.correction(data, findings);
  const result = {
    rapport: {mode: origin.startsWith("Simulation") ? "SIMULATED" : "MANUAL_ESR",
      version_contrat: "C1", situation_id: data.id, sha256_reponse_brute: hash, controles: findings},
    correction: correction ? correction + "\n" + analysisInstruction(options.langue) + "\n" : null,
  };
  const key = scenarioKey(data);
  const attempts = histories.get(key) ?? [];
  attempts.push({...result, origine: origin, reponse_brute: raw,
    options_analyse: options,
    prompt_prepare: origin.startsWith("Simulation") ? null : prompts.get(promptKey(data, options)) ?? null});
  histories.set(key, attempts);
  if (key === scenarioKey(situation())) {
    active = attempts;
    selected = attempts.length - 1;
    render();
  }
}

function action(id, callback) {
  $(id).addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    $(id).disabled = true;
    try { await callback(); }
    catch (error) { note(error.message, true); }
    finally { $(id).disabled = false; busy = false; }
  });
}

async function copy(id) {
  const field = $(id);
  try {
    await navigator.clipboard.writeText(field.value);
    note("Copié dans le presse-papiers.");
  } catch {
    field.focus();
    field.select();
    note("Texte sélectionné. Copiez-le avec Ctrl+C.");
  }
}

function download(filename, text, type) {
  const url = URL.createObjectURL(new Blob([text], {type}));
  const link = element("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportData(asJSON) {
  const data = situation();
  if (!active.length) return;
  if (asJSON) {
    download("socratik-traces.json", JSON.stringify({situation: data, tentatives: active}, null, 2),
      "application/json");
    return;
  }
  const text = [
    "Socratik — Rapport enseignant", `Situation ${data.id} · ${data.discipline} · ${data.niveau}`,
    "", "Objectifs", ...data.objectifs.map((item) => `- ${item}`),
    "", "Tâches", ...data.taches.map((item) => `- ${item}`),
    ...active.flatMap((item, i) => [
      "", `Tentative ${i + 1} · ${item.origine}`, `SHA-256 ${item.rapport.sha256_reponse_brute ?? "indisponible"}`,
      ...item.rapport.controles.map((entry) =>
        `${entry.controle} ${controls[entry.controle]} — ${labels[entry.statut]} — ${entry.message}`),
      ...(item.correction ? ["", item.correction] : []),
    ]),
  ].join("\n");
  download("socratik-rapport.txt", text, "text/plain;charset=utf-8");
}

$("cas").addEventListener("change", () => loadSituation(cases[$("cas").value] ?? {id: "SITUATION-01"}));
for (const id of [...textFields, ...listFields, "effectif", "nombre", "taille", ...timeFields]) {
  $(id).addEventListener("input", situationChanged);
}
for (const id of ["domain-pack", "analysis-language"]) $(id).addEventListener("change", situationChanged);
for (const id of ["attempt", "report-attempt"]) {
  $(id).addEventListener("change", () => { selected = Number($(id).value); render(); });
}
for (const button of document.querySelectorAll("[data-step]")) {
  button.addEventListener("click", () => go(button.dataset.step));
}
action("next-situation", async () => { requiredSituation(); go("2"); });
$("next-report").addEventListener("click", () => go("4"));
$("copy-prompt").addEventListener("click", () => copy("prompt"));
$("download-prompt").addEventListener("click", () =>
  download("socratik-prompt-esr.json", $("prompt").value, "application/json"));
$("copy-correction").addEventListener("click", () => copy("correction"));
$("export").addEventListener("click", () => exportData(false));
$("export-json").addEventListener("click", () => exportData(true));
action("prompt-button", async () => {
  const data = requiredSituation();
  const options = promptOptions();
  const pack = resources.packs[options.domaine];
  const prompt = JSON.stringify({
    instructions_systeme: {
      ...resources.prompt.instructions_systeme,
      langue_analyse: analysisInstruction(options.langue),
      ...(pack ? {usage_domaine: "Mobiliser les repères du domaine dans DS01, DS02 et DS03. Ils ne remplacent ni les données de la situation ni une référence disciplinaire fournie au titre de C1."} : {}),
    },
    ressources_scientifiques: [
      ...resources.prompt.ressources_scientifiques,
      ...(pack ? [{domaine: pack.titre, dossier_de_references: pack.reperes}] : []),
    ],
    situation_pedagogique: data,
  }, null, 2) + "\n";
  prompts.set(promptKey(data, options), prompt);
  $("prompt").value = prompt;
  $("copy-prompt").disabled = false;
  $("download-prompt").disabled = false;
  note("Prompt prêt à copier dans Le Chat ESR.");
});
$("response").addEventListener("input", () => { imported = null; $("response-file").value = ""; });
$("response-file").addEventListener("change", async () => {
  imported = null;
  const [file] = $("response-file").files;
  if (!file) return;
  try {
    if (file.size > MAX_FILE) throw new Error("Le fichier dépasse 2 Mo.");
    const raw = new TextDecoder("utf-8", {fatal: true, ignoreBOM: true}).decode(await file.arrayBuffer());
    if ($("response-file").files[0] !== file) return;
    $("response").value = raw;
    imported = {raw, displayed: $("response").value};
    note("Fichier chargé. Lancez le contrôle.");
  } catch {
    if ($("response-file").files[0] !== file) return;
    $("response").value = "";
    $("response-file").value = "";
    note("Fichier illisible. Choisissez un fichier UTF-8 d’au plus 2 Mo.", true);
  }
});
action("check", async () => {
  const value = $("response").value;
  const original = imported?.displayed === value ? imported : null;
  await check(requiredSituation(), original?.raw ?? value, original ? "Fichier importé" : "Réponse collée");
  go("3");
  note("Tentative contrôlée. Les écarts et les points à examiner sont dans le diagnostic.");
});
action("demo", async () => {
  const selectedCase = $("cas").value;
  const demo = resources.demos_langues[selectedCase];
  const id = demo ? selectedCase : "CAS-02";
  $("cas").value = id;
  loadSituation(cases[id]);
  const data = situation();
  for (const response of demo ?? resources.demo) await check(data, response.texte, response.origine);
  go("4");
  note("Démonstration terminée. Les deux réponses sont simulées.");
});
for (const [id, data] of Object.entries(cases)) {
  const option = element("option", `${id} · ${data.discipline}`);
  option.value = id;
  $("cas").append(option);
}
for (const [id, pack] of Object.entries(resources.packs)) {
  const option = element("option", pack.titre);
  option.value = id;
  $("domain-pack").append(option);
}
situationChanged();
