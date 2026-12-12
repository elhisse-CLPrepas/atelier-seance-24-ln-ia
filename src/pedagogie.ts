export const rubriques = [
  ['accueil','Accueil'], ['presentation','Présentation'], ['methode','Méthode'], ['demonstration','Démonstration'],
  ['carnet','Carnet d’essai'], ['prompts','Prompts'], ['flashcards','Flashcards'], ['quiz','Quiz'],
  ['validation','Validation'], ['portfolio','Portfolio'], ['ressources','Ressources'],
] as const;

export const parcours = [
  ['00–10 min','Choisir le changement-test','Relier les traces S21–S23 et délimiter une action.', '1–3'],
  ['10–25 min','Rédiger le workflow V1','Préciser les entrées, les sorties et les contrôles.', '4–6'],
  ['25–55 min','Appliquer le workflow','Observer, modifier un chemin, retester et relire le commit.', '7–12'],
  ['55–75 min','Rédiger le README','Donner à un autre lecteur une procédure vérifiable.', '13–14'],
  ['75–90 min','Contrôler et préparer les preuves','Relire le résultat et commencer la preuve globale.', '15–17'],
  ['90–105 min','Approfondir et consolider','Vérifier la reprise, les preuves et le statut de publication.', '18–20'],
  ['105–120 min','Oral et relais Module 07','Présenter en trois minutes et choisir les pièces à transmettre.', '21–22'],
] as const;

export const etapes = [
  ['cadrer','Cadrer','Besoin, copie et fichiers autorisés','Résultat attendu explicite','Valider le périmètre avec le pilote'],
  ['lire','Lire','Sources, état Git et traces S21–S23','État initial et limites','Confirmer la racine et l’index initial'],
  ['planifier','Planifier','Besoin et état initial','Actions, test et retour possible','Faire relire le plan'],
  ['produire','Produire','Plan accepté et fichier autorisé','Modification limitée','Comparer le changement au périmètre'],
  ['tester','Tester','Attendu et protocole','Observation réelle et statut','Corriger, retester et consigner les écarts'],
  ['versionner','Versionner','Test et diff relus','Commit local autorisé','Lire tout l’index, le commit et le statut'],
  ['documenter','Documenter','Fichiers, lancement et résultats contrôlés','README utile et limites','Faire suivre le README par un binôme si possible'],
  ['prouver','Prouver','Traces et pièces S21–S24','Preuve 24 et preuve globale','Demander la décision du pilote'],
] as const;

export const jalons = [
  ['21','Organiser','Arborescence et nommage'],
  ['22','Piloter l’atelier','Action, test et journal de décisions'],
  ['23','Versionner','Historique et comparaison du diff'],
  ['24','Documenter et transmettre','Workflow testé et README vérifié'],
] as const;

export const trame = [
  [0,30,'Projet','Nom, objectif et livrable principal.'],
  [30,70,'Organisation','État initial, arborescence et nommage.'],
  [70,110,'Historique','Un commit utile et le statut du partage.'],
  [110,150,'Méthode','Changement-test, erreur et correction.'],
  [150,180,'Preuve et suite','Pièce à montrer et prochaine action pour le Module 07.'],
] as const;

