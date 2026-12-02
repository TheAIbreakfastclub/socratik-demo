"use strict";

const $ = (id) => document.getElementById(id);
const english = {
  "Accueil": "Home",
  "Domaines d’intervention": "Areas of support",
  "Cas pratiques": "Case studies",
  "Atelier": "Workshop",
  "À propos": "About",
  "Accéder à l’atelier": "Open the workshop",
  "Navigation principale": "Main navigation",
  "Langue de l’interface": "Interface language",
  "Adapter son enseignement à l'heure de l'IA.": "Rethinking your teaching in the age of AI.",
  "Analysez vos activités pédagogiques, identifiez les usages pertinents de l'intelligence artificielle et faites évoluer vos modalités d'évaluation sans perdre de vue les apprentissages.": "Review your teaching activities, identify where AI can help and adapt your assessment methods while keeping learning in focus.",
  "Analyser mon enseignement": "Review my teaching",
  "Explorer un exemple": "Explore an example",
  "Sans installation. Sans clé API. Toutes disciplines.": "No installation. No API key. For all disciplines.",
  "Quatre façons d’utiliser Socratik": "Four ways to use Socratik",
  "Concevoir et adapter ses cours": "Design and adapt your courses",
  "Adapter les activités aux objectifs d’apprentissage et aux contraintes de l’enseignement.": "Align activities with learning objectives and teaching constraints.",
  "Intégrer l’IA à ses pratiques": "Integrate AI into your teaching",
  "Identifier les usages pertinents de l’IA et préserver les opérations intellectuelles essentielles.": "Identify appropriate uses of AI and safeguard the thinking students need to do.",
  "Faire évoluer ses évaluations": "Develop your assessment practice",
  "Examiner les modalités d’évaluation et distinguer la qualité d’une production de la maîtrise effective d’un savoir.": "Review assessment methods and distinguish the quality of a submission from evidence of mastery.",
  "Garder un regard critique": "Take a critical view",
  "Examiner les recommandations de Mistral ESR et repérer les incohérences avant de les mettre en œuvre.": "Review recommendations from Mistral ESR and identify inconsistencies before acting on them.",
  "Décrire une activité": "Describe an activity",
  "Voir le cas sur l’IA": "Explore the AI case",
  "Voir le cas sur l’évaluation": "Explore the assessment case",
  "Examiner une simulation": "Review a simulation",
  "Six situations pour prendre en main l’atelier": "Six cases to explore the workshop",
  "Cas fictifs et démonstrations simulées. Les exemples illustrent une démarche et ne présentent pas de résultats expérimentaux.": "Fictional cases and simulated demonstrations. The examples illustrate an approach and contain no experimental findings.",
  "Contexte": "Context",
  "Enjeu pédagogique": "Teaching challenge",
  "Démarche proposée": "Suggested approach",
  "Éléments à examiner": "Points to review",
  "Mathématiques": "Mathematics",
  "Sciences du vivant": "Life sciences",
  "Histoire": "History",
  "Enseignement avec IA": "Teaching with AI",
  "Anglais général": "General English",
  "Anglais général / English Language Teaching": "General English / English language teaching",
  "Anglais scientifique": "Scientific English",
  "Comparer et justifier des fractions.": "Compare fractions and justify the method.",
  "Des étudiants appliquent une procédure de comparaison.": "Students apply a comparison procedure.",
  "Vérifier le sens de la procédure.": "Check the reasoning behind the procedure.",
  "Demander une justification avec une représentation différente.": "Ask for a justification using a different representation.",
  "Distinguer calcul exact et compréhension.": "Distinguish correct calculation from understanding.",
  "Justifier une interprétation scientifique.": "Justify a scientific interpretation.",
  "Une séance en trinômes prévoit une restitution par rapporteur.": "Students work in groups of three and one spokesperson reports back.",
  "Rendre la justification orale de chacun observable.": "Make each student’s oral justification observable.",
  "Planifier des prises de parole individuelles.": "Plan individual speaking turns.",
  "Contrôler le temps et la couverture.": "Check timing and coverage.",
  "Critiquer et contextualiser des sources.": "Critique and contextualise sources.",
  "Les étudiants rendent une synthèse documentaire.": "Students submit a synthesis of sources.",
  "Rendre visible leur critique des sources.": "Make their source evaluation visible.",
  "Demander une comparaison contextualisée.": "Ask for a contextualised comparison.",
  "Vérifier l’usage de la provenance.": "Check how provenance informs interpretation.",
  "Identifier les opérations réellement observées.": "Identify which intellectual operations are observable.",
  "Une production écrite a été révisée avec une IA.": "A written submission was revised using AI.",
  "Identifier les décisions prises par l’étudiant.": "Identify decisions made by the student.",
  "Faire justifier un choix de révision.": "Ask the student to justify a revision decision.",
  "Distinguer qualité du texte et contribution individuelle.": "Distinguish textual quality from individual contribution.",
  "Argumenter en anglais et répondre spontanément.": "Argue a position and respond spontaneously in English.",
  "Une argumentation B2 est préparée avec une IA.": "Students prepare a B2-level argument with AI support.",
  "Évaluer la réaction à une objection imprévue.": "Assess the response to an unexpected objection.",
  "Observer un échange sans script.": "Observe an unscripted exchange.",
  "Séparer préparation, intelligibilité et interaction.": "Distinguish preparation, intelligibility and interaction.",
  "Rédiger un abstract et nuancer ses conclusions.": "Write an abstract and qualify its conclusions.",
  "Des étudiants de M1 rédigent un abstract assisté.": "First-year master’s students draft an abstract with AI support.",
  "Justifier la sélection des résultats et la prudence des conclusions.": "Justify the selection of results and the strength of the conclusion.",
  "Demander une justification individuelle et une révision.": "Ask for an individual justification and a revision.",
  "Distinguer langue, genre et interprétation scientifique.": "Distinguish language, genre and scientific interpretation.",
  "Atelier enseignant": "Teaching workshop",
  "Étapes de l’atelier": "Workshop steps",
  "Décrire une situation": "Describe a situation",
  "Obtenir une analyse": "Obtain an analysis",
  "Examiner les recommandations": "Review recommendations",
  "Ajuster et exporter": "Revise and export",
  "Terminée": "Complete",
  "Informations indispensables": "Essential information",
  "Modifiez le cas chargé ou décrivez votre propre situation.": "Adapt the selected case or describe your own situation.",
  "Créer une situation personnalisée": "Create a new situation",
  "Ne saisissez aucune donnée personnelle ou confidentielle, y compris dans les fichiers et réponses importés.": "Do not enter personal or confidential data, including in imported files or responses.",
  "Charger un cas fictif": "Load a fictional case",
  "Nouvelle situation": "New situation",
  "Ressources disciplinaires": "Disciplinary resources",
  "Socle transdisciplinaire": "Cross-disciplinary guidance",
  "Langue de l’analyse": "Analysis language",
  "La langue de l’analyse s’applique à la réponse attendue. Elle est indépendante de la langue de l’interface.": "The analysis language applies to the expected response. It is independent of the interface language.",
  "Identifiant": "Identifier",
  "Discipline": "Discipline",
  "Niveau": "Level",
  "Objectifs, un par ligne": "Objectives, one per line",
  "Tâches, une par ligne": "Tasks, one per line",
  "Ex. sciences du vivant": "e.g. life sciences",
  "Ex. première année de licence": "e.g. first year of an undergraduate degree",
  "Ex. justifier une interprétation": "e.g. justify an interpretation",
  "Ex. comparer deux résultats et expliquer l’écart": "e.g. compare two findings and explain the difference",
  "Informations complémentaires": "Further information",
  "Effectif": "Number of students",
  "Nombre de groupes": "Number of groups",
  "Taille des groupes": "Group size",
  "Présentiel (min)": "In person (min)",
  "Asynchrone (min)": "Asynchronous (min)",
  "Observations réalisées, une par ligne": "Observations made, one per line",
  "Identifiants de références, un par ligne": "Reference identifiers, one per line",
  "Ressources": "Resources",
  "Assistance": "Support",
  "Évaluation": "Assessment",
  "Continuer vers l’analyse": "Continue to analysis",
  "Préparez les consignes, copiez-les dans Mistral ESR, puis collez ou importez ici sa réponse complète.": "Prepare the instructions, paste them into Mistral ESR, then paste or import the full response here.",
  "Générer les consignes": "Generate instructions",
  "Copier les consignes": "Copy instructions",
  "Télécharger les consignes": "Download instructions",
  "Ouvrir Mistral ESR": "Open Mistral ESR",
  "Voir les consignes générées": "View generated instructions",
  "Consignes complètes": "Full instructions",
  "Réponse complète de Mistral ESR": "Full response from Mistral ESR",
  "Collez la réponse complète, y compris tout texte ajouté avant ou après le résultat.": "Paste the full response, including any text added before or after the result.",
  "Ou charger un fichier UTF-8": "Or upload a UTF-8 file",
  "Examiner la réponse": "Review the response",
  "Importez une réponse à l’étape précédente ou lancez la démonstration.": "Import a response in the previous step or run the demonstration.",
  "Tentative à examiner": "Attempt to review",
  "Voir la réponse d’origine": "View the original response",
  "Réponse importée": "Imported response",
  "Voir les ajustements et les exports": "View revisions and exports",
  "Exporter le rapport": "Export readable report",
  "Exporter les traces JSON": "Export JSON records",
  "Les vérifications portent sur le scénario déclaré. Elles ne valident pas sa pertinence scientifique ou pédagogique. Exportez vos traces avant de fermer l’onglet.": "Checks examine the stated scenario. They do not establish its scientific or educational validity. Export your records before closing the tab.",
  "Comparaison des tentatives": "Compare attempts",
  "Tentative à corriger": "Attempt to revise",
  "Copiez la demande pour obtenir une réponse révisée. Importez ensuite cette réponse pour comparer les tentatives.": "Copy the request to obtain a revised response. Then import that response to compare attempts.",
  "Voir la demande de correction": "View the revision request",
  "Demande de correction générée": "Generated revision request",
  "Copier la demande": "Copy the request",
  "Une aide à la décision pédagogique": "Support for teaching decisions",
  "Socratik est un projet expérimental. Il aide à examiner des situations d’enseignement. L’enseignant reste décisionnaire. Socratik ne note pas les enseignants, ne certifie pas les apprentissages et ne remplace pas l’expertise disciplinaire.": "Socratik is an experimental project that helps review teaching situations. The educator retains responsibility for decisions. Socratik does not grade educators, certify learning or replace disciplinary expertise.",
  "Les vérifications se déroulent dans votre navigateur. Mistral ESR traite les seuls contenus que vous choisissez de lui transmettre. N’utilisez aucune donnée personnelle ou confidentielle.": "Checks run in your browser. Mistral ESR processes only the material you choose to send. Do not use personal or confidential data.",
  "Projet expérimental · 2026": "Experimental project · 2026",
  "Attributions": "Attributions",
  "Licence des ressources": "Resource licence",
  "Symbole Socratik, réseau hexagonal de concepts reliés": "Socratik symbol, a hexagonal network of connected concepts",
  "Structure": "Response format",
  "Durées": "Timing",
  "Contraintes": "Constraints",
  "Couverture individuelle": "Individual coverage",
  "Observations": "Observations",
  "Références": "References",
  "Conforme": "Check passed",
  "Non conforme": "Issue found",
  "Indéterminé": "Undetermined",
  "À examiner": "Review needed",
  "Revue humaine requise": "Educator review needed",
  "Constat": "Finding",
  "Point de vigilance": "Point to review",
  "Recommandation": "Recommendation",
  "Examiner les points signalés et comparer une réponse révisée.": "Review the flagged points and compare a revised response.",
  "Aucune correction automatique proposée. Les points signalés pour appréciation restent à examiner.": "No automated revision request. Consider the points flagged for educator review.",
  "Statuts automatiques par tentative": "Automated findings by attempt",
  "Contrôle": "Check",
  "Tentative": "Attempt",
  "Réponse collée": "Pasted response",
  "Fichier importé": "Uploaded file",
  "Simulation 1 · écarts introduits": "Simulation 1 · introduced issues",
  "Simulation 2 · correction formelle": "Simulation 2 · formal revision",
  "Simulation 1 · inférence sans observation": "Simulation 1 · inference without observation",
  "Simulation 2 · portée limitée aux observations": "Simulation 2 · claim limited to available observations",
  "Socratik — Rapport enseignant": "Socratik — Teaching review",
  "Situation": "Situation",
  "Objectifs": "Objectives",
  "Tâches": "Tasks",
  "indisponible": "unavailable",
  "Le bouton de démonstration rejoue les deux réponses simulées de ce cas.": "The demonstration plays two simulated responses for this case.",
  "Utilisez des données fictives sans informations personnelles.": "Use fictional data without personal information.",
  "Vérifiez les valeurs numériques de la situation.": "Check the numerical values for the situation.",
  "Utilisez des entiers dans la plage prise en charge.": "Use whole numbers within the supported range.",
  "Renseignez le nombre et la taille des groupes.": "Enter both the number and size of the groups.",
  "Renseignez l’identifiant, la discipline, le niveau, les objectifs et les tâches.": "Enter the identifier, discipline, level, objectives and tasks.",
  "Collez ou chargez une réponse avant le contrôle.": "Paste or upload a response before running the checks.",
  "La réponse dépasse 2 Mo.": "The response exceeds 2 MB.",
  "Copié dans le presse-papiers.": "Copied to the clipboard.",
  "Texte sélectionné. Copiez-le avec Ctrl+C.": "Text selected. Copy it using Ctrl+C.",
  "Les consignes sont prêtes à copier.": "The instructions are ready to copy.",
  "Fichier chargé. Lancez le contrôle.": "File loaded. Run the checks.",
  "Fichier illisible. Choisissez un fichier UTF-8 d’au plus 2 Mo.": "Unreadable file. Choose a UTF-8 file no larger than 2 MB.",
  "Tentative contrôlée. Les écarts et les points à examiner sont dans le diagnostic.": "Response reviewed. The findings show issues and points for consideration.",
  "Démonstration terminée. Les deux réponses sont simulées.": "Demonstration complete. Both responses are simulated.",
  "Animation réduite par le système": "Animation reduced by system settings",
  "Reprendre l’animation": "Resume animation",
  "Mettre l’animation en pause": "Pause animation"
};
let uiLanguage = "fr";
let lastNotice = "";
const t = (value) => uiLanguage === "en" && Object.hasOwn(english, value) ? english[value] : value;

