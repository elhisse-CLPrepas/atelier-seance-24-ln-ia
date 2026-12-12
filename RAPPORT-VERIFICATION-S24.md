# Vérification du pack S24 · LN-IA

Édition V1 préparée le 12 décembre 2026 pour la séance du lundi 14 décembre 2026.

| Contrôle | Résultat observé |
| --- | --- |
| Construction | Installation depuis le fichier verrouillé, compilation Vite 8 et TypeScript strict, puis contrôle statique avec `npm run check`. Rejeu réalisé avec Node.js 24.24.0 et Git 2.56.1. |
| Mini-site | Parcours des 11 rubriques dans Chromium, développement Vite et version compilée sous un sous-chemin. Vérification de la navigation et de la largeur sur un affichage mobile simulé de 390 px. |
| Ouverture locale | Version portable ouverte avec une URL de fichier. Téléchargement du carnet JSON et des travaux même quand le navigateur bloque le stockage local. |
| Présentation | 22 vues dans le mini-site, le PowerPoint et le PDF. Notes vérifiées dans le PowerPoint et le mini-site. Navigation au clavier, mode projection et rendu PDF contrôlés. |
| Démonstration | Lancement sur une copie fictive issue de S23. Le contrôle signale un lien absent. Après modification d’`index.html`, les quatre chemins locaux passent le même test. Le commit enregistré dans le journal contient uniquement ce fichier et l’état de travail est propre. |
| Carnet et activités | Saisie, rechargement, sauvegarde et restauration JSON vérifiés. Un fichier incompatible est refusé. Quiz, grille qualitative et commandes du chronomètre testés. |
| Export candidat | ZIP ouvert et quatre pièces réextraites aux chemins `06-workflows/` et `07-portfolio/` attendus. Kit de départ, export Markdown et sauvegarde JSON vérifiés. |
| Ressources | Ouverture des ressources locales vérifiée. Le guide Git, GitHub et Pages correspond au PDF d’origine de 37 pages. Le logo correspond à la référence Drive. L’affiche du Module 06 figure dans le mini-site et le diaporama. |

Le journal inclut le diff indexé et les sorties des commandes. Les identifiants de commit varient à chaque rejeu. Le cas de démonstration laisse le scénario de PR et de publication Pages au statut NON RÉALISÉ.

La recette concerne Chromium et le rendu du PowerPoint avec LibreOffice. Le contrôle du site de référence s’appuie sur son dépôt GitHub. Le pilote qualifie les preuves de chaque candidat avec la grille S24.

## Intégration des affiches locales — 12 décembre 2026

Cinq PNG V2 copiés depuis AFFICHES/LN-IA-DESIGN-V2 sans modification. Accueil : module et S24 ; Ressources : cinq affiches, téléchargement et ouverture en grand. Mise en page responsive conservant les images entières. Deux liens de démonstration corrigés.

Contrôles : npm run build et npm run check réussis. Vérification des copies par SHA-256. La vérification visuelle dans un navigateur reste à effectuer. Archive ZIP initiale conservée sans modification.

## Audit et exécution du prompt de reprise — 12 décembre 2026

Racine confirmée : `D:/ATELIERS-Challenge-100-AUTOMNE/ATELIERS-MODULE-06/atelier-seance-24-ln-ia`.
Lecture de README.md, AGENTS.md, PROMPT-REPRISE-VSCODE-CODEX.md, SOURCES-ET-PERIMETRE.md et du présent rapport, puis inspection du script de rejeu, des contrôles, du carnet et de ses interactions.

### Analyse du prompt et périmètre appliqué

Le prompt est cohérent avec les consignes locales : date du 14 décembre 2026, progression S21–S24, onze rubriques, quatre pièces dans `06-workflows/` et `07-portfolio/`, dépôt fictif isolé et décision du pilote. Il constitue un cadre de reprise ; il ne définit pas de changement fonctionnel particulier. La demande a donc été exécutée comme une recette locale sans modification du code applicatif, des supports, du prompt ni des archives. Seuls ce rapport et la sortie de compilation sont actualisés ; le rejeu produit ses preuves dans un nouveau dossier temporaire.

Points à préciser lors d'une future demande de modification : nommer les fichiers autorisés, le résultat attendu et les critères d'acceptation. La consigne de vérification doit aussi distinguer contrôle automatisé et essai interactif ; le succès de `check` ne prouve pas à lui seul tous les parcours navigateur. Les références S23 et Module 06 sont conservées telles que documentées ; elles n'ont pas été vérifiées à distance pendant cette recette.

### Exécution et résultats observés

| Contrôle | Observation de cette exécution |
| --- | --- |
| Environnement | Node.js 24.12.0 ; Git 2.52.0.windows.1. Les versions indiquées dans le rapport V1 ci-dessus sont des observations antérieures. |
| Rejeu | `node demo/executer-workflow.mjs` : code 0. Dossier `C:/Users/Utilisateur/AppData/Local/Temp/ln-ia-s24-0EIcZS/`, avec journaux Markdown et JSON et dépôt `copie-pedagogique/`. |
| État initial | Un lien absent : `index.html → guide-demarrage.html` ; test initial en échec attendu. |
| Correction | Dans la copie fictive uniquement, remplacement par `guides/demarrage.html`. |
| Résultat | Quatre chemins contrôlés ; zéro lien en échec. Index limité à `index.html`, commit `55581bc`, branche `docs/guide-demarrage`, arbre de travail propre, aucun remote. |
| Compilation | `npm.cmd run build` : code 0, types stricts, Vite et génération portable réussis. Premier essai bloqué par EPERM dans `node_modules/.vite-temp`, puis réussite hors bac à sable après autorisation. `npm.cmd` évite le blocage de `npm.ps1` par la politique PowerShell sans changer cette politique. |
| Contrôle après compilation | `npm.cmd run check` : code 0. Onze rubriques, 22 vues avec notes et sources, ressources synchronisées, journal embarqué, aller-retour JSON, refus de JSON invalides, quatre chemins des pièces et génération ZIP contrôlés. |
| Rendu visible | Ouverture de `dist/ouvrir-sans-installation.html` en URL fichier dans Chrome. Accueil et Ressources observés, navigation par fragment vers Ressources réussie ; date, progression et onze liens de rubriques présents. Logo, couleurs et premières affiches visibles. |

### Limites et décision du pilote

Cette recette ne renouvelle pas la validation exhaustive décrite dans le rapport V1 : import par sélecteur de fichier, téléchargements individuels et réextraction ZIP, parcours interactif des onze rubriques, projection, mobile à 390 px et service sous un sous-chemin restent à rejouer pour une réception complète. La capture n'a pas couvert l'intégralité des cinq affiches ; leur approbation éditoriale reste au pilote. Les supports PPTX/PDF n'ont pas été modifiés ni rendus à nouveau. Les journaux embarqués historiques restent inchangés, le scénario de démonstration n'ayant pas été modifié.

Décision technique : compilation, contrôles automatisés et rejeu local réussis ; recette interactive partielle. Décision pédagogique et validation des affiches : à prendre par le pilote. Publication, push, PR et fusion : NON RÉALISÉS ; leur périmètre doit être soumis séparément avant toute exécution distante.