export const prompts = [
  ['24-A','Construire le workflow V1',`À partir de [PROJET] et [TRACES S21–S23], propose un workflow adapté.
Pour chaque étape, indique entrée, action humaine, assistance IA possible, sortie, contrôle et preuve. Précise le fichier autorisé et la décision humaine. Commence par un plan en lecture seule.`],
  ['24-B','Tester le workflow',`Applique la méthode au [CHANGEMENT]. Fichiers autorisés [CHEMINS]. Fichiers protégés [CHEMINS]. Attendu [TEST].
Présente le plan. Après autorisation, modifie dans ce périmètre. Exécute le contrôle prévu, note la sortie et relis tout l’index si une sélection est autorisée. Attends l’accord avant un commit. Consigne les difficultés et les corrections.`],
  ['24-C','Rédiger le README du projet',`Rédige 06-workflows/README-projet.md après lecture de [RACINE].
Donne objectif, public, structure réelle, lancement, prérequis, contrôles exécutés, état Git, sécurité, limites et suite. Marque À CONFIRMER les points inconnus et laisse les données sensibles hors de la preuve.`],
  ['24-D','Auditer les deux documents',`Relis le workflow et le README en lecture seule. Vérifie que chemins, commandes, résultats et limites correspondent aux traces. Classe les écarts en bloquants, importants ou mineurs. Propose la correction minimale et le test à refaire. Indique le statut à soumettre au pilote.`],
  ['24-E','Assembler la preuve globale',`Prépare 07-portfolio/preuves-module-06.md.
Pour S21, S22, S23 et S24, associe objectif, livrable, action personnelle et résultat à une référence consultable. Ajoute la difficulté, la correction et la prochaine action. Utilise À COMPLÉTER pour une preuve manquante. Laisse au pilote la décision pédagogique.`],
] as const;

export const flashcards = [
  ['Changement-test','Modification courte dont l’effet attendu se contrôle.'],
  ['Périmètre','Dossier, chemins et actions que le pilote autorise.'],
  ['Entrée de workflow','Information ou artefact disponible avant une étape.'],
  ['Sortie de workflow','Résultat ou document vérifiable à la fin de l’étape.'],
  ['Attendu','Critère défini avant d’exécuter le test.'],
  ['Observé','Résultat réellement constaté pendant l’exécution.'],
  ['Non testé','Contrôle à réaliser ou dont le résultat n’a pas été constaté.'],
  ['Chemin relatif','Emplacement calculé depuis la page ou le dossier de départ.'],
  ['Index Git','Contenu sélectionné pour le prochain commit.'],
  ['Diff indexé','Comparaison entre l’index et le dernier commit par défaut.'],
  ['README','Document d’entrée qui décrit comment comprendre, ouvrir et vérifier le projet.'],
  ['Preuve 24','Trace reliant le workflow réellement suivi, la modification, le test et la décision.'],
  ['Preuve globale','Matrice qui relie les acquis et pièces de S21 à S24.'],
  ['GitHub Pages','Publication séparée d’un site statique depuis une source configurée.'],
  ['Validation pédagogique','Décision du pilote après examen des pièces et des contrôles.'],
  ['Portfolio','Sélection de preuves expliquées que le candidat peut présenter.'],
] as const;

type Question = readonly [string, readonly string[], number, string];
export const quiz: readonly Question[] = [
  ['Quel changement convient à la S24 ?', ['Tout refaire','Corriger un lien avec un test prévu','Déplacer le projet entier'],1,'Un changement court rend le périmètre et la preuve contrôlables.'],
  ['Quel rôle joue le test initial ?', ['Reproduire et documenter le défaut','Valider l’oral','Publier automatiquement'],0,'Comparer avant et après permet d’expliquer la correction.'],
  ['Quel est le chemin correct dans la démonstration ?', ['guide.css','index/README.md','guides/demarrage.html'],2,'La page cible se trouve dans le sous-dossier guides.'],
  ['Quel document explique comment ouvrir et contrôler le projet ?', ['README-projet.md','Un export JSON brut','Une capture du dossier'],0,'Le README indique la structure, le lancement et les contrôles réalisés.'],
  ['Que montre git diff --cached ?', ['Les données du site public','Le diff des changements indexés','L’ensemble des fichiers du disque'],1,'Relire tout l’index permet de repérer des modifications préparées avant l’atelier.'],
  ['Que saisir pour un test croisé encore à faire ?', ['RÉUSSI','VALIDÉ','NON TESTÉ'],2,'La preuve doit rester fidèle à l’exécution.'],
  ['À quoi sert la preuve globale ?', ['Relier les pièces S21, S22, S23 et S24','Remplacer l’historique Git','Choisir un mot de passe'],0,'Elle relie une action, un résultat et une référence pour chaque séance.'],
  ['Que prouve un commit local ?', ['La publication de Pages','L’enregistrement d’une sélection identifiée','La validation du pilote'],1,'Le commit est observable dans l’historique du dépôt local.'],
  ['Qui attribue le statut VALIDÉ ?', ['Le quiz','Le navigateur','Le pilote après examen des pièces'],2,'La grille guide une décision humaine.'],
  ['Qu’illustrer dans l’oral de trois minutes ?', ['Une action, un résultat vérifiable et la suite','Le nombre de fichiers seulement','Un scénario sans preuve'],0,'Une pièce concrète aide à expliquer votre progression.'],
];

