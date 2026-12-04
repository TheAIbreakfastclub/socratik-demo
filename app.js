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
  "Un regard critique sur les usages pédagogiques de l'IA.": "A critical lens on AI in education.",
  "Analyser mon enseignement": "Review my teaching",
  "Explorer un exemple": "Explore an example",
  "Sans installation. Sans clé API. Toutes disciplines.": "No installation. No API key. For all disciplines.",
  "Concevoir et adapter ses cours": "Design and adapt your courses",
  "Adapter les activités aux objectifs d’apprentissage et aux contraintes de l’enseignement.": "Align activities with learning objectives and teaching constraints.",
  "Intégrer l’IA à ses pratiques": "Integrate AI into your teaching",
  "Identifier les usages pertinents de l’IA et préserver les opérations intellectuelles essentielles.": "Identify appropriate uses of AI and safeguard the thinking students need to do.",
  "Faire évoluer ses évaluations": "Develop your assessment practice",
  "Examiner les modalités d’évaluation et distinguer la qualité d’une production de la maîtrise effective d’un savoir.": "Review assessment methods and distinguish the quality of a submission from evidence of mastery.",
  "Garder un regard critique": "Take a critical view",
  "Examiner les recommandations d’un assistant IA (Mistral ESR ou autre) et repérer les incohérences avant de les mettre en œuvre.": "Review recommendations from an AI assistant (Mistral ESR or another LLM) and spot inconsistencies before acting on them.",
  "Décrire une activité": "Describe an activity",
  "Voir le cas sur l’IA": "Explore the AI case",
  "Voir le cas sur l’évaluation": "Explore the assessment case",
  "Examiner une simulation": "Review a simulation",
  "Six situations pour prendre en main l’atelier": "Six cases to explore the workshop",
  "Cas fictifs et démonstrations simulées. Les exemples illustrent une démarche et ne présentent pas de résultats expérimentaux.": "Fictional cases and simulated demonstrations. The examples illustrate an approach and contain no experimental findings.",
  "Simulation incluse": "Simulation included",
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
  "Examiner l’analyse": "Review the analysis",
  "Comparer et exporter": "Compare and export",
  "Terminée": "Complete",
  "Modifiez le cas chargé ou décrivez votre propre situation.": "Adapt the selected case or describe your own situation.",
  "Créer une situation personnalisée": "Create a new situation",
  "Lancer la simulation de ce cas": "Run this case’s simulation",
  "Ne saisissez aucune donnée personnelle ou confidentielle, y compris dans les fichiers et réponses importés.": "Do not enter personal or confidential data, including in imported files or responses.",
  "1. Cadre essentiel": "1. Core teaching frame",
  "2. Contraintes, assistance et traces (active tous les contrôles)": "2. Constraints, AI support and observations (enables all checks)",
  "Renseigner ces éléments permet de vérifier les budgets temps (H02), l’organisation (H03–H04), l’ancrage dans les observations (H05) et les références (H06).": "Completing these fields enables timing checks (H02), organisation and coverage checks (H03–H04), evidence checks (H05) and reference checks (H06).",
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
  "Préparez les consignes, copiez-les dans Mistral ESR (recommandé pour l’ESR) ou un autre assistant IA conforme aux règles de votre établissement, puis collez ou importez ici sa réponse complète.": "Prepare the instructions, paste them into Mistral ESR (recommended for French higher education) or another institution-approved AI assistant, then paste or import its full response here.",
  "Les blocs Markdown (```json) renvoyés par un chat sont extraits automatiquement.": "Markdown code fences (```json) returned by chat interfaces are extracted automatically.",
  "Générer les consignes": "Generate instructions",
  "Copier les consignes": "Copy instructions",
  "Télécharger les consignes": "Download instructions",
  "Ouvrir Mistral ESR": "Open Mistral ESR",
  "Voir les consignes générées": "View generated instructions",
  "Consignes complètes": "Full instructions",
  "Réponse complète de l’assistant IA (ex. Mistral ESR)": "Full response from the AI assistant (e.g. Mistral ESR)",
  "Collez la réponse complète, y compris un éventuel bloc Markdown ou texte introductif.": "Paste the full response, including any Markdown fence or introductory text.",
  "Ou charger un fichier UTF-8": "Or upload a UTF-8 file",
  "Examiner la réponse": "Review the response",
  "Importez une réponse à l’étape précédente ou lancez une démonstration.": "Import a response in the previous step or run a demonstration.",
  "Tentative à examiner": "Attempt to review",
  "Synthèse des contrôles": "Checks summary",
  "Vues de l’analyse": "Analysis views",
  "Analyse pédagogique (DS01–DS03)": "Pedagogical analysis (DS01–DS03)",
  "Déroulé du scénario": "Scenario timeline",
  "Vérifications détaillées (H01–H06)": "Detailed checks (H01–H06)",
  "Voir la réponse d’origine": "View the original response",
  "Réponse importée": "Imported response",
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
  "Didalens est un projet expérimental. Il aide à examiner des situations d’enseignement. L’enseignant reste décisionnaire. Didalens ne note pas les enseignants, ne certifie pas les apprentissages et ne remplace pas l’expertise disciplinaire.": "Didalens is an experimental project that helps review teaching situations. The educator retains responsibility for decisions. Didalens does not grade educators, certify learning or replace disciplinary expertise.",
  "Les vérifications se déroulent dans votre navigateur. L’assistant IA externe (Mistral ESR ou autre) traite les seuls contenus que vous choisissez de lui transmettre. N’utilisez aucune donnée personnelle ou confidentielle.": "Checks run in your browser. The external AI assistant (Mistral ESR or another tool) processes only the material you choose to send. Do not use personal or confidential data.",
  "Projet expérimental · 2026": "Experimental project · 2026",
  "Attributions": "Attributions",
  "Licence des ressources": "Resource licence",
  "Animation, réseau hexagonal de concepts reliés": "Animation of a hexagonal network of connected concepts",
  "Structure": "Response format",
  "Budget temps": "Timing budget",
  "Contraintes": "Constraints",
  "Visibilité individuelle": "Individual visibility",
  "Ancrage observations": "Observation grounding",
  "Références": "References",
  "Conforme": "Check passed",
  "Non conforme": "Issue found",
  "Indéterminé": "Undetermined",
  "À examiner": "Review needed",
  "Revue humaine requise": "Educator review needed",
  "Constat": "Finding",
  "Hypothèse": "Hypothesis",
  "Recommandation": "Recommendation",
  "Point de vigilance": "Point to review",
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
  "Didalens — Rapport enseignant": "Didalens — Teaching review",
  "Situation": "Situation",
  "Objectifs": "Objectives",
  "Tâches": "Tasks",
  "indisponible": "unavailable",
  "Ce cas inclut une démonstration simulée (2 tentatives comparables).": "This case includes a simulated demonstration (2 comparable attempts).",
  "Utilisez des données fictives sans informations personnelles. Ce cas n’a pas de simulation préenregistrée ; le bouton de simulation ouvrira CAS-02.": "Use fictional data without personal information. This case has no bundled simulation; the simulation button will open CAS-02.",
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
  "Tentative contrôlée. Consultez l’analyse pédagogique, le scénario et les vérifications ci-dessous.": "Response reviewed. Explore the pedagogical analysis, scenario timeline and checks below.",
  "Démonstration chargée (2 tentatives simulées). Comparez Simulation 1 et Simulation 2 ci-dessous.": "Demonstration loaded (2 simulated attempts). Compare Simulation 1 and Simulation 2 below.",
  "Aucune simulation n’est associée à ce cas ; ouverture de la démonstration sur CAS-02 (Sciences du vivant).": "No bundled simulation for that case; opening the CAS-02 (Life sciences) demonstration.",
  "Animation réduite par le système": "Animation reduced by system settings",
  "Reprendre l’animation": "Resume animation",
  "Mettre l’animation en pause": "Pause animation",
  // Harness static messages (automated & human review)
  "Relire la cohérence des analyses et des champs de texte libre.": "Review the coherence of the analyses and free-text fields.",
  "Vérifier la plausibilité des durées, des marges et des simultanéités sur le terrain.": "Verify that durations, buffers and parallel tracks are realistic in class.",
  "Vérifier les contraintes en texte libre et arbitrer tout changement d'organisation.": "Review free-text constraints and decide on any organisational change.",
  "Valider la disponibilité des observateurs et la qualité des observations prévues.": "Confirm observer availability and the quality of planned observations.",
  "Vérifier que chaque trace étaye réellement l'affirmation, y compris hors DS03.": "Verify that each piece of evidence actually supports the claim, including outside DS03.",
  "Vérifier la pertinence scientifique, la provenance et les hypothèses de référence.": "Check scientific accuracy, provenance and any proposed reference knowledge.",
  "Valider l'exactitude disciplinaire de l'hypothèse de savoir de référence.": "Confirm the disciplinary accuracy of the proposed reference-knowledge hypothesis.",
  "Objet JSON unique conforme aux champs C1 contrôlés.": "Single JSON object conforming to the checked C1 fields.",
  "Objet JSON extrait depuis un bloc Markdown et conforme aux champs C1 contrôlés.": "JSON object extracted from a Markdown code block and conforming to checked C1 fields.",
  "Objet JSON extrait de la réponse (texte environnant ignoré) et conforme aux champs C1 contrôlés.": "JSON object extracted from the response (surrounding text ignored) and conforming to checked C1 fields.",
  "Syntaxe JSON invalide.": "Invalid JSON syntax.",
  "Profondeur JSON excessive.": "Excessive JSON nesting depth.",
  "Entier JSON hors plage du harness.": "JSON integer outside supported harness range.",
  "Nombre JSON hors plage du harness.": "JSON number outside supported harness range.",
  "Plusieurs blocs JSON possibles.": "Multiple possible JSON code blocks found.",
  "Aucun objet JSON trouvé.": "No JSON object found.",
  "Plusieurs objets JSON détectés dans la réponse.": "Multiple JSON objects detected in the response.",
  "Réponse JSON non exploitable.": "JSON response cannot be parsed.",
  "Contrat C1 incomplet ou invalide.": "Incomplete or invalid C1 contract.",
  "Scénario final absent ou inexploitable.": "Final scenario is missing or invalid.",
  "Chaque piste doit contenir au moins une activité.": "Each track must contain at least one activity.",
  "analyses doit contenir exactement les trois noms de compétence.": "analyses must contain exactly the three required skill names.",
  "La composition des groupes ne couvre pas l'effectif annoncé.": "Group structure does not match the stated student count.",
  "Effectif déclaré ou planifié inconnu.": "Declared or planned student count is unknown.",
  "Indices d'observation et statuts compatibles avec les données déclarées.": "Observation indices and statuses are consistent with declared data.",
  "Abstention explicite sur le savoir de référence.": "Explicit abstention on reference knowledge.",
  "Identifiant de référence présent dans la situation.": "Reference identifier found in the situation.",
  "Savoir de référence proposé à titre d'hypothèse (aucune source fournie).": "Reference knowledge proposed as a hypothesis (no source supplied).",
  "Savoir de référence sans identifiant fourni dans source_refs.": "Reference knowledge lacks an identifier listed in source_refs.",
  // Step 3 Pedagogical & Scenario UI labels
  "Analyse pédagogique indisponible : la réponse n’a pas pu être lue au format C1. Consultez l’onglet Vérifications détaillées.": "Pedagogical analysis unavailable: the response could not be parsed as C1 JSON. See Detailed checks.",
  "Objet didactique": "Didactic object",
  "Ce qui doit être construit et les opérations intellectuelles visées.": "What students must construct and the target intellectual operations.",
  "Cohérence didactique": "Didactic coherence",
  "Alignement entre objectifs, occasions de pratique, assistance et évaluation.": "Alignment between objectives, practice opportunities, AI support and assessment.",
  "Preuves d’apprentissage": "Learning evidence",
  "Ce que les observations disponibles permettent réellement d’affirmer.": "What available observations actually allow you to claim.",
  "Savoir de référence": "Reference knowledge",
  "Savoir à construire": "Target knowledge",
  "Opérations intellectuelles attendues": "Target intellectual operations",
  "Prérequis": "Prerequisites",
  "Obstacles possibles": "Potential obstacles",
  "Informations manquantes": "Missing information",
  "Limites": "Limitations",
  "Alignements identifiés": "Identified alignments",
  "Responsabilités & rôles": "Responsibilities & roles",
  "Contraintes relevées": "Noted constraints",
  "Ajustements proposés": "Suggested adjustments",
  "Aucun élément renseigné.": "No items listed.",
  "Abstention (aucune référence fournie).": "Abstention (no reference supplied).",
  "Appui": "Basis",
  "Opération": "Operation",
  "Occasion prévue": "Planned opportunity",
  "Unité": "Unit",
  "Couverture prévue": "Planned coverage",
  "Couverture partielle": "Partial coverage",
  "Couverture indéterminée": "Undetermined coverage",
  "Étayé dans les conditions observées": "Supported under observed conditions",
  "Appui limité": "Limited support",
  "Dimension": "Dimension",
  "Conditions d’assistance": "AI / support conditions",
  "Portée de l’inférence": "Scope of inference",
  "Observation citée": "Cited observation",
  "Aucune observation reliée à cette affirmation.": "No observation linked to this claim.",
  "Indice d’observation inexistant dans la situation.": "Observation index does not exist in the situation.",
  "Vérification proposée": "Suggested verification",
  "Tâche": "Task",
  "Critère": "Criterion",
  "Trace attendue": "Expected evidence",
  "Moment": "Timing",
  "Aucun scénario final structuré n’est présent dans cette réponse.": "No structured final scenario is included in this response.",
  "Présentiel": "In person",
  "Asynchrone": "Asynchronous",
  "Pratique individuelle": "Individual practice",
  "Observation individuelle": "Individual observation",
  "Piste": "Track",
  "Observateur": "Observer",
  "Sans observateur": "No observer",
  "tours": "turns",
  "tour": "turn",
  "Modifications soumises à arbitrage enseignant": "Proposed changes requiring educator decision",
  "Attention : le formulaire actuel a été modifié depuis cette tentative. Les résultats ci-dessous correspondent au scénario enregistré au moment du contrôle.": "Note: the current form has been edited since this attempt. Results below correspond to the scenario snapshot recorded when the check ran.",
  "Voir le tableau comparatif (Étape 4)": "Open comparison table (Step 4)",
  "Déroulé du scénario": "Scenario timeline",
  "Budget non renseigné": "Budget not specified",
  "Effectif non renseigné": "Student count not specified",
  // New features: Direct AI (Gemini / Mistral AI), Documents, Grounded Research
  "Documents": "Documents",
  "Recherche": "Research",
  "Analyse directe (serveur · Gemini ou Mistral AI)": "Direct analysis (server · Gemini or Mistral AI)",
  "Lancez directement l’analyse C1 côté serveur puis passez automatiquement la réponse au harnais déterministe Didalens (H01–H06).": "Run the C1 analysis directly on the server and automatically pass the response through the deterministic Didalens harness (H01–H06).",
  "Moteur d’analyse": "Analysis engine",
  "Mistral AI (API / ESR)": "Mistral AI (API / ESR)",
  "Analyser directement et contrôler": "Analyze directly and check",
  "Mode manuel sans clé API (Mistral ESR, Le Chat ou autre assistant)": "Manual mode without API key (Mistral ESR, Le Chat or another assistant)",
  "Copiez la demande pour obtenir une réponse révisée, ou lancez directement la révision côté serveur.": "Copy the request to get a revised response, or run the revision directly on the server.",
  "Demander la révision directe": "Request direct revision",
  "Analyser un support de cours": "Analyze a course document",
  "Importez un fichier PDF (.pdf), Word (.docx), Excel (.xlsx) ou PowerPoint (.pptx) pour le résumer, extraire des données structurées, poser une question ancrée ou pré-remplir l’atelier.": "Upload a PDF (.pdf), Word (.docx), Excel (.xlsx) or PowerPoint (.pptx) file to summarize it, extract structured data, ask grounded questions or pre-fill the workshop.",
  "Document (max 15 Mo)": "Document (max 15 MB)",
  "Objectif de l’analyse": "Analysis goal",
  "Résumer et extraire les données clés": "Summarize and extract key data",
  "Extraire une situation pour l’atelier (Étape 1)": "Extract a situation for the workshop (Step 1)",
  "Poser une question ancrée sur le document": "Ask a grounded question about the document",
  "Moteur IA": "AI engine",
  "Gemini (gemini-4-hydrogen · tous formats)": "Gemini (gemini-4-hydrogen · all formats)",
  "Mistral AI (Mistral OCR · PDF)": "Mistral AI (Mistral OCR · PDF)",
  "Question ancrée sur le document": "Grounded question about the document",
  "Ex. Quels critères d’évaluation explicites figurent dans la grille et quelles consignes portent sur l’IA ?": "E.g. Which explicit grading criteria appear in the rubric and what guidance addresses AI use?",
  "Analyser le document": "Analyze document",
  "Recherche didactique sourcée": "Grounded didactic research",
  "Explorez la littérature pédagogique et les cadres de référence avec recherche web sourcée (Gemini) ou synthèse disciplinaire (Mistral AI), puis injectez les sources retenues dans votre situation.": "Explore educational literature and reference frameworks with grounded web search (Gemini) or disciplinary synthesis (Mistral AI), then inject selected sources into your situation.",
  "Pré-remplir depuis ma situation": "Pre-fill from my situation",
  "Question de recherche didactique ou pédagogique": "Didactic or pedagogical research question",
  "Ex. Quelles modalités d’évaluation orale courte permettent de vérifier la maîtrise individuelle en TD de sciences à l’heure des LLM ?": "E.g. Which short oral assessment formats help verify individual mastery in science tutorials in the age of LLMs?",
  "Moteur de recherche / synthèse": "Search / synthesis engine",
  "Gemini (gemini-4-hydrogen + Recherche Web sourcée)": "Gemini (gemini-4-hydrogen + Grounded Web Search)",
  "Mistral AI (Synthèse disciplinaire)": "Mistral AI (Disciplinary synthesis)",
  "Lancer la recherche": "Run research",
  "Les vérifications déterministes (H01–H06) s’exécutent dans votre navigateur. Les analyses directes (Gemini ou Mistral AI), l’analyse de documents et la recherche sourcée transitent côté serveur sans stocker vos contenus. N’utilisez aucune donnée personnelle ou confidentielle.": "Deterministic checks (H01–H06) run in your browser. Direct analyses (Gemini or Mistral AI), document analysis and grounded research run server-side without storing your content. Never enter personal or confidential data.",
  "Analyse directe en cours…": "Direct analysis in progress…",
  "Révision directe en cours…": "Direct revision in progress…",
  "Analyse directe terminée et contrôlée par le harnais Didalens.": "Direct analysis complete and checked by the Didalens harness.",
  "Révision directe terminée et ajoutée à la comparaison.": "Direct revision complete and added to comparison.",
  "Analyse directe (Gemini)": "Direct analysis (Gemini)",
  "Analyse directe (Mistral AI)": "Direct analysis (Mistral AI)",
  "Révision directe (Gemini)": "Direct revision (Gemini)",
  "Révision directe (Mistral AI)": "Direct revision (Mistral AI)",
  "Sélectionnez un fichier PDF, Word (.docx), Excel (.xlsx) ou PowerPoint (.pptx).": "Select a PDF, Word (.docx), Excel (.xlsx) or PowerPoint (.pptx) file.",
  "Le fichier dépasse la limite de 15 Mo.": "File exceeds the 15 MB limit.",
  "Saisissez une question à poser sur le document.": "Enter a question to ask about the document.",
  "Analyse du document en cours…": "Analyzing document…",
  "Analyse du document terminée.": "Document analysis complete.",
  "Synthèse du document": "Document summary",
  "Points clés": "Key points",
  "Données structurées extraites": "Extracted structured data",
  "Élément": "Item",
  "Valeur": "Value",
  "Repère": "Source location",
  "Signaux didactiques et pédagogiques": "Didactic and pedagogical signals",
  "Limites et éléments manquants": "Limitations and missing information",
  "Situation extraite du document": "Situation extracted from document",
  "Notes d’extraction": "Extraction notes",
  "Charger cette situation dans l’atelier": "Load this situation into the workshop",
  "Situation extraite chargée dans l’étape 1. Vérifiez et complétez les champs si nécessaire.": "Extracted situation loaded in Step 1. Review and complete fields if needed.",
  "Réponse ancrée dans le document": "Document-grounded answer",
  "Saisissez une question de recherche didactique.": "Enter a didactic research question.",
  "Recherche didactique en cours…": "Running didactic research…",
  "Recherche didactique terminée.": "Didactic research complete.",
  "Synthèse de recherche": "Research synthesis",
  "Requêtes web mobilisées": "Web queries used",
  "Sources web citées": "Cited web sources",
  "Aucune source web directe renvoyée (mode synthèse disciplinaire sans recherche web).": "No direct web sources returned (disciplinary synthesis mode without live web search).",
  "Ajouter les sources aux références (source_refs)": "Add sources to references (source_refs)",
  "Sources ajoutées au champ Identifiants de références (source_refs) de l’étape 1.": "Sources added to Reference identifiers (source_refs) in Step 1.",
  "Question pré-remplie à partir de votre situation actuelle.": "Question pre-filled from your current situation.",
  "Renseignez au moins la discipline ou un objectif à l’étape 1 pour pré-remplir la question.": "Enter at least a discipline or objective in Step 1 to pre-fill the question.",
};