function collectInterfaceText() {
  const sources = [];
  const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
    const original = node.textContent.trim();
    if (Object.hasOwn(english, original)) sources.push([node, null, original]);
  }
  for (const node of document.querySelectorAll("[aria-label], [placeholder]")) {
    for (const key of ["aria-label", "placeholder"]) {
      const original = node.getAttribute(key);
      if (Object.hasOwn(english, original)) sources.push([node, key, original]);
    }
  }
  return sources;
}

function diagnosticText(message) {
  if (uiLanguage === "fr") return message;
  if (Object.hasOwn(english, message)) return english[message];
  const fields = {presentiel: "In person", asynchrone: "Asynchronous",
    effectif: "Student count", groupes: "Groups", Pratique: "Practice", Observation: "Observation"};
  const name = (value) => fields[value] ?? value;
  const patterns = [
    [/^Clé JSON répétée : (.*)\.$/s, (_, key) => "Duplicate JSON key: " + key + "."],
    [/^Constante hors JSON : (.*)\.$/s, (_, value) => "Invalid JSON constant: " + value + "."],
    [/^(.*) doit être un objet\.$/s, (_, field) => field + " must be an object."],
    [/^(.*) absent ou invalide\.$/s, (_, field) => field + " is missing or invalid."],
    [/^(.*) absent ou inexploitable\.$/s, (_, field) => field + " is missing or cannot be checked."],
    [/^(presentiel|asynchrone) : (.*) min recalculées, (.*) min annoncées\.$/, (_, mode, total, stated) =>
      name(mode) + ": " + total + " min calculated, " + stated + " min stated."],
    [/^(presentiel|asynchrone) : durée de la situation = (.*) min\.$/, (_, mode, value) =>
      name(mode) + " budget: " + (value === "None" ? "not specified." : value + " min.")],
    [/^(effectif|groupes) : attendu (.*), proposé (.*)\.$/, (_, field, expected, proposed) =>
      name(field) + ": expected " + expected + ", proposed " + proposed + "."],
    [/^Arbitrer la modification de (.*)\.$/s, (_, field) => "Decide whether to change: " + name(field) + "."],
    [/^Arbitrer la modification déclarée : (.*)$/s, (_, value) => "Review the proposed change: " + value],
    [/^(.*) : tours, observateur ou affectations incohérents\.$/s, (_, activity) =>
      activity + ": inconsistent turns, observer or allocations."],
    [/^(.*) : ressources partagées entre pistes simultanées : (.*)\.$/s, (_, phase, shared) =>
      phase + ": resources shared across simultaneous tracks: " + shared + "."],
    [/^Identifiants hors effectif : (.*)\.$/s, (_, ids) => "Identifiers outside the stated group: " + ids + "."],
    [/^(Pratique|Observation) prévue pour (.*) personnes distinctes\.$/, (_, type, total) =>
      name(type) + " planned for " + total + " distinct participants."],
    [/^Affirmation (\d+) : indice d'observation absent dans la situation\.$/, (_, index) =>
      "Claim " + index + ": observation index is missing from the situation."],
    [/^Affirmation (\d+) : statut positif sans observation\.$/, (_, index) =>
      "Claim " + index + ": positive status without an observation."],
  ];
  for (const [pattern, translate] of patterns) {
    const match = pattern.exec(message);
    if (match) return translate(...match);
  }
  return message;
}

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
const preparedSituations = new Set();
const exportedSituations = new Set();
let active = [];
let selected = 0;
let busy = false;
let imported = null;
const MAX_FILE = 2_000_000;