export const controles = [
  ['perimetre','Périmètre, fichier autorisé et résultat attendu identifiés.'],
  ['workflow','Workflow testé et étapes réellement suivies décrites.'],
  ['tests','Attendu, observation, statut et éventuelle correction renseignés.'],
  ['readme','README fidèle à la structure, au lancement et aux limites.'],
  ['commit','Index relu et identifiant du commit indiqué si réalisé.'],
  ['securite','Données protégées et statut distant documentés.'],
  ['preuves','Références S21–S24 reliées à des observations.'],
  ['oral','Oral préparé avec une preuve à montrer et une prochaine action.'],
] as const;

export const liens = {
  demonstration:'https://github.com/elhisse-CLPrepas/demonstration-seance-23-ln-ia',
  module:'https://elhisse-clprepas.github.io/atelier-interactif-module-06-ln-ia/',
  sourceModule:'https://github.com/elhisse-CLPrepas/atelier-interactif-module-06-ln-ia/blob/main/app/content.ts',
};

export const ressources = [
  ['Préparer et animer',[
    ['Diaporama modifiable','S24-Presentation-LN-IA.pptx','PowerPoint · 22 vues avec notes'],
    ['Diaporama à projeter','S24-Presentation-LN-IA.pdf','PDF · 22 pages'],
    ['Conducteur formateur','S24-Conducteur-formateur.md','Markdown · 90 + 30 min'],
    ['Kit candidat','S24-Kit-candidat.zip','Modèles à compléter · quatre chemins'],
    ['Fiche et trame orale','S24-Fiche-et-oral.md','Changement-test, preuves et oral de trois minutes'],
  ]],
  ['Guides de référence',[
    ['Git, GitHub, VS Code et GitHub Pages','guides/guide-git-github-pages-module06-reference.pdf','PDF fourni · 37 pages'],
    ['VS Code et Codex dans l’atelier LN-IA','guides/guide-vscode-codex-atelier-ln-ia-v1-a-valider.md','Rôles, périmètre et contrôles'],
    ['Workflows pratiques du Module 06','guides/guide-workflows-seance-23.md','Guide S23 · continuité et scénario S24'],
    ['Cycle adapté à S24','Cycle-S24.mmd','Mermaid · décisions avant et après le test'],
  ]],
  ['Rejouer et relire',[
    ['Journal observé','journal-workflow-S24.md','Erreur initiale, correction, diff et commit'],
    ['Journal structuré','journal-workflow-S24.json','Codes de retour, résultats et commandes'],
    ['Preuve 24 commentée','S24-Exemple-preuve-fictive.md','Exemple basé sur le journal'],
    ['README de la copie fictive','S24-Exemple-README.md','Procédure de reprise du mini-site'],
    ['Scénario PR et Pages','S24-Scenario-PR-et-Pages.md','Approfondissement soumis à décision'],
    ['Prompts 24-A à 24-E','S24-Prompts.md','À utiliser dans VS Code avec Codex'],
    ['Quiz corrigé','S24-Quiz-corrige.md','Dix questions et explications'],
  ]],
] as const;