let uiLanguage = "fr";
let lastNotice = "";
let activeResultTab = "pedagogy";
const t = (value) => uiLanguage === "en" && Object.hasOwn(english, value) ? english[value] : value;

function collectInterfaceText() {
  const sources = [];
  const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
    const raw = node.textContent;
    const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
    if (!match) continue;
    const [, lead, core, trail] = match;
    if (core && Object.hasOwn(english, core)) sources.push([node, null, core, lead, trail]);
  }
  for (const node of document.querySelectorAll("[aria-label], [placeholder]")) {
    for (const key of ["aria-label", "placeholder"]) {
      const original = node.getAttribute(key);
      if (original && Object.hasOwn(english, original)) sources.push([node, key, original, "", ""]);
    }
  }
  return sources;
}

function diagnosticText(message) {
  if (uiLanguage === "fr") return message;
  if (Object.hasOwn(english, message)) return english[message];
  const fields = {
    presentiel: "In person", asynchrone: "Asynchronous",
    effectif: "Student count", groupes: "Groups",
    Pratique: "Practice", Observation: "Observation",
  };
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
    [/^(presentiel|asynchrone) : (.*) min dépassent le budget de (.*) min\.$/, (_, mode, elapsed, limit) =>
      name(mode) + ": " + elapsed + " min exceeds the " + limit + " min budget."],
    [/^(presentiel|asynchrone) : (.*)\/(.*) min prévues \(budget exact\)\.$/, (_, mode, elapsed, limit) =>
      name(mode) + ": " + elapsed + "/" + limit + " min planned (exact budget)."],
    [/^(presentiel|asynchrone) : (.*)\/(.*) min prévues \(marge de (.*) min\)\.$/, (_, mode, elapsed, limit, margin) =>
      name(mode) + ": " + elapsed + "/" + limit + " min planned (" + margin + " min buffer)."],
    [/^Vérifier si la marge de (.*) min en (presentiel|asynchrone) est intentionnelle \(transitions, imprévus, débriefing\)\.$/, (_, margin, mode) =>
      "Verify whether the " + margin + " min " + name(mode).toLowerCase() + " buffer is intentional (transitions, contingencies, debriefing)."],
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
  H01: "Structure",
  H02: "Budget temps",
  H03: "Contraintes",
  H04: "Visibilité individuelle",
  H05: "Ancrage observations",
  H06: "Références",
};
const labels = {
  CONFORME: "Conforme",
  NON_CONFORME: "Non conforme",
  INDETERMINE: "Indéterminé",
  REVUE_HUMAINE_REQUISE: "À examiner",
};
const enumLabels = {
  constat: "Constat",
  hypothese: "Hypothèse",
  recommandation: "Recommandation",
  prevue: "Couverture prévue",
  partielle: "Couverture partielle",
  indeterminee: "Couverture indéterminée",
  etaye_dans_les_conditions_observees: "Étayé dans les conditions observées",
  appui_limite: "Appui limité",
  indetermine: "Indéterminé",
  presentiel: "Présentiel",
  asynchrone: "Asynchrone",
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

function getDemoForCase(caseId) {
  if (caseId === "CAS-02") return resources.demo;
  return resources.demos_langues[caseId] ?? null;
}

function historyKey(data) {
  return (data?.id || "SITUATION-01").trim().toUpperCase();
}

function scenarioKey(data) {
  return JSON.stringify(data, (_, value) => {
    if (!value || Array.isArray(value) || typeof value !== "object") return value;
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, value[key]]));
  });
}