function note(message, error = false) {
  lastNotice = message;
  $("notice").textContent = t(message);
  $("notice").classList.toggle("error", error);
}

function refreshSteps() {
  let key;
  try { key = scenarioKey(situation()); }
  catch { key = null; }
  const done = [preparedSituations.has(key) || active.length > 0,
    active.length > 0, active.length > 0, exportedSituations.has(key) && active.length > 0];
  for (const button of document.querySelectorAll("[data-step]")) {
    const complete = done[Number(button.dataset.step) - 1];
    button.toggleAttribute("data-complete", complete);
    button.querySelector(".step-state").hidden = !complete;
  }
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
  for (const card of document.querySelectorAll("[data-case]")) {
    card.setAttribute("aria-pressed", String(card.dataset.case === value.id));
  }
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

function updateCaseNote() {
  $("case-note").textContent = t(resources.demos_langues[$("cas").value]
    ? "Le bouton de démonstration rejoue les deux réponses simulées de ce cas."
    : "Utilisez des données fictives sans informations personnelles.");
}

function situationChanged() {
  $("prompt").value = "";
  $("copy-prompt").disabled = true;
  $("download-prompt").disabled = true;
  updateCaseNote();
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
  refreshSteps();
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
  table.createCaption().textContent = t("Statuts automatiques par tentative");
  const header = table.createTHead().insertRow();
  for (const title of [t("Contrôle"), ...active.map((item, i) => `${t("Tentative")} ${i + 1} · ${t(item.origine)}`)]) {
    const th = element("th", title);
    th.scope = "col";
    header.append(th);
  }
  const body = table.createTBody();
  for (const [id, label] of Object.entries(controls)) {
    const row = body.insertRow();
    const heading = element("th", `${id} · ${t(label)}`);
    heading.scope = "row";
    row.append(heading);
    for (const attempt of active) {
      const cell = row.insertCell();
      for (const status of statuses(attempt, id)) {
        const line = element("span", t(labels[status]));
        line.className = "badge " + status;
        cell.append(line);
      }
    }
  }
  $("comparison").replaceChildren(table);
  for (const id of ["attempt", "report-attempt"]) {
    $(id).replaceChildren(...active.map((item, i) => {
      const option = element("option", `${i + 1} · ${t(item.origine)}`);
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
  const summary = element("div");
  summary.className = "review-summary";
  for (const [title, body] of [
    ["Constat", "Les vérifications portent sur le scénario déclaré. Elles ne valident pas sa pertinence scientifique ou pédagogique. Exportez vos traces avant de fermer l’onglet."],
    [attempt.correction ? "Point de vigilance" : "Recommandation", attempt.correction
      ? "Examiner les points signalés et comparer une réponse révisée."
      : "Aucune correction automatique proposée. Les points signalés pour appréciation restent à examiner."],
  ]) {
    const item = element("div");
    item.append(element("strong", t(title)), element("p", t(body)));
    summary.append(item);
  }
  $("diagnostic").replaceChildren(summary, ...Object.entries(controls).map(([id, label]) => {
    const card = element("article");
    card.className = "control";
    const heading = element("h3");
    const code = element("span", id);
    code.className = "control-id";
    heading.append(code, element("span", t(label)));
    card.append(heading);
    const automatic = element("ul");
    const review = element("ul");
    review.className = "human-review";
    for (const item of attempt.rapport.controles.filter((entry) => entry.controle === id)) {
      const row = element("li");
      const human = item.type === "humaine";
      const status = element("span", t(human ? "Revue humaine requise" : labels[item.statut]));
      status.className = "badge " + item.statut;
      row.append(status, element("p", diagnosticText(item.message)));
      (human ? review : automatic).append(row);
    }
    if (automatic.childElementCount) card.append(automatic);
    if (review.childElementCount) card.append(review);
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
    const disclosure = field.closest("details");
    if (disclosure) disclosure.open = true;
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
  exportedSituations.add(scenarioKey(data));
  refreshSteps();
  if (asJSON) {
    download("socratik-traces.json", JSON.stringify({situation: data, tentatives: active}, null, 2),
      "application/json");
    return;
  }
  const text = [
    t("Socratik — Rapport enseignant"), `${t("Situation")} ${data.id} · ${data.discipline} · ${data.niveau}`,
    "", t("Objectifs"), ...data.objectifs.map((item) => `- ${item}`),
    "", t("Tâches"), ...data.taches.map((item) => `- ${item}`),
    ...active.flatMap((item, i) => [
      "", `${t("Tentative")} ${i + 1} · ${t(item.origine)}`, `SHA-256 ${item.rapport.sha256_reponse_brute ?? t("indisponible")}`,
      ...item.rapport.controles.map((entry) =>
        `${entry.controle} ${t(controls[entry.controle])} — ${t(labels[entry.statut])} — ${diagnosticText(entry.message)}`),
      ...(item.correction ? ["", t("Recommandation"), t("Examiner les points signalés et comparer une réponse révisée."),
        ...(uiLanguage === "fr" ? ["", item.correction] : [])] : []),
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
for (const card of document.querySelectorAll("[data-case]")) {
  card.addEventListener("click", () => {
    $("cas").value = card.dataset.case;
    $("cas").dispatchEvent(new Event("change"));
    go("1", false);
    $("situation-form").focus();
  });
}
for (const link of document.querySelectorAll("[data-open-case]")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector('[data-case="' + link.dataset.openCase + '"]').click();
  });
}
$("demo-domain").addEventListener("click", (event) => {
  event.preventDefault();
  $("demo").click();
});
$("new-situation").addEventListener("click", () => {
  $("cas").value = "";
  $("cas").dispatchEvent(new Event("change"));
  $("id").focus();
});
action("next-situation", async () => {
  preparedSituations.add(scenarioKey(requiredSituation()));
  refreshSteps();
  go("2");
});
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
  preparedSituations.add(scenarioKey(data));
  refreshSteps();
  $("prompt").value = prompt;
  $("copy-prompt").disabled = false;
  $("download-prompt").disabled = false;
  note("Les consignes sont prêtes à copier.");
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
const interfaceText = collectInterfaceText();
const caseLabels = Object.fromEntries([...document.querySelectorAll("[data-case]")]
  .map((card) => [card.dataset.case, card.querySelector("strong").textContent]));
for (const id of Object.keys(cases)) {
  const option = element("option", `${id} · ${caseLabels[id]}`);
  option.value = id;
  $("cas").append(option);
}
for (const [id, pack] of Object.entries(resources.packs)) {
  const option = element("option", pack.titre);
  option.value = id;
  $("domain-pack").append(option);
}
const motion = $("motion");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let motionPaused = false;
function updateMotion() {
  const paused = reducedMotion.matches || motionPaused;
  document.querySelector(".masthead").toggleAttribute("data-paused", paused);
  motion.setAttribute("aria-pressed", String(paused));
  motion.disabled = reducedMotion.matches;
  document.documentElement.toggleAttribute("data-motion-paused", paused);
  motion.textContent = t(reducedMotion.matches ? "Animation réduite par le système"
    : paused ? "Reprendre l’animation" : "Mettre l’animation en pause");
}
motion.hidden = false;
updateMotion();
reducedMotion.addEventListener("change", updateMotion);
motion.addEventListener("click", () => {
  motionPaused = !motionPaused;
  updateMotion();
});
situationChanged();
for (const button of document.querySelectorAll("[data-ui-language]")) {
  button.addEventListener("click", () => {
    uiLanguage = button.dataset.uiLanguage;
    document.documentElement.lang = uiLanguage === "en" ? "en-GB" : "fr";
    for (const control of document.querySelectorAll("[data-ui-language]")) {
      control.setAttribute("aria-pressed", String(control === button));
    }
    for (const [node, attribute, text] of interfaceText) {
      if (attribute) node.setAttribute(attribute, t(text));
      else node.textContent = t(text) + " ";
    }
    for (const option of $("cas").options) {
      if (option.value) option.textContent = option.value + " · " + t(caseLabels[option.value]);
    }
    for (const option of $("domain-pack").options) {
      if (option.value) option.textContent = t(resources.packs[option.value].titre);
    }
    $("notice").textContent = t(lastNotice);
    updateCaseNote();
    updateMotion();
    render();
  });
}
if ("IntersectionObserver" in window) {
  const sectionEntry = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add("entered");
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.18});
  for (const section of document.querySelectorAll(".editorial-section")) sectionEntry.observe(section);
}

const network = document.querySelector(".motion-stage");
if (network) {
  const finePointer = matchMedia("(pointer: fine)");
  const layers = [...network.querySelectorAll("[data-depth]")];
  let targetX = 0, targetY = 0, pending = 0;

  function applyParallax() {
    pending = 0;
    const rect = network.getBoundingClientRect();
    const paused = document.documentElement.hasAttribute("data-motion-paused");
    const scrollOffset = paused ? 0 : Math.max(-18, Math.min(18, (innerHeight * .42 - rect.top - rect.height / 2) * .045));
    for (const layer of layers) {
      const depth = Number(layer.dataset.depth);
      const x = paused ? 0 : targetX * depth;
      const y = paused ? 0 : (targetY + scrollOffset) * depth;
      layer.setAttribute("transform", "translate(" + x.toFixed(2) + " " + y.toFixed(2) + ")");
    }
  }

  function queueParallax() {
    if (!pending) pending = requestAnimationFrame(applyParallax);
  }

  network.addEventListener("pointermove", (event) => {
    if (!finePointer.matches || document.documentElement.hasAttribute("data-motion-paused")) return;
    const rect = network.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width - .5) * 20;
    targetY = ((event.clientY - rect.top) / rect.height - .5) * 15;
    queueParallax();
  }, {passive: true});
  network.addEventListener("pointerleave", () => { targetX = targetY = 0; queueParallax(); });
  addEventListener("scroll", () => {
    if (!document.documentElement.hasAttribute("data-motion-paused")) queueParallax();
  }, {passive: true});
  reducedMotion.addEventListener("change", queueParallax);
  motion.addEventListener("click", queueParallax);
}
