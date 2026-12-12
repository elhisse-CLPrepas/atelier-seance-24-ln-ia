# Atelier S24 · LN-IA

## Produire, contrôler et prouver

Challenge 100 Jours · Automne 2026 · Module 06  
Lundi 14 décembre 2026 · 90 minutes de socle et 30 minutes facultatives  
Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA

## Ouvrir et animer

Décompressez l’archive entière puis ouvrez [COMMENCER-ICI.html](COMMENCER-ICI.html). Le mini-site hors ligne, les 22 vues, le guide Git PDF et le kit candidat sont accessibles directement. Dans Présentation, utilisez les flèches, Début, Fin et Mode projection. Le Portfolio propose la trame et le chronomètre de l’oral.

## Reprendre dans VS Code et Codex

Ouvrez le dossier atelier-seance-24-ln-ia contenant package.json. Utilisez Node.js 22.12 ou plus récent et npm. Git 2.28 ou plus récent est requis pour le rejeu.

~~~bash
npm ci
npm run dev
~~~

Vite affiche l’adresse de développement. Pour compiler, contrôler et prévisualiser le résultat localement, utilisez ces commandes.

~~~bash
npm run build
npm run check
npm run preview
~~~

L’atelier utilise Vite 8 et TypeScript strict. La sortie dist/ contient index.html pour un serveur statique et ouvrir-sans-installation.html pour une ouverture par double-clic. Gardez les fichiers et ressources du dossier ensemble. Les chemins relatifs permettent une recette sous un sous-chemin. Lisez le [prompt maître de reprise](PROMPT-REPRISE-VSCODE-CODEX.md).

## Rejouer le cas S24

~~~bash
node demo/executer-workflow.mjs
~~~

Le script crée une nouvelle copie fictive locale. Il reproduit le lien absent, corrige index.html, relance le test, relit tout l’index et vérifie le commit local. Il indique le dossier contenant le dépôt d’essai et les deux journaux. Chaque exécution possède son identifiant. L’essai fonctionne avec Node.js et Git avant l’installation des dépendances Vite.

Le README du cas de départ est celui de la copie pédagogique S23. Le script S24 reconstitue son propre cas d’essai avec des fichiers inclus. L’exemple corrigé est disponible dans dist/exemple-s24/.

## Dossiers

| Emplacement | Contenu |
| --- | --- |
| src/diapositives.json | Texte et notes des 22 vues |
| src/pedagogie.ts et src/pages.ts | Parcours, ressources et onze rubriques |
| src/carnet.ts et src/main.ts | Schéma, sauvegarde, imports et exports |
| src/oral.ts | Trame et chronomètre de trois minutes |
| demo/ | Copie de départ, contrôle de liens et script de rejeu |
| public/ressources/ | Guides, diaporama, conducteur, preuves et kit |
| reference/ | Les huit fichiers du pack documentaire d’origine |

Gardez les vues HTML, le PowerPoint et le PDF synchronisés. Après un changement du cas, rejouez l’exemple et mettez à jour son journal avant de refaire le build. Consultez [l’index des livrables](INDEX-LIVRABLES.md), [les sources](SOURCES-ET-PERIMETRE.md) et [le rapport de vérification](RAPPORT-VERIFICATION-S24.md).


## Affiches du Module 06

Les cinq affiches LN-IA Design V2 sont incluses dans public/assets/affiches/ et dist/assets/affiches/. Accueil : module et S24. Ressources : parcours S21-S24, ouverture en grand et téléchargement PNG. Source : ../AFFICHES/LN-IA-DESIGN-V2/. Statut source : V2 à valider par le pilote.

## Suivi Git du dossier S24

Ce dossier possède son dépôt Git autonome. L’adresse cible est `https://github.com/elhisse-CLPrepas/atelier-seance-24-ln-ia.git`. La configuration locale de cette adresse ne constitue pas une publication ; tout push, PR ou déploiement reste soumis à un périmètre distant séparé.

Les sources, le verrou npm, les ressources pédagogiques et les références sont versionnés. Les dépendances `node_modules/` et la sortie générée `dist/` sont exclues. Après clonage, lancez `npm ci`, `npm run build` puis `npm run check` avant d’ouvrir `COMMENCER-ICI.html` ou `dist/ouvrir-sans-installation.html`. Sous PowerShell, utilisez `npm.cmd` si la politique d’exécution bloque `npm.ps1`.

## Publication GitHub Pages

Adresse du site : https://elhisse-clprepas.github.io/atelier-seance-24-ln-ia/

Le workflow `.github/workflows/deploy-pages.yml` installe les dépendances verrouillées avec Node.js 24, exécute `npm run build` et `npm run check`, puis publie uniquement `dist/` avec GitHub Pages. Il se déclenche à chaque push sur `main` ou manuellement dans GitHub Actions. Les chemins relatifs Vite permettent la publication sous le chemin du dépôt. Le déploiement initial a été autorisé par le pilote ; les contributions et modifications distantes ultérieures restent soumises à leur propre périmètre.