function note(message, error = false) {
  lastNotice = message;
  $("notice").textContent = t(message);
  $("notice").classList.toggle("error", error);
}

function refreshSteps() {
  let key;
  try { key = historyKey(situation()); }
  catch { key = null; }
  const done = [
    preparedSituations.has(key) || active.length > 0,
    active.length > 0,
    active.length > 0,
    exportedSituations.has(key) && active.length > 0,
  ];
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

function selectResultTab(tabName) {
  activeResultTab = tabName;
  for (const btn of document.querySelectorAll("[data-result-tab]")) {
    btn.setAttribute("aria-selected", String(btn.dataset.resultTab === tabName));
  }
  for (const panel of document.querySelectorAll("[data-result-panel]")) {
    panel.hidden = panel.dataset.resultPanel !== tabName;
  }
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined && value !== null) node.textContent = value;
  if (className) node.className = className;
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

function promptOptions() {
  return {domaine: $("domain-pack").value, langue: $("analysis-language").value};
}

function analysisInstruction(language) {
  return language === "en"
    ? "IMPORTANT LANGUAGE RULE: Write ALL narrative field values (descriptions, obstacles, alignments, claims, verification details, phase/activity names, modifications) in English, regardless of the language of the prompt or input. Keep ALL JSON keys, exact skill names (didactic-object-analysis, didactic-coherence-audit, learning-evidence-validation), technical enum literals (constat, hypothese, recommandation, prevue, partielle, indeterminee, etaye_dans_les_conditions_observees, appui_limite, indetermine, presentiel, asynchrone) and situation_id strictly unchanged."
    : "Rédiger les valeurs narratives en français, quelle que soit la langue de la situation. Conserver exactement les clés JSON C1, les noms de compétences, les valeurs techniques énumérées et les identifiants.";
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
  const hasSim = Boolean(getDemoForCase($("cas").value));
  $("case-note").textContent = t(hasSim
    ? "Ce cas inclut une démonstration simulée (2 tentatives comparables)."
    : "Utilisez des données fictives sans informations personnelles. Ce cas n’a pas de simulation préenregistrée ; le bouton de simulation ouvrira CAS-02.");
  $("demo-inline").textContent = t(hasSim ? "Lancer la simulation de ce cas" : "Examiner une simulation");
}

function situationChanged() {
  $("prompt").value = "";
  $("copy-prompt").disabled = true;
  $("download-prompt").disabled = true;
  updateCaseNote();
  try { active = histories.get(historyKey(situation())) ?? []; }
  catch { active = []; }
  selected = Math.min(selected, Math.max(0, active.length - 1));
  render();
}

function statuses(attempt, id) {
  return [...new Set(attempt.rapport.controles.filter(
    (item) => item.controle === id && item.type === "automatique").map((item) => item.statut))];
}

function worstStatus(attempt, id) {
  const list = statuses(attempt, id);
  if (list.includes("NON_CONFORME")) return "NON_CONFORME";
  if (list.includes("INDETERMINE")) return "INDETERMINE";
  return "CONFORME";
}

function renderCheckStrip(attempt) {
  const strip = $("check-strip");
  strip.replaceChildren(...Object.entries(controls).map(([id, label]) => {
    const status = worstStatus(attempt, id);
    const chip = element("button", undefined, "check-chip " + status);
    chip.type = "button";
    chip.append(
      element("span", id, "check-chip-code"),
      element("span", t(label)),
      element("span", t(labels[status]), "badge " + status),
    );
    chip.addEventListener("click", () => {
      selectResultTab("audit");
      const target = document.querySelector(`.control[data-control="${id}"]`);
      if (target) target.scrollIntoView({behavior: "smooth", block: "nearest"});
    });
    return chip;
  }));
}

function renderDemoCallout(attempt) {
  const box = $("demo-callout");
  const isSim = attempt.rapport.mode === "SIMULATED";
  if (!isSim) {
    box.hidden = true;
    box.replaceChildren();
    return;
  }
  box.hidden = false;
  const noteObj = resources.demo_notes?.[attempt.rapport.situation_id];
  const noteText = noteObj ? (uiLanguage === "en" ? noteObj.en : noteObj.fr) : "";
  const actions = element("div", undefined, "actions");
  active.forEach((item, idx) => {
    const btn = element("button", `${idx + 1} · ${t(item.origine)}`, "secondary");
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(idx === selected));
    btn.addEventListener("click", () => {
      selected = idx;
      render();
    });
    actions.append(btn);
  });
  const cmpBtn = element("button", t("Voir le tableau comparatif (Étape 4)"), "secondary");
  cmpBtn.type = "button";
  cmpBtn.addEventListener("click", () => go("4"));
  actions.append(cmpBtn);
  box.replaceChildren(
    ...(noteText ? [element("p", noteText)] : []),
    actions,
  );
}

function renderAnalyticList(items, emptyText = "Aucun élément renseigné.") {
  if (!Array.isArray(items) || !items.length) return element("p", t(emptyText), "ds-empty");
  const ul = element("ul", undefined, "ds-list");
  for (const item of items) {
    const li = element("li", undefined, "ds-item");
    if (typeof item === "string") {
      li.textContent = item;
    } else if (item && typeof item === "object") {
      if (item.statut) {
        li.append(element("span", t(enumLabels[item.statut] ?? item.statut), "badge " + item.statut));
      }
      if (item.description) li.append(element("p", item.description));
      if (item.appui) li.append(element("div", `${t("Appui")} : ${item.appui}`, "ds-meta"));
    }
    ul.append(li);
  }
  return ul;
}

function renderPedagogicalView(attempt) {
  const container = $("tab-pedagogy");
  const parsed = attempt.parsed;
  if (!parsed?.ok || !parsed.value?.analyses) {
    container.replaceChildren(
      element("p", t("Analyse pédagogique indisponible : la réponse n’a pas pu être lue au format C1. Consultez l’onglet Vérifications détaillées."), "muted"),
    );
    return;
  }
  const analyses = parsed.value.analyses;
  const ds1 = analyses["didactic-object-analysis"];
  const ds2 = analyses["didactic-coherence-audit"];
  const ds3 = analyses["learning-evidence-validation"];
  const sitObs = attempt.situation_snapshot?.observations ?? [];

  const stack = element("div", undefined, "ds-stack");

  // DS01
  if (ds1) {
    const sec = element("article", undefined, "ds-section");
    const head = element("div", undefined, "ds-header");
    const h3 = element("h3");
    h3.append(element("span", "DS01", "ds-code"), element("span", t("Objet didactique")));
    head.append(h3, element("span", t("Ce qui doit être construit et les opérations intellectuelles visées."), "ds-subtitle"));
    sec.append(head);

    const cols = element("div", undefined, "ds-columns");
    const makeBlock = (title, content) => {
      const b = element("div", undefined, "ds-block");
      b.append(element("h4", t(title)), content);
      return b;
    };
    cols.append(
      makeBlock("Savoir de référence", ds1.savoir_reference
        ? renderAnalyticList([ds1.savoir_reference])
        : element("p", t("Abstention (aucune référence fournie)."), "ds-empty")),
      makeBlock("Savoir à construire", ds1.savoir_a_construire
        ? renderAnalyticList([ds1.savoir_a_construire])
        : element("p", t("Aucun élément renseigné."), "ds-empty")),
      makeBlock("Opérations intellectuelles attendues", renderAnalyticList(ds1.operations_attendues)),
      makeBlock("Obstacles possibles", renderAnalyticList(ds1.obstacles_possibles)),
      makeBlock("Prérequis", renderAnalyticList(ds1.prerequis)),
      makeBlock("Informations manquantes", renderAnalyticList([...(ds1.informations_manquantes ?? []), ...(ds1.limites ?? [])])),
    );
    sec.append(cols);
    stack.append(sec);
  }

  // DS02
  if (ds2) {
    const sec = element("article", undefined, "ds-section");
    const head = element("div", undefined, "ds-header");
    const h3 = element("h3");
    h3.append(element("span", "DS02", "ds-code"), element("span", t("Cohérence didactique")));
    head.append(h3, element("span", t("Alignement entre objectifs, occasions de pratique, assistance et évaluation."), "ds-subtitle"));
    sec.append(head);

    if (Array.isArray(ds2.alignements) && ds2.alignements.length) {
      for (const al of ds2.alignements) {
        const card = element("div", undefined, "alignment-card");
        const top = element("div", undefined, "card-top");
        top.append(
          element("strong", al.objectif || t("Alignements identifiés")),
          element("span", t(enumLabels[al.couverture] ?? al.couverture), "badge " + al.couverture),
        );
        const dl = element("dl", undefined, "meta-grid");
        for (const [label, val] of [
          ["Opération", al.operation],
          ["Occasion prévue", al.occasion],
          ["Évaluation", al.evaluation],
          ["Unité", al.unite],
          ["Appui", al.appui],
        ]) {
          if (val) {
            dl.append(element("dt", t(label)), element("dd", val));
          }
        }
        card.append(top, dl);
        sec.append(card);
      }
    } else {
      sec.append(element("p", t("Aucun élément renseigné."), "ds-empty"));
    }

    const cols = element("div", undefined, "ds-columns ds-columns-spaced");
    const addListBlock = (title, arr) => {
      const b = element("div", undefined, "ds-block");
      b.append(element("h4", t(title)), renderAnalyticList(arr));
      cols.append(b);
    };
    addListBlock("Ajustements proposés", ds2.ajustements);
    addListBlock("Responsabilités & rôles", ds2.responsabilites);
    addListBlock("Obstacles possibles", ds2.obstacles_possibles);
    addListBlock("Contraintes relevées", [...(ds2.contraintes ?? []), ...(ds2.limites ?? [])]);
    sec.append(cols);
    stack.append(sec);
  }

  // DS03
  if (ds3) {
    const sec = element("article", undefined, "ds-section");
    const head = element("div", undefined, "ds-header");
    const h3 = element("h3");
    h3.append(element("span", "DS03", "ds-code"), element("span", t("Preuves d’apprentissage")));
    head.append(h3, element("span", t("Ce que les observations disponibles permettent réellement d’affirmer."), "ds-subtitle"));
    sec.append(head);

    if (Array.isArray(ds3.affirmations) && ds3.affirmations.length) {
      for (const claim of ds3.affirmations) {
        const card = element("div", undefined, "claim-card");
        const top = element("div", undefined, "card-top");
        top.append(
          element("strong", claim.affirmation),
          element("span", t(enumLabels[claim.statut] ?? claim.statut), "badge " + claim.statut),
        );
        card.append(top);

        const dl = element("dl", undefined, "meta-grid");
        for (const [label, val] of [
          ["Dimension", claim.dimension],
          ["Unité", claim.unite],
          ["Portée de l’inférence", claim.portee],
          ["Conditions d’assistance", claim.conditions_assistance],
        ]) {
          if (val) dl.append(element("dt", t(label)), element("dd", val));
        }
        if (dl.childElementCount) card.append(dl);

        // Inline cited observations to prevent automation bias!
        if (Array.isArray(claim.observations) && claim.observations.length) {
          for (const idx of claim.observations) {
            const exists = Number.isInteger(idx) && idx >= 0 && idx < sitObs.length;
            const quote = element("div", undefined, exists ? "obs-quote" : "obs-quote obs-missing");
            quote.append(
              element("strong", `${t("Observation citée")} [#${idx}]`),
              element("span", exists ? sitObs[idx] : t("Indice d’observation inexistant dans la situation.")),
            );
            card.append(quote);
          }
        } else {
          const quote = element("div", undefined, claim.statut === "indetermine" ? "obs-quote" : "obs-quote obs-missing");
          quote.append(element("span", t("Aucune observation reliée à cette affirmation.")));
          card.append(quote);
        }

        if (Array.isArray(claim.limites) && claim.limites.length) {
          card.append(element("div", `${t("Limites")} : ${claim.limites.join(" · ")}`, "ds-meta"));
        }

        if (claim.verification_proposee && typeof claim.verification_proposee === "object") {
          const vp = claim.verification_proposee;
          const vCard = element("div", undefined, "verification-card");
          vCard.append(element("h5", t("Vérification proposée")));
          const vdl = element("dl", undefined, "meta-grid");
          for (const [label, key] of [
            ["Tâche", "tache"], ["Unité", "unite"], ["Critère", "critere"],
            ["Trace attendue", "trace"], ["Moment", "moment"], ["Assistance", "assistance"],
          ]) {
            if (vp[key]) vdl.append(element("dt", t(label)), element("dd", vp[key]));
          }
          vCard.append(vdl);
          card.append(vCard);
        }
        sec.append(card);
      }
    } else {
      sec.append(element("p", t("Aucun élément renseigné."), "ds-empty"));
    }
    stack.append(sec);
  }

  container.replaceChildren(stack);
}

function renderScenarioView(attempt) {
  const container = $("tab-scenario");
  const plan = attempt.parsed?.ok ? attempt.parsed.value?.scenario_final : null;
  if (!plan || !Array.isArray(plan.phases)) {
    container.replaceChildren(element("p", t("Aucun scénario final structuré n’est présent dans cette réponse."), "muted"));
    return;
  }
  const snap = attempt.situation_snapshot ?? {};
  const totals = {presentiel: 0, asynchrone: 0};
  const practiced = new Set();
  const observed = new Set();

  const phaseCards = plan.phases.map((phase, idx) => {
    let phaseMax = 0;
    const trackRows = (phase.pistes ?? []).map((track, tIdx) => {
      let trackMin = 0;
      const actList = element("div", undefined, "activity-list");
      for (const act of track) {
        const dur = (Number(act.minutes) || 0) * (Number(act.repetitions) || 0);
        trackMin += dur;
        for (const p of act.pratique ?? []) practiced.add(p);
        for (const o of act.observation ?? []) observed.add(o);

        const chip = element("div", undefined, "activity-chip");
        chip.append(element("strong", act.nom));
        const meta = element("div", undefined, "activity-meta");
        const repLabel = Number(act.repetitions) === 1 ? t("tour") : t("tours");
        meta.append(
          element("span", `${act.minutes} min × ${act.repetitions} ${repLabel} = ${dur} min`),
          element("span", act.observateur ? `${t("Observateur")}: ${act.observateur}` : t("Sans observateur")),
        );
        if ((act.pratique?.length ?? 0) > 0 || (act.observation?.length ?? 0) > 0) {
          meta.append(element("span", `P:${act.pratique?.length ?? 0} · O:${act.observation?.length ?? 0}`));
        }
        chip.append(meta);
        actList.append(chip);
      }
      if (trackMin > phaseMax) phaseMax = trackMin;
      const row = element("div", undefined, "track-row");
      if ((phase.pistes?.length ?? 0) > 1) {
        row.append(element("div", `${t("Piste")} ${tIdx + 1} · ${trackMin} min`, "track-title"));
      }
      row.append(actList);
      return row;
    });

    if (phase.modalite in totals) totals[phase.modalite] += phaseMax;

    const card = element("article", undefined, "phase-card " + (phase.modalite || ""));
    const head = element("div", undefined, "phase-head");
    head.append(
      element("h4", `${idx + 1}. ${phase.nom}`),
      element("span", `${t(enumLabels[phase.modalite] ?? phase.modalite)} · ${phaseMax} min`, "phase-duration"),
    );
    const tracksWrap = element("div", undefined, "track-list");
    tracksWrap.append(...trackRows);
    card.append(head, tracksWrap);
    return card;
  });

  const metrics = element("div", undefined, "scenario-metrics");
  const addMetric = (label, valueText, ratio, tone) => {
    const card = element("div", undefined, "metric-card " + tone);
    card.append(
      element("div", t(label), "metric-label"),
      element("div", valueText, "metric-value"),
    );
    if (ratio !== null) {
      const bar = element("progress", undefined, "metric-progress");
      bar.max = 100;
      bar.value = Math.max(0, Math.min(100, Math.round(ratio * 100)));
      bar.setAttribute("aria-label", `${t(label)}: ${valueText}`);
      card.append(bar);
    }
    metrics.append(card);
  };

  const pLimit = snap.contraintes?.presentiel_minutes ?? null;
  const aLimit = snap.contraintes?.asynchrone_minutes ?? null;
  const count = snap.effectif ?? plan.effectif ?? null;

  const timeTone = (used, lim) => {
    if (lim === null) return "";
    if (used > lim) return "fail";
    if (lim > 0 && (lim - used) / lim > 0.2) return "warn";
    return "ok";
  };

  addMetric(
    "Présentiel",
    pLimit !== null ? `${totals.presentiel} / ${pLimit} min` : `${totals.presentiel} min`,
    pLimit ? totals.presentiel / pLimit : null,
    timeTone(totals.presentiel, pLimit),
  );
  addMetric(
    "Asynchrone",
    aLimit !== null ? `${totals.asynchrone} / ${aLimit} min` : `${totals.asynchrone} min`,
    aLimit ? totals.asynchrone / aLimit : (aLimit === 0 && totals.asynchrone === 0 ? 1 : null),
    timeTone(totals.asynchrone, aLimit),
  );
  addMetric(
    "Pratique individuelle",
    count !== null ? `${practiced.size} / ${count}` : `${practiced.size}`,
    count ? practiced.size / count : null,
    count !== null ? (practiced.size === count ? "ok" : "fail") : "",
  );
  addMetric(
    "Observation individuelle",
    count !== null ? `${observed.size} / ${count}` : `${observed.size}`,
    count ? observed.size / count : null,
    count !== null ? (observed.size === count ? "ok" : "fail") : "",
  );

  const timeline = element("div", undefined, "phase-timeline");
  timeline.append(...phaseCards);

  const children = [metrics, timeline];
  if (Array.isArray(plan.modifications) && plan.modifications.length) {
    const modBox = element("div", undefined, "modifications-box");
    modBox.append(element("h4", t("Modifications soumises à arbitrage enseignant")));
    const ul = element("ul");
    for (const mod of plan.modifications) ul.append(element("li", mod));
    modBox.append(ul);
    children.push(modBox);
  }
  container.replaceChildren(...children);
}

function renderDiagnostic() {
  const attempt = active[selected];
  if (!attempt) return;

  renderDemoCallout(attempt);
  renderCheckStrip(attempt);
  renderPedagogicalView(attempt);
  renderScenarioView(attempt);

  // Show drift notice if current form differs from the snapshot used for this attempt
  let drifted = false;
  try {
    drifted = attempt.situation_key !== scenarioKey(situation());
  } catch {
    drifted = true;
  }
  $("drift-notice").hidden = !drifted;
  $("drift-notice").textContent = drifted
    ? t("Attention : le formulaire actuel a été modifié depuis cette tentative. Les résultats ci-dessous correspondent au scénario enregistré au moment du contrôle.")
    : "";

  const summary = element("div", undefined, "review-summary");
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
    const card = element("article", undefined, "control");
    card.dataset.control = id;
    const heading = element("h3");
    heading.append(element("span", id, "control-id"), element("span", t(label)));
    card.append(heading);
    const automatic = element("ul");
    const review = element("ul", undefined, "human-review");
    for (const item of attempt.rapport.controles.filter((entry) => entry.controle === id)) {
      const row = element("li");
      const human = item.type === "humaine";
      const status = element("span", t(human ? "Revue humaine requise" : labels[item.statut]), "badge " + item.statut);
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

function render() {
  refreshSteps();
  $("results").hidden = !active.length;
  $("no-result").hidden = Boolean(active.length);
  for (const id of ["export", "export-json", "report-attempt"]) $(id).disabled = !active.length;
  if (!active.length) {
    $("comparison").replaceChildren();
    $("report-attempt").replaceChildren();
    $("correction-box").hidden = true;
    $("demo-callout").hidden = true;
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
        cell.append(element("span", t(labels[status]), "badge " + status));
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
  selectResultTab(activeResultTab);
}

async function check(data, raw, origin, options = promptOptions()) {
  if (!raw.trim()) throw new Error("Collez ou chargez une réponse avant le contrôle.");
  const bytes = new TextEncoder().encode(raw);
  if (bytes.length > MAX_FILE) throw new Error("La réponse dépasse 2 Mo.");
  const findings = SocratikHarness.audit(raw, data);
  const parsed = SocratikHarness.parsePayload(raw);
  const digest = globalThis.crypto?.subtle ? await crypto.subtle.digest("SHA-256", bytes) : null;
  const hash = digest ? Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("") : null;
  const correction = SocratikHarness.correction(data, findings, options.langue);
  const result = {
    rapport: {
      mode: origin.startsWith("Simulation") ? "SIMULATED" : "MANUAL_ESR",
      version_contrat: "C1",
      situation_id: data.id,
      sha256_reponse_brute: hash,
      controles: findings,
    },
    correction,
    parsed,
    situation_snapshot: structuredClone(data),
    situation_key: scenarioKey(data),
  };
  const key = historyKey(data);
  const attempts = histories.get(key) ?? [];
  attempts.push({
    ...result,
    origine: origin,
    reponse_brute: raw,
    options_analyse: options,
    prompt_prepare: origin.startsWith("Simulation") ? null : prompts.get(promptKey(data, options)) ?? null,
  });
  histories.set(key, attempts);
  if (key === historyKey(situation())) {
    active = attempts;
    selected = attempts.length - 1;
    activeResultTab = parsed.ok && parsed.value?.analyses ? "pedagogy" : "audit";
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
  exportedSituations.add(historyKey(data));
  refreshSteps();
  if (asJSON) {
    const cleanAttempts = active.map(({parsed, situation_key, ...rest}) => rest);
    download("didalens-traces.json", JSON.stringify({situation: data, tentatives: cleanAttempts}, null, 2),
      "application/json");
    return;
  }
  const text = [
    t("Didalens — Rapport enseignant"),
    `${t("Situation")} ${data.id} · ${data.discipline} · ${data.niveau}`,
    "", t("Objectifs"), ...data.objectifs.map((item) => `- ${item}`),
    "", t("Tâches"), ...data.taches.map((item) => `- ${item}`),
    ...active.flatMap((item, i) => [
      "",
      `${t("Tentative")} ${i + 1} · ${t(item.origine)}`,
      `SHA-256 ${item.rapport.sha256_reponse_brute ?? t("indisponible")}`,
      ...item.rapport.controles.map((entry) =>
        `${entry.controle} ${t(controls[entry.controle])} — ${t(labels[entry.statut])} — ${diagnosticText(entry.message)}`),
      ...(item.correction ? ["", t("Recommandation"), t("Examiner les points signalés et comparer une réponse révisée."), "", item.correction] : []),
    ]),
  ].join("\n");
  download("didalens-rapport.txt", text, "text/plain;charset=utf-8");
}

async function runSimulation() {
  const selectedCase = $("cas").value;
  const demo = getDemoForCase(selectedCase);
  const fallback = !demo;
  const id = demo ? selectedCase : "CAS-02";
  const responses = demo ?? resources.demo;

  $("cas").value = id;
  loadSituation(cases[id]);
  const data = situation();
  const key = historyKey(data);
  // Keep manual attempts, replace any prior simulated replay for a clean 2-step comparison.
  const existingManual = (histories.get(key) ?? []).filter((item) => item.rapport.mode !== "SIMULATED");
  histories.set(key, existingManual);

  const opts = resources.options_cas[id] ?? promptOptions();
  for (const response of responses) {
    await check(data, response.texte, response.origine, opts);
  }
  // Land on Attempt 1 (first simulated attempt) in Step 3 so the user immediately sees the contrast.
  selected = existingManual.length;
  activeResultTab = "pedagogy";
  render();
  go("3");
  note(fallback
    ? "Aucune simulation n’est associée à ce cas ; ouverture de la démonstration sur CAS-02 (Sciences du vivant)."
    : "Démonstration chargée (2 tentatives simulées). Comparez Simulation 1 et Simulation 2 ci-dessous.");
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
for (const tabBtn of document.querySelectorAll("[data-result-tab]")) {
  tabBtn.addEventListener("click", () => selectResultTab(tabBtn.dataset.resultTab));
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
  preparedSituations.add(historyKey(requiredSituation()));
  refreshSteps();
  go("2");
});
$("next-report").addEventListener("click", () => go("4"));
$("copy-prompt").addEventListener("click", () => copy("prompt"));
$("download-prompt").addEventListener("click", () =>
  download("didalens-prompt-esr.json", $("prompt").value, "application/json"));
$("copy-correction").addEventListener("click", () => copy("correction"));
$("export").addEventListener("click", () => exportData(false));
$("export-json").addEventListener("click", () => exportData(true));
function buildPromptText(data, options) {
  const pack = resources.packs[options.domaine];
  const prompt = JSON.stringify({
    instructions_systeme: {
      langue_analyse: analysisInstruction(options.langue),
      ...resources.prompt.instructions_systeme,
      ...(pack ? {usage_domaine: "Mobiliser les repères du domaine dans DS01, DS02 et DS03. Ils ne remplacent ni les données de la situation ni une référence disciplinaire fournie au titre de C1."} : {}),
    },
    ressources_scientifiques: [
      ...resources.prompt.ressources_scientifiques,
      ...(pack ? [{domaine: pack.titre, dossier_de_references: pack.reperes}] : []),
    ],
    situation_pedagogique: data,
  }, null, 2) + "\n";
  prompts.set(promptKey(data, options), prompt);
  preparedSituations.add(historyKey(data));
  refreshSteps();
  $("prompt").value = prompt;
  $("copy-prompt").disabled = false;
  $("download-prompt").disabled = false;
  return prompt;
}

action("prompt-button", async () => {
  const data = requiredSituation();
  const options = promptOptions();
  buildPromptText(data, options);
  note("Les consignes sont prêtes à copier.");
});

action("run-ai-analyze", async () => {
  const data = requiredSituation();
  const options = promptOptions();
  const provider = $("ai-provider").value;
  const prompt = buildPromptText(data, options);
  note("Analyse directe en cours…");
  const res = await fetch("/api/ai/analyze", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      prompt,
      provider,
      language: options.langue,
    }),
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(payload.error || `Erreur serveur (${res.status}).`);
  const raw = String(payload.raw || "");
  $("response").value = raw;
  imported = null;
  const origin = provider === "mistral" ? "Analyse directe (Mistral AI)" : "Analyse directe (Gemini)";
  await check(data, raw, origin, options);
  go("3");
  note("Analyse directe terminée et contrôlée par le harnais Didalens.");
});

action("run-ai-revision", async () => {
  const current = active[selected];
  if (!current || !current.correction) return;
  const data = requiredSituation();
  const options = current.options_analyse ?? promptOptions();
  const provider = $("ai-provider").value;
  const prompt = current.prompt_prepare || buildPromptText(data, options);
  note("Révision directe en cours…");
  const res = await fetch("/api/ai/analyze", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      prompt,
      provider,
      language: options.langue,
      previousResponse: current.reponse_brute,
      correctionPrompt: current.correction,
    }),
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(payload.error || `Erreur serveur (${res.status}).`);
  const raw = String(payload.raw || "");
  $("response").value = raw;
  imported = null;
  const origin = provider === "mistral" ? "Révision directe (Mistral AI)" : "Révision directe (Gemini)";
  await check(data, raw, origin, options);
  go("4");
  note("Révision directe terminée et ajoutée à la comparaison.");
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
  note("Tentative contrôlée. Consultez l’analyse pédagogique, le scénario et les vérifications ci-dessous.");
});
action("demo", runSimulation);
action("demo-inline", runSimulation);

/* Document analysis studio (.pdf, .docx, .xlsx, .pptx) & Grounded didactic research */
let lastDocResult = null;
let lastResearchResult = null;
const MAX_DOC_BYTES = 15 * 1024 * 1024;

function setToolStatus(id, message, isError = false) {
  const el = $(id);
  el.textContent = message ? t(message) : "";
  el.classList.toggle("error", isError);
}

function safeExternalUrl(uri) {
  if (typeof uri !== "string") return null;
  try {
    const parsed = new URL(uri);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.toString();
    return null;
  } catch {
    return null;
  }
}

function renderStructuredProse(container, text) {
  const lines = String(text || "").split(/\r?\n/);
  let currentList = null;
  const flushList = () => {
    if (currentList) {
      container.append(currentList);
      currentList = null;
    }
  };
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }
    const headingMatch = /^#{1,4}\s+(.*)$/.exec(line);
    if (headingMatch) {
      flushList();
      container.append(element("h4", headingMatch[1].replace(/\*\*/g, "")));
      continue;
    }
    const bulletMatch = /^(?:[-*•]|\d+\.)\s+(.*)$/.exec(line);
    if (bulletMatch) {
      if (!currentList) currentList = element("ul");
      currentList.append(element("li", bulletMatch[1].replace(/\*\*/g, "")));
      continue;
    }
    flushList();
    container.append(element("p", line.replace(/\*\*/g, "")));
  }
  flushList();
}

function renderDocumentOutput(payload) {
  const box = $("doc-output");
  if (!payload) {
    box.hidden = true;
    box.replaceChildren();
    return;
  }
  box.hidden = false;
  const card = element("article", undefined, "doc-result-card");
  const head = element("div", undefined, "doc-result-head");
  const headingText = payload.mode === "summary"
    ? (payload.data?.title || t("Synthèse du document"))
    : payload.mode === "extract_situation"
      ? t("Situation extraite du document")
      : t("Réponse ancrée dans le document");
  head.append(element("h3", headingText));
  const meta = element("div", undefined, "doc-meta-row");
  if (payload.data?.document_type) meta.append(element("span", payload.data.document_type, "badge recommandation"));
  meta.append(element("span", `${payload.fileName} · ${payload.provider === "mistral" ? "Mistral AI" : "Gemini"} (${payload.model})`));
  head.append(meta);
  card.append(head);

  if (payload.mode === "qa") {
    const prose = element("div", undefined, "research-report");
    renderStructuredProse(prose, payload.answer);
    card.append(prose);
  } else if (payload.mode === "summary" && payload.data) {
    const d = payload.data;
    if (d.summary) {
      const sec = element("div", undefined, "doc-section");
      sec.append(element("h4", t("Synthèse du document")), element("p", d.summary));
      card.append(sec);
    }
    if (Array.isArray(d.key_points) && d.key_points.length) {
      const sec = element("div", undefined, "doc-section");
      sec.append(element("h4", t("Points clés")));
      const ul = element("ul");
      for (const pt of d.key_points) ul.append(element("li", String(pt)));
      sec.append(ul);
      card.append(sec);
    }
    if (Array.isArray(d.extracted_data) && d.extracted_data.length) {
      const sec = element("div", undefined, "doc-section");
      sec.append(element("h4", t("Données structurées extraites")));
      const wrap = element("div", undefined, "extracted-table-wrap");
      const table = element("table", undefined, "extracted-table");
      const thead = element("thead");
      const hrow = element("tr");
      hrow.append(element("th", t("Élément")), element("th", t("Valeur")), element("th", t("Repère")));
      thead.append(hrow);
      const tbody = element("tbody");
      for (const row of d.extracted_data) {
        const tr = element("tr");
        tr.append(
          element("td", String(row?.label ?? "")),
          element("td", String(row?.value ?? "")),
          element("td", String(row?.source_location ?? "—")),
        );
        tbody.append(tr);
      }
      table.append(thead, tbody);
      wrap.append(table);
      sec.append(wrap);
      card.append(sec);
    }
    if (Array.isArray(d.didactic_signals) && d.didactic_signals.length) {
      const sec = element("div", undefined, "doc-section");
      sec.append(element("h4", t("Signaux didactiques et pédagogiques")));
      const ul = element("ul");
      for (const sig of d.didactic_signals) ul.append(element("li", String(sig)));
      sec.append(ul);
      card.append(sec);
    }
    if (d.limitations) {
      const sec = element("div", undefined, "doc-section");
      sec.append(element("h4", t("Limites et éléments manquants")), element("p", d.limitations));
      card.append(sec);
    }
  } else if (payload.mode === "extract_situation" && payload.data) {
    const d = payload.data;
    const summaryRows = [
      [t("Discipline"), d.discipline || "—"],
      [t("Niveau"), d.niveau || "—"],
      [t("Effectif"), d.effectif ?? "—"],
      [t("Présentiel (min)"), d.presentiel_minutes ?? "—"],
      [t("Asynchrone (min)"), d.asynchrone_minutes ?? "—"],
      [t("Ressources"), d.ressources || "—"],
      [t("Assistance"), d.assistance || "—"],
      [t("Évaluation"), d.evaluation || "—"],
    ];
    const wrap = element("div", undefined, "extracted-table-wrap");
    const table = element("table", undefined, "extracted-table");
    const tbody = element("tbody");
    for (const [label, val] of summaryRows) {
      const tr = element("tr");
      tr.append(element("th", label), element("td", String(val)));
      tbody.append(tr);
    }
    table.append(tbody);
    wrap.append(table);
    card.append(wrap);

    if (Array.isArray(d.objectifs) && d.objectifs.length) {
      const sec = element("div", undefined, "doc-section");
      sec.append(element("h4", t("Objectifs")));
      const ul = element("ul");
      for (const item of d.objectifs) ul.append(element("li", String(item)));
      sec.append(ul);
      card.append(sec);
    }
    if (Array.isArray(d.taches) && d.taches.length) {
      const sec = element("div", undefined, "doc-section");
      sec.append(element("h4", t("Tâches")));
      const ul = element("ul");
      for (const item of d.taches) ul.append(element("li", String(item)));
      sec.append(ul);
      card.append(sec);
    }
    if (d.extraction_notes) {
      const sec = element("div", undefined, "doc-section");
      sec.append(element("h4", t("Notes d’extraction")), element("p", d.extraction_notes));
      card.append(sec);
    }

    const actions = element("div", undefined, "doc-result-actions");
    const loadBtn = element("button", t("Charger cette situation dans l’atelier"));
    loadBtn.type = "button";
    loadBtn.addEventListener("click", () => {
      const cleanId = "DOC-" + String(payload.fileName || "01").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9]+/g, "-").toUpperCase().slice(0, 18);
      const nextSituation = {
        id: cleanId || "DOC-01",
        discipline: d.discipline || "",
        niveau: d.niveau || "",
        objectifs: Array.isArray(d.objectifs) ? d.objectifs.filter(Boolean) : [],
        taches: Array.isArray(d.taches) ? d.taches.filter(Boolean) : [],
        effectif: Number.isInteger(d.effectif) && d.effectif > 0 ? d.effectif : null,
        contraintes: {
          ...(Number.isInteger(d.presentiel_minutes) && d.presentiel_minutes >= 0 ? {presentiel_minutes: d.presentiel_minutes} : {}),
          ...(Number.isInteger(d.asynchrone_minutes) && d.asynchrone_minutes >= 0 ? {asynchrone_minutes: d.asynchrone_minutes} : {}),
        },
        ressources: d.ressources || "",
        assistance: d.assistance || "",
        evaluation: d.evaluation || "",
        observations: Array.isArray(d.observations) ? d.observations.filter(Boolean) : [],
        source_refs: payload.fileName ? [`Document importé : ${payload.fileName}`] : [],
      };
      $("cas").value = "";
      loadSituation(nextSituation);
      go("1", false);
      $("atelier").scrollIntoView({behavior: "smooth"});
      $("situation-form").focus();
      note("Situation extraite chargée dans l’étape 1. Vérifiez et complétez les champs si nécessaire.");
    });
    actions.append(loadBtn);
    card.append(actions);
  }

  box.replaceChildren(card);
}

function renderResearchOutput(payload) {
  const box = $("research-output");
  if (!payload) {
    box.hidden = true;
    box.replaceChildren();
    return;
  }
  box.hidden = false;
  const card = element("article", undefined, "doc-result-card");
  const head = element("div", undefined, "doc-result-head");
  head.append(element("h3", t("Synthèse de recherche")));
  const meta = element("div", undefined, "doc-meta-row");
  meta.append(element("span", `${payload.provider === "mistral" ? "Mistral AI" : "Gemini"} (${payload.model})`));
  head.append(meta);
  card.append(head);

  const reportEl = element("div", undefined, "research-report");
  renderStructuredProse(reportEl, payload.report);
  card.append(reportEl);

  if (Array.isArray(payload.searchQueries) && payload.searchQueries.length) {
    const sec = element("div", undefined, "doc-section");
    sec.append(element("h4", t("Requêtes web mobilisées")));
    const chips = element("div", undefined, "research-queries");
    for (const q of payload.searchQueries) chips.append(element("span", String(q), "query-chip"));
    sec.append(chips);
    card.append(sec);
  }

  const sourcesSec = element("div", undefined, "doc-section");
  sourcesSec.append(element("h4", t("Sources web citées")));
  const validSources = Array.isArray(payload.sources)
    ? payload.sources.map((s) => ({title: String(s?.title || s?.uri || ""), uri: safeExternalUrl(s?.uri)})).filter((s) => s.uri)
    : [];
  if (validSources.length) {
    const ol = element("ol", undefined, "sources-list");
    for (const src of validSources) {
      const li = element("li");
      const a = element("a", src.title);
      a.href = src.uri;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      li.append(a);
      ol.append(li);
    }
    sourcesSec.append(ol);
    const actions = element("div", undefined, "doc-result-actions");
    const injectBtn = element("button", t("Ajouter les sources aux références (source_refs)"), "secondary");
    injectBtn.type = "button";
    injectBtn.addEventListener("click", () => {
      const existing = $("source_refs").value.split("\n").map((l) => l.trim()).filter(Boolean);
      const existingSet = new Set(existing);
      for (const src of validSources) {
        const ref = `${src.title} (${src.uri})`;
        if (!existingSet.has(ref)) {
          existing.push(ref);
          existingSet.add(ref);
        }
      }
      $("source_refs").value = existing.join("\n");
      situationChanged();
      setToolStatus("research-status", "Sources ajoutées au champ Identifiants de références (source_refs) de l’étape 1.");
      note("Sources ajoutées au champ Identifiants de références (source_refs) de l’étape 1.");
    });
    actions.append(injectBtn);
    card.append(sourcesSec, actions);
  } else {
    sourcesSec.append(element("p", t("Aucune source web directe renvoyée (mode synthèse disciplinaire sans recherche web)."), "muted"));
    card.append(sourcesSec);
  }

  box.replaceChildren(card);
}

$("doc-mode").addEventListener("change", () => {
  $("doc-question-wrap").hidden = $("doc-mode").value !== "qa";
});

$("doc-run").addEventListener("click", async () => {
  const [file] = $("doc-file").files;
  if (!file) {
    setToolStatus("doc-status", "Sélectionnez un fichier PDF, Word (.docx), Excel (.xlsx) ou PowerPoint (.pptx).", true);
    return;
  }
  if (file.size > MAX_DOC_BYTES) {
    setToolStatus("doc-status", "Le fichier dépasse la limite de 15 Mo.", true);
    return;
  }
  const mode = $("doc-mode").value;
  const provider = $("doc-provider").value;
  const question = $("doc-question").value.trim();
  if (mode === "qa" && !question) {
    setToolStatus("doc-status", "Saisissez une question à poser sur le document.", true);
    $("doc-question").focus();
    return;
  }

  const btn = $("doc-run");
  btn.disabled = true;
  setToolStatus("doc-status", "Analyse du document en cours…");
  try {
    const form = new FormData();
    form.append("file", file);
    form.append("mode", mode);
    form.append("provider", provider);
    form.append("language", uiLanguage);
    if (question) form.append("question", question);

    const res = await fetch("/api/ai/document", {method: "POST", body: form});
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(payload.error || `Erreur serveur (${res.status}).`);
    lastDocResult = payload;
    renderDocumentOutput(lastDocResult);
    setToolStatus("doc-status", "Analyse du document terminée.");
  } catch (error) {
    setToolStatus("doc-status", error.message, true);
  } finally {
    btn.disabled = false;
  }
});

$("research-prefill").addEventListener("click", () => {
  const discipline = $("discipline").value.trim();
  const niveau = $("niveau").value.trim();
  const firstObjective = $("objectifs").value.split("\n").map((l) => l.trim()).find(Boolean) || "";
  const assistance = $("assistance").value.trim();
  if (!discipline && !firstObjective) {
    setToolStatus("research-status", "Renseignez au moins la discipline ou un objectif à l’étape 1 pour pré-remplir la question.", true);
    return;
  }
  const parts = [];
  if (uiLanguage === "en") {
    parts.push(`What peer-reviewed didactic research and assessment strategies support ${firstObjective || "student learning"}`);
    if (discipline) parts.push(`in ${discipline}`);
    if (niveau) parts.push(`(${niveau})`);
    if (assistance) parts.push(`when students use: ${assistance}`);
    $("research-query").value = parts.join(" ") + "?";
  } else {
    parts.push(`Quels travaux didactiques et modalités d’évaluation permettent d’étayer « ${firstObjective || "l’apprentissage visé"} »`);
    if (discipline) parts.push(`en ${discipline}`);
    if (niveau) parts.push(`(${niveau})`);
    if (assistance) parts.push(`avec l’assistance suivante : ${assistance}`);
    $("research-query").value = parts.join(" ") + " ?";
  }
  setToolStatus("research-status", "Question pré-remplie à partir de votre situation actuelle.");
  $("research-query").focus();
});

$("research-run").addEventListener("click", async () => {
  const query = $("research-query").value.trim();
  if (!query) {
    setToolStatus("research-status", "Saisissez une question de recherche didactique.", true);
    $("research-query").focus();
    return;
  }
  const provider = $("research-provider").value;
  const btn = $("research-run");
  btn.disabled = true;
  setToolStatus("research-status", "Recherche didactique en cours…");
  try {
    const res = await fetch("/api/ai/research", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        query,
        discipline: $("discipline").value.trim(),
        level: $("niveau").value.trim(),
        language: uiLanguage,
        provider,
      }),
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(payload.error || `Erreur serveur (${res.status}).`);
    lastResearchResult = payload;
    renderResearchOutput(lastResearchResult);
    setToolStatus("research-status", "Recherche didactique terminée.");
  } catch (error) {
    setToolStatus("research-status", error.message, true);
  } finally {
    btn.disabled = false;
  }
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
    for (const meta of document.querySelectorAll('meta[name="description"], meta[property="og:description"]')) {
      meta.content = t("Un regard critique sur les usages pédagogiques de l'IA.");
    }
    for (const control of document.querySelectorAll("[data-ui-language]")) {
      control.setAttribute("aria-pressed", String(control === button));
    }
    for (const [node, attribute, text, lead, trail] of interfaceText) {
      if (attribute) node.setAttribute(attribute, t(text));
      else node.textContent = lead + t(text) + trail;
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
    if (lastDocResult) renderDocumentOutput(lastDocResult);
    if (lastResearchResult) renderResearchOutput(lastResearchResult);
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
