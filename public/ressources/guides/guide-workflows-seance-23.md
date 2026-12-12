# 1. Page de titre

## Guide des workflows pratiques

## Comprendre le cycle fondamental avec Git et GitHub

**Challenge 100 Jours — LAB-NUMÉRIQUE-IA**  
**Module :** 06  
**Séance :** 23 — Comprendre et approfondir  
**Finalité :** préparer l’atelier pratique de la séance 24  
**Version :** V1  
**Statut :** À VALIDER  
**Pilotage pédagogique :** Prof. Abderrahman EL HISSE  
**Date de production :** 15 août 2026

> Produire ne suffit pas. Le workflow permet de comprendre qui agit, sur quoi, à quel moment, avec quel contrôle et avec quelle preuve.

---

## Table des matières

1. Page de titre
2. Avant-propos
3. Comment utiliser ce guide
4. Position de la séance 23 dans le Module 06
5. Ce que les séances 21 et 22 ont construit
6. Pourquoi un workflow devient nécessaire
7. Modèle mental : du local au distant
8. Git : rôle, espaces et objets
9. GitHub : rôle, collaboration et droits
10. Le cycle fondamental du développement moderne
11. Étape 1 — Idée claire
12. Étape 2 — Cadrage et issue
13. Étape 3 — Branche
14. Étape 4 — Produire et tester
15. Étape 5 — Commit
16. Étape 6 — Push et Pull Request
17. Étape 7 — Review et merge
18. Étape 8 — Release et documentation
19. Git, GitHub et GitHub Pages : ne plus les confondre
20. Rôles de VS Code, Codex, Git, GitHub et de l’humain
21. Sécurité, permissions et contrôle
22. Cas fil rouge du Module 06
23. Activités de compréhension
24. Préparer la séance 24
25. Mémento d’une page
26. Glossaire
27. Autoévaluation
28. Questions de compréhension
29. Corrigé formateur
30. Sources et statut documentaire

---

# 2. Avant-propos

## Objectif

Comprendre pourquoi un projet numérique a besoin d’un workflow dès que plusieurs actions, versions, décisions ou personnes doivent rester cohérentes.

## Explication

Un workflow est une méthode organisée. Il relie un besoin à une production, une production à des contrôles, puis des contrôles à une décision et à une preuve. Il ne se réduit ni à Git, ni à GitHub, ni à une liste de commandes.

La séance 23 est consacrée à la compréhension. Les commandes peuvent être lues, commentées et interprétées. Leur exécution complète n’est pas l’objectif. La pratique guidée de bout en bout appartient à la séance 24.

## Cas fil rouge

Le guide suit un seul cas : la copie pédagogique fonctionnelle de la PWA du Module 05. Le besoin étudié est volontairement court : clarifier une section du `README.md` sans modifier le code de l’application.

## Schéma simple

```text
BESOIN → ACTION CADRÉE → PRODUCTION → CONTRÔLE → HISTORIQUE → DÉCISION → PREUVE
```

## Confusion fréquente

« Connaître Git » ne signifie pas savoir réciter des commandes. La compétence consiste à comprendre l’état du projet, la portée d’une action et la preuve produite.

## Contrôle humain

Le pilote décide du périmètre pédagogique, des droits, des actions distantes et du statut final.

## Question de compréhension

Que manque-t-il à une production correcte si personne ne peut expliquer comment elle a été obtenue ?

## Transition

Commençons par apprendre à utiliser ce guide sans transformer la séance en manipulation distante.

---

# 3. Comment utiliser ce guide

## Objectif

Avancer par compréhension, reformulation et préparation.

## Méthode en trois passages

### Passage 1 — Voir l’ensemble

Lire les chapitres 4 à 10. Repérer la continuité des séances, les espaces Git et le cycle en huit étapes.

### Passage 2 — Comprendre chaque étape

Étudier les chapitres 11 à 18. Pour chaque étape, identifier :

- l’entrée ;
- l’action ;
- la sortie ;
- le contrôle ;
- la preuve ;
- la décision humaine.

### Passage 3 — Préparer sans exécuter

Réaliser les activités du chapitre 23, choisir un scénario court et remplir la fiche de préparation de la séance 24.

## Repères de statut

```text
DÉJÀ RÉALISÉE
Action appuyée par une preuve existante.

À COMPRENDRE
Notion étudiée pendant la séance 23.

À PRÉPARER
Décision ou information nécessaire à la séance 24.

RÉSERVÉE À LA SÉANCE 24
Action pratique, notamment distante, soumise à autorisation.
```

## Confusion fréquente

Cocher une étape du guide ne prouve pas qu’elle a été exécutée. Une preuve doit décrire un résultat réellement observé.

## Contrôle humain

Le formateur peut demander au candidat d’expliquer le cycle en trois minutes avant d’accepter son scénario de séance 24.

## Question de compréhension

Quelle différence faites-vous entre lire une commande, la préparer et l’exécuter ?

## Transition

Le rôle précis de la séance 23 apparaît lorsqu’on la replace entre l’organisation et la pratique.

---

# 4. Position de la séance 23 dans le Module 06

## Objectif

Comprendre la progression des quatre séances.

## Continuité en texte simple

```text
S21 ORGANISER
    ↓
S22 AGIR EN LOCAL
    ↓
S23 COMPRENDRE LE WORKFLOW
    ↓
S24 APPLIQUER ET PROUVER
```

## Continuité en Mermaid

```mermaid
flowchart LR
    S21["S21 — Organiser"] --> S22["S22 — Agir en local"]
    S22 --> S23["S23 — Comprendre le workflow"]
    S23 --> S24["S24 — Appliquer et prouver"]
```

| Séance | Question directrice | Résultat essentiel | Limite |
|---|---|---|---|
| 21 — Organiser avant de produire | Où sommes-nous et que voulons-nous produire ? | Arborescence, nommage, périmètre et rôles | Pas de déplacement massif sans validation |
| 22 — Agir localement avec méthode | Comment modifier sans perdre le contrôle ? | Action limitée, test, diff, commit local et preuve | Aucun remote ni push obligatoire |
| 23 — Comprendre Git et GitHub | Comment une production locale devient-elle versionnée, contrôlée et partageable ? | Modèle mental, cycle, rôles, risques et scénario S24 | Pas d’exécution distante |
| 24 — Appliquer et prouver | Pouvons-nous exécuter et prouver chaque étape ? | Workflow court réellement appliqué | Toute action distante exige une autorisation |

## Confusion fréquente

La séance 23 ne remplace pas la séance 22. Elle prend appui sur l’action locale déjà comprise pour expliquer la collaboration et le partage.

## Contrôle humain

Le formateur vérifie que le candidat ne présente pas une action prévue comme une action réalisée.

## Question de compréhension

Pourquoi est-il utile de comprendre le workflow complet avant d’exécuter un `push` ?

## Transition

Pour construire ce modèle, il faut identifier les acquis des séances précédentes.

---

# 5. Ce que les séances 21 et 22 ont construit

## Objectif

Relier organisation, action locale et futur workflow collaboratif.

## Séance 21 — La structure

La séance 21 a appris à :

- identifier la racine du projet ;
- distinguer source, travail, livrable, preuve et archive ;
- inventorier sans modifier ;
- donner une fonction à chaque dossier ;
- appliquer une convention de nommage ;
- repérer les données sensibles ;
- préparer une copie de travail.

Sans cette organisation, Git risque d’enregistrer un périmètre mal compris.

## Séance 22 — L’action locale contrôlée

La séance 22 a établi le cycle :

```text
LIRE → CADRER → PLANIFIER → MODIFIER → TESTER → RELIRE → RAPPORTER
```

Elle a ajouté, après contrôle :

```text
OBSERVER L’ÉTAT → SÉLECTIONNER LE FICHIER → RELIRE LE DIFF INDEXÉ → COMMITER LOCALEMENT
```

Le commit local est autorisé dans le socle validé de la séance 22. Il reste limité à un changement testé et relu. Aucun dépôt distant n’est requis.

## Cas fil rouge

Le candidat connaît la copie pédagogique de la PWA. Il a identifié `README.md` comme fichier autorisé et les fichiers de code, de données, d’images, de manifeste et de service worker comme fichiers protégés.

## Confusion fréquente

Un commit local n’envoie rien sur Internet. Il ne crée ni dépôt GitHub, ni Pull Request, ni site public.

## Contrôle humain

Les preuves 21 et 22 doivent distinguer les propositions, les actions réelles, les tests et les éléments non testés.

## Question de compréhension

Quel acquis de la séance 21 protège le candidat contre un `git init` lancé au mauvais niveau ?

## Transition

Lorsque le projet grandit, ces acquis doivent être reliés par une méthode commune : le workflow.

---

# 6. Pourquoi un workflow devient nécessaire

## Objectif

Expliquer les problèmes résolus par une méthode partagée.

## Sans workflow

Une personne peut modifier trop de fichiers, oublier le besoin initial, mélanger plusieurs intentions, déclarer un test sans résultat, partager des données privées ou publier une version non validée.

## Avec workflow

Chaque étape répond à une question :

| Dimension | Question |
|---|---|
| Besoin | Pourquoi agir ? |
| Périmètre | Sur quoi agir ? |
| Rôle | Qui agit et qui décide ? |
| Action | Que change-t-on ? |
| Contrôle | Comment vérifier ? |
| État | Où se trouve le changement ? |
| Preuve | Qu’est-ce qui démontre le résultat ? |
| Décision | Qui autorise la suite ? |

## Exemple

« Améliorer le projet » est trop vague. « Clarifier la section Lancement du `README.md`, sans modifier le code, puis vérifier les liens et relire le diff » est une action cadrée.

## Confusion fréquente

Un workflow n’est pas une procédure rigide identique pour tous les projets. Une correction documentaire peut être plus courte qu’une nouvelle fonctionnalité.

## Contrôle humain

L’humain adapte le niveau de contrôle au risque. Plus le changement est public, sensible ou difficile à annuler, plus le contrôle doit être explicite.

## Question de compréhension

Quel élément du workflow empêche de perdre de vue le besoin initial ?

## Transition

Le modèle mental suivant situe les objets locaux, distants et décisionnels.

---

# 7. Modèle mental : du local au distant

## Objectif

Voir comment une idée devient un changement partageable sans confondre les espaces.

## Cycle complet en texte simple

```text
PROJET ET BESOIN
        ↓
IDÉE CLAIRE + OBJECTIF + PÉRIMÈTRE
        ↓
ISSUE OU TÂCHE CADRÉE
        ↓
BRANCHE DE TRAVAIL
        ↓
PRODUCTION + TESTS
        ↓
SÉLECTION DES CHANGEMENTS
        ↓
COMMIT LOCAL
        ↓ autorisation et contrôle
PUSH VERS LE DÉPÔT DISTANT
        ↓
PULL REQUEST
        ↓
REVIEW + CORRECTIONS
        ↓ décision humaine
MERGE
        ↓
VERSION + DOCUMENTATION + RELEASE ÉVENTUELLE
        ↓
PUBLICATION ÉVENTUELLE SELON AUTORISATION
        ↓
RETOUR D’EXPÉRIENCE + PROCHAINE ISSUE
```

## Cycle en Mermaid

```mermaid
flowchart TD
    A[Projet et besoin] --> B[Idée claire, objectif, périmètre]
    B --> C[Issue ou tâche cadrée]
    C --> D[Branche de travail]
    D --> E[Production et tests]
    E --> F[Sélection des changements]
    F --> G[Commit local]
    G --> H{Action distante autorisée ?}
    H -- Non --> P[Conserver et prouver l'état local]
    H -- Oui --> I[Push]
    I --> J[Pull Request]
    J --> K[Review et corrections]
    K --> L{Merge validé ?}
    L -- Non --> K
    L -- Oui --> M[Merge]
    M --> N[Version, documentation, release éventuelle]
    N --> O[Publication éventuelle autorisée]
    O --> Q[Retour d'expérience et prochaine issue]
```

## Cycle adaptable

Une petite correction n’exige pas toujours une release. Une tâche locale n’exige pas toujours une issue GitHub. La documentation peut commencer avant la fin. La publication ne découle jamais automatiquement d’un push.

## Confusion fréquente

Le cycle est souvent dessiné comme une ligne. En réalité, la review peut renvoyer vers la production et les tests.

## Contrôle humain

Les losanges du schéma représentent des décisions : autoriser l’action distante, accepter le changement, publier ou attendre.

## Question de compréhension

À quel moment le changement quitte-t-il réellement l’ordinateur local ?

## Transition

Pour répondre précisément, examinons les espaces internes de Git.

---

# 8. Git : rôle, espaces et objets

## Objectif

Distinguer le dossier de travail, l’index et l’historique local.

## Les espaces Git en texte simple

```text
DOSSIER DE TRAVAIL → INDEX → HISTORIQUE LOCAL → DÉPÔT DISTANT
 fichiers actuels     sélection   commits          copie partagée
```

## Les espaces Git en Mermaid

```mermaid
flowchart LR
    W[Dossier de travail] -->|git add CHEMIN| I[Index]
    I -->|git commit| L[Historique local]
    L -->|git push autorisé| R[Dépôt distant]
```

| Espace ou objet | Ce qu’il contient | Question utile |
|---|---|---|
| Dossier de travail | État actuel des fichiers | Qu’est-ce qui existe ou a changé ? |
| Index, ou staging area | Sélection préparée pour le prochain commit | Qu’allons-nous enregistrer ? |
| Commit | Instantané cohérent identifié dans l’historique | Quelle étape avons-nous enregistrée ? |
| Branche locale | Nom mobile désignant une ligne de travail | Sur quelle ligne travaillons-nous ? |
| Dépôt local | Objets et historique Git présents sur l’ordinateur | Que peut-on consulter hors ligne ? |
| Remote | Adresse enregistrée d’un dépôt distant | Vers quel dépôt pourrait-on échanger ? |

## À comprendre avant la pratique

```bash
git status
git diff
git add CHEMIN
git diff --cached
git commit -m "Décrire une action cohérente"
git log --oneline
git branch
```

| Commande | Lit ou modifie | Lieu | Contrôle préalable | Confusion fréquente | Étape |
|---|---|---|---|---|---|
| `git status` | Lit principalement l’état et peut rafraîchir l’index technique | Local | Racine correcte | Croire qu’il modifie le projet métier | Observer |
| `git diff` | Lit les différences non indexées par défaut | Local | Chemins attendus | Croire qu’il montre toujours le futur commit | Produire/tester |
| `git add CHEMIN` | Modifie la sélection dans l’index | Local | Diff et chemin relus | Croire qu’il publie | Sélection |
| `git diff --cached` | Lit le contenu préparé pour le commit | Local | Index préparé | Le confondre avec `git diff` | Contrôle |
| `git commit -m` | Crée un commit local à partir de l’index | Local | Tests, sécurité et diff indexé | Le confondre avec une sauvegarde totale | Commit |
| `git log --oneline` | Lit l’historique | Local | Dépôt confirmé | Croire que tous les fichiers du disque sont historisés | Preuve |
| `git branch` | Lit ou gère les noms de branches selon les options | Local | État compris | Confondre branche et copie de dossier | Branche |

## Ce que Git ne garantit pas

Git ne garantit ni la qualité métier, ni la réussite des tests, ni l’absence de secret, ni l’autorisation de publier.

## Confusion fréquente

L’index n’est pas une copie visible dans un dossier ordinaire. C’est la sélection Git du prochain commit.

## Contrôle humain

Avant un commit, l’humain vérifie la racine, les fichiers sélectionnés, le contenu, les tests et le message.

## Question de compréhension

Quelle commande permet de lire précisément ce qui est préparé pour le prochain commit ?

## Transition

Git fonctionne localement. GitHub ajoute un espace distant et des mécanismes de collaboration.

---

# 9. GitHub : rôle, collaboration et droits

## Objectif

Comprendre ce que GitHub ajoute sans le confondre avec Git.

## Explication

GitHub héberge des dépôts Git et organise le travail autour d’eux. Il ajoute notamment :

- la visibilité et les permissions ;
- les issues ;
- les branches distantes ;
- les Pull Requests ;
- les discussions de review ;
- les règles de protection ;
- les releases ;
- GitHub Pages pour certains sites statiques.

## Git et GitHub comparés

| Dimension | Git | GitHub |
|---|---|---|
| Nature | Système de gestion de versions | Plateforme d’hébergement et de collaboration |
| Lieu | Principalement local | Service distant |
| Connexion Internet | Non requise pour le travail local | Requise pour les échanges avec la plateforme |
| Objets principaux | Index, commits, branches, tags | Dépôts, issues, PR, reviews, permissions, releases |
| Risque principal | Mauvais périmètre ou historique confus | Mauvais dépôt, visibilité ou données exposées |
| Preuve | État, diff, identifiant de commit | URL contrôlée, PR, review, état du dépôt |

## Commandes de liaison à comprendre

```bash
git remote -v
git push
git pull
git clone
```

| Commande | Effet conceptuel | Lieu d’action | Contrôle préalable | Risque de confusion |
|---|---|---|---|---|
| `git remote -v` | Affiche les adresses distantes connues | Configuration locale | Masquer une URL sensible si nécessaire | Croire qu’un remote prouve un push |
| `git push` | Transmet des commits vers un distant | Local vers distant | Autorisation, dépôt, branche, historique, secrets | Le confondre avec une publication de site |
| `git pull` | Récupère puis intègre selon la configuration | Distant vers local | État local et stratégie compris | Le traiter comme une simple lecture |
| `git clone` | Crée une copie locale à partir d’un dépôt | Distant vers local | Destination et droits vérifiés | Le confondre avec un téléchargement sans historique |

Ces commandes ne sont pas à exécuter pendant la séance 23.

## Confusion fréquente

Un dépôt privé limite la visibilité, mais ne rend pas acceptable le stockage d’un mot de passe ou d’un token.

## Contrôle humain

L’humain décide qui peut lire, écrire, approuver, fusionner ou publier.

## Question de compréhension

Quelle valeur GitHub ajoute-t-il à un historique Git déjà présent localement ?

## Transition

Les objets locaux et distants s’articulent dans un cycle en huit étapes.

---

# 10. Le cycle fondamental du développement moderne

## Objectif

Mémoriser les huit étapes et leur logique.

## Cycle en texte simple

```text
IDÉE
  → ISSUE
  → BRANCHE
  → PRODUIRE / TESTER
  → COMMIT
  → PUSH / PULL REQUEST
  → REVIEW / MERGE
  → RELEASE / DOCUMENTATION
  → AMÉLIORER, VERSIONNER, RECOMMENCER
```

## Cycle en Mermaid

```mermaid
flowchart LR
    A[1. Idée claire] --> B[2. Cadrage et issue]
    B --> C[3. Branche]
    C --> D[4. Produire et tester]
    D --> E[5. Commit]
    E --> F[6. Push et Pull Request]
    F --> G[7. Review et merge]
    G --> H[8. Release et documentation]
    H --> A
```

## Lecture corrigée de l’affiche

L’affiche donne une structure juste et mémorisable. Quelques précisions sont indispensables :

- une issue est utile mais non obligatoire pour toute petite action locale ;
- une branche peut rester locale avant d’être publiée ;
- `push` et Pull Request sont deux opérations distinctes ;
- review et merge ne sont pas automatiques ;
- une release n’est pas nécessaire pour chaque commit ;
- documentation et preuve se construisent pendant tout le cycle ;
- publier un site est une décision séparée.

## Question de compréhension

Pourquoi l’étape 8 renvoie-t-elle vers une nouvelle idée ou amélioration ?

## Transition

Examinons maintenant chaque étape avec la même grille de contrôle.

---

# 11. Étape 1 — Idée claire

## Définition

Une idée claire relie un besoin, un public, un résultat et un critère de réussite.

## Pourquoi cette étape existe

Elle empêche de commencer par l’outil ou la commande avant de savoir ce qui doit changer.

## Grille de l’étape

| Élément | Contenu |
|---|---|
| Entrée nécessaire | Projet observé, besoin exprimé |
| Action attendue | Reformuler le besoin et le résultat |
| Outil principal | Fiche de cadrage, README, échange humain |
| Rôle de Git | Aucun enregistrement requis à ce stade |
| Rôle de GitHub | Aucun, sauf consultation d’un contexte existant |
| Assistance IA | Poser des questions, distinguer faits et hypothèses |
| Décision humaine | Confirmer le besoin et le public |
| Sortie observable | Phrase d’objectif claire |
| Contrôle | Résultat vérifiable et périmètre réaliste |
| Preuve | Cadrage daté ou note validée |
| Erreur fréquente | « Améliorer tout le projet » |
| Préparation S24 | Choisir une modification courte |

## Exemple fil rouge

```text
Besoin : un nouveau candidat ne comprend pas comment lancer la PWA localement.
Résultat : clarifier la section Lancement du README.
Critère : une personne peut suivre les étapes sans modifier le code.
```

## Contrôle humain

Le pilote confirme que le besoin est pédagogique et que le fichier visé peut être modifié.

## Question de compréhension

Quel critère permettrait de vérifier que la clarification du README est réussie ?

## Transition

L’idée doit maintenant devenir une tâche cadrée.

---

# 12. Étape 2 — Cadrage et issue

## Définition

Une issue est un élément de suivi qui décrit un besoin, une anomalie ou un résultat attendu. Le cadrage existe même si aucune issue GitHub n’est créée.

## Pourquoi cette étape existe

Elle rend la demande visible, limitée et vérifiable.

## Grille de l’étape

| Élément | Contenu |
|---|---|
| Entrée nécessaire | Idée claire validée |
| Action attendue | Définir contexte, périmètre, exclusions et critères |
| Outil principal | Fiche locale ou issue GitHub |
| Rôle de Git | Peut versionner une fiche locale |
| Rôle de GitHub | Héberger et suivre une issue si le dépôt existe |
| Assistance IA | Proposer une structure d’issue |
| Décision humaine | Valider le périmètre et les critères |
| Sortie observable | Tâche compréhensible |
| Contrôle | Aucun fichier protégé dans le périmètre |
| Preuve | Issue ou fiche de tâche |
| Erreur fréquente | Issue vague sans critère d’acceptation |
| Préparation S24 | Rédiger l’issue réelle ou simulée |

## Exemple fil rouge

```text
Titre : Clarifier le lancement local dans le README
Fichier autorisé : README.md
Fichiers protégés : application, données, images, manifeste, service worker
Test : relire les commandes et vérifier les liens documentaires
Hors périmètre : modifier le code ou publier le site
```

## Contrôle humain

Une issue ne donne pas automatiquement l’autorisation de modifier ou de publier.

## Question de compréhension

Pourquoi une issue peut-elle être utile même lorsque le changement semble petit ?

## Transition

Une branche peut ensuite isoler la ligne de travail correspondant à cette tâche.

---

# 13. Étape 3 — Branche

## Définition

Une branche est un nom qui désigne une ligne d’évolution dans l’historique Git. Elle ne constitue pas une copie ordinaire du dossier.

## Pourquoi cette étape existe

Elle permet de travailler sur un objectif sans intégrer immédiatement le changement à la branche de référence.

## Grille de l’étape

| Élément | Contenu |
|---|---|
| Entrée nécessaire | Tâche cadrée et dépôt local compris |
| Action attendue | Choisir une branche courte et explicite |
| Outil principal | Git |
| Rôle de Git | Créer et suivre la branche locale |
| Rôle de GitHub | Recevoir éventuellement une branche publiée |
| Assistance IA | Proposer un nom cohérent |
| Décision humaine | Confirmer le point de départ et la convention |
| Sortie observable | Branche active identifiable |
| Contrôle | État local propre ou compris |
| Preuve | Nom de branche et état observé |
| Erreur fréquente | Croire que la branche est déjà sur GitHub |
| Préparation S24 | Prévoir `docs/clarifier-readme-lancement` |

## Branche et copie de dossier

| Critère | Branche Git | Copie de dossier |
|---|---|---|
| Traçabilité | Reliée à l’historique | Dépend du nom et de la discipline humaine |
| Comparaison | Diff et commits disponibles | Comparaison manuelle souvent difficile |
| Intégration | Merge possible | Copie manuelle des fichiers |
| Risque | Mauvaise branche ou conflits | Doublons, divergence, noms ambigus |
| Usage | Ligne de travail versionnée | Sauvegarde ou environnement isolé selon besoin |

## Contrôle humain

Le formateur confirme que le candidat comprend la branche avant toute création pendant la séance 24.

## Question de compréhension

Une branche créée localement est-elle automatiquement visible sur GitHub ?

## Transition

La branche accueille ensuite une production limitée et testée.

---

# 14. Étape 4 — Produire et tester

## Définition

Produire consiste à modifier le contenu autorisé. Tester consiste à comparer le résultat attendu au résultat observé.

## Pourquoi cette étape existe

Un changement non testé n’est qu’une hypothèse.

## Grille de l’étape

| Élément | Contenu |
|---|---|
| Entrée nécessaire | Périmètre, branche et test prévu |
| Action attendue | Modifier peu, tester, relire |
| Outil principal | VS Code, navigateur, terminal |
| Rôle de Git | Montrer les différences |
| Rôle de GitHub | Aucun pendant la production locale |
| Assistance IA | Lire, proposer, modifier dans les limites, expliquer le diff |
| Décision humaine | Autoriser la modification et interpréter le test |
| Sortie observable | Fichier modifié et résultat du test |
| Contrôle | Fichiers changés, contenu, sécurité, attendu/observé |
| Preuve | Diff, résultat de test et rapport |
| Erreur fréquente | Déclarer « testé » sans observation |
| Préparation S24 | Définir un test réaliste du README |

## Exemple fil rouge

Seul `README.md` change. La PWA est ouverte avant et après par serveur HTTP local. Les commandes documentées et les liens sont vérifiés. Le code reste intact.

## Confusion fréquente

L’absence d’erreur visible ne prouve pas que tous les critères sont satisfaits.

## Contrôle humain

Le résultat est noté `RÉUSSI`, `ÉCHEC` ou `NON TESTÉ`, avec une observation.

## Question de compréhension

Pourquoi le test doit-il être défini avant la modification ?

## Transition

Après production et test, il faut sélectionner une étape cohérente dans l’historique.

---

# 15. Étape 5 — Commit

## Définition

Un commit est un enregistrement local identifié, construit à partir de la sélection présente dans l’index.

## Pourquoi cette étape existe

Il donne un point de repère à l’histoire du projet et explique une intention cohérente.

## Grille de l’étape

| Élément | Contenu |
|---|---|
| Entrée nécessaire | Changement testé et index relu |
| Action attendue | Enregistrer un seul sujet cohérent |
| Outil principal | Git |
| Rôle de Git | Créer l’objet commit et déplacer la branche |
| Rôle de GitHub | Aucun tant qu’il n’y a pas de push |
| Assistance IA | Résumer le diff et proposer un message |
| Décision humaine | Autoriser le commit et choisir le message |
| Sortie observable | Identifiant, message et historique |
| Contrôle | Diff indexé, identité Git, fichiers inclus |
| Preuve | Identifiant court et `git log` |
| Erreur fréquente | Message « mise à jour » ou plusieurs sujets |
| Préparation S24 | Prévoir `docs: clarifier le lancement local` |

## Commit et push

| Critère | Commit | Push |
|---|---|---|
| Nature | Enregistrement | Transfert de commits |
| Lieu principal | Dépôt local | Local vers distant |
| Connexion | Non nécessaire | Nécessaire |
| Visibilité GitHub | Aucune nouvelle visibilité | Commits visibles selon les droits |
| Autorisation distante | Non | Oui |

## Confusion fréquente

Un commit ne sauvegarde pas automatiquement les fichiers non suivis ou non sélectionnés.

## Contrôle humain

Le message décrit l’action et le résultat, sans annoncer un test ou une validation non réalisés.

## Question de compréhension

Pourquoi faut-il relire `git diff --cached` avant le commit ?

## Transition

Le commit reste local jusqu’à une action de transfert autorisée.

---

# 16. Étape 6 — Push et Pull Request

## Définition

Le `push` transmet des commits vers un dépôt distant. Une Pull Request propose ensuite l’intégration d’une branche et ouvre un espace de discussion et de contrôle.

## Pourquoi cette étape existe

Elle rend la proposition accessible aux personnes autorisées sans l’intégrer automatiquement.

## Grille de l’étape

| Élément | Contenu |
|---|---|
| Entrée nécessaire | Commits contrôlés, remote vérifié, autorisation |
| Action attendue | Publier la branche puis présenter le changement |
| Outil principal | Git pour le push, GitHub pour la PR |
| Rôle de Git | Transférer les objets et références |
| Rôle de GitHub | Afficher la comparaison et organiser la discussion |
| Assistance IA | Préparer le résumé, les tests et les risques |
| Décision humaine | Autoriser le push et l’ouverture de la PR |
| Sortie observable | Branche distante et PR ouverte |
| Contrôle | Dépôt, visibilité, commits, données, branche cible |
| Preuve | État distant et référence de PR |
| Erreur fréquente | Croire qu’une PR ouverte est déjà fusionnée |
| Préparation S24 | Rédiger une PR simulée ou prévue |

## Push et publication

| Situation | Dépôt mis à jour ? | Site publié ? |
|---|---:|---:|
| Commit local | Non | Non |
| Push vers GitHub | Oui | Pas nécessairement |
| GitHub Pages configuré et déployé | Oui | Oui, après traitement et contrôle |

## Réservé à la séance 24

Aucune procédure de connexion ou de publication n’est exécutée dans cette séance. Le candidat doit seulement expliquer les prérequis, risques, résultats et preuves.

## Contrôle humain

L’autorisation doit nommer le dépôt, la branche, la visibilité et l’action permise.

## Question de compréhension

Pourquoi le push et la Pull Request sont-ils deux opérations différentes ?

## Transition

La proposition distante doit ensuite être examinée avant intégration.

---

# 17. Étape 7 — Review et merge

## Définition

La review examine le changement. Le merge intègre une branche dans une autre après décision.

## Pourquoi cette étape existe

Elle sépare la production de l’acceptation et permet de demander des corrections.

## Grille de l’étape

| Élément | Contenu |
|---|---|
| Entrée nécessaire | PR claire, diff, tests et critères |
| Action attendue | Relire, commenter, corriger, décider |
| Outil principal | GitHub et outils de test |
| Rôle de Git | Comparer et intégrer les historiques |
| Rôle de GitHub | Organiser commentaires, décisions et merge |
| Assistance IA | Résumer, repérer incohérences et risques |
| Décision humaine | Approuver, demander des changements, fusionner |
| Sortie observable | Review et état de la PR |
| Contrôle | Besoin, diff, tests, sécurité, documentation |
| Preuve | Commentaire, approbation ou demande de modification |
| Erreur fréquente | Approuver sans lire le diff |
| Préparation S24 | Préparer une checklist de review |

## Pull Request et merge

| Action | Signification |
|---|---|
| Ouvrir une PR | Proposer et rendre le changement examinable |
| Commenter | Fournir une observation sans décision finale |
| Approuver | Donner un avis favorable selon les droits |
| Demander des modifications | Bloquer ou reporter l’intégration selon les règles |
| Merger | Intégrer effectivement la branche dans la cible |

## Confusion fréquente

Une review technique ne garantit pas que le contenu métier est juste ou juridiquement publiable.

## Contrôle humain

Le pilote ou le rôle autorisé décide du merge selon les règles du projet.

## Question de compréhension

Que peut-il encore se passer entre l’ouverture d’une PR et son merge ?

## Transition

Après intégration, le projet peut être documenté, versionné et éventuellement diffusé.

---

# 18. Étape 8 — Release et documentation

## Définition

Une release identifie une version destinée à être présentée ou diffusée. La documentation explique le projet, ses usages, ses contrôles et ses limites.

## Pourquoi cette étape existe

Elle transforme un état technique en version compréhensible par un public.

## Grille de l’étape

| Élément | Contenu |
|---|---|
| Entrée nécessaire | Ensemble cohérent intégré et validé |
| Action attendue | Documenter, décider si une version doit être nommée |
| Outil principal | README, notes de version, GitHub Releases éventuel |
| Rôle de Git | Fournir le commit ou tag de référence |
| Rôle de GitHub | Présenter éventuellement la release et ses actifs |
| Assistance IA | Rédiger à partir des faits et changements réels |
| Décision humaine | Déclarer la version diffusable et autoriser la publication |
| Sortie observable | Documentation à jour, release éventuelle |
| Contrôle | Fidélité, tests, limites, droits, données |
| Preuve | Version, notes et décision |
| Erreur fréquente | Créer une release pour chaque petit commit |
| Préparation S24 | Décider si la release est justifiée ou `NON EXÉCUTÉE` |

## Documentation et release

La documentation accompagne tout le cycle. Une release est un événement ponctuel. Un projet peut avoir une documentation utile sans release formelle.

## Boucle d’amélioration

```text
MESURER → APPRENDRE → AMÉLIORER → VERSIONNER → RECOMMENCER
```

## Contrôle humain

Le statut `VALIDÉ` ne découle ni d’un commit, ni d’un merge, ni d’une release. Il est attribué par le pilote humain.

## Question de compréhension

Dans quel cas une correction du README ne justifierait-elle pas une nouvelle release ?

## Transition

Avant de parler de publication, séparons clairement Git, GitHub et GitHub Pages.

---

# 19. Git, GitHub et GitHub Pages : ne plus les confondre

## Objectif

Distinguer versionnement, hébergement du dépôt et publication d’un site.

| Élément | Fonction | Contenu visible | Déclenchement | Ne garantit pas |
|---|---|---|---|---|
| Git | Versionner localement | Historique sur l’ordinateur | Commandes locales | Sauvegarde externe ou validation |
| GitHub | Héberger et collaborer | Dépôt selon sa visibilité | Push et actions sur la plateforme | Publication d’un site |
| GitHub Pages | Servir un site statique | Pages web publiques selon configuration | Configuration et déploiement | Qualité, sécurité ou validation métier |

## Local et distant

| Espace | Emplacement | Droits | Synchronisation | Preuve |
|---|---|---|---|---|
| Dossier local | Poste du candidat | Système local | Modifications directes | Chemin et fichiers |
| Dépôt Git local | Dossier `.git` associé | Accès local | Commits locaux | Log et statut |
| Remote | Adresse stockée localement | Aucun contenu en soi | Indique une destination | `git remote -v` |
| Dépôt GitHub | Plateforme distante | Visibilité et permissions | Push, fetch, pull | Page du dépôt |

## Exemple

Le dépôt `guide-git-pratique` peut contenir le code source. Son URL GitHub Pages présente le site produit à partir d’une configuration de publication. Mettre à jour le dépôt ne signifie pas, à lui seul, que le site est correctement déployé ou validé.

## Confusion fréquente

« Mon fichier apparaît sur GitHub » et « mon site est accessible par une URL Pages » sont deux constats différents.

## Contrôle humain

Avant publication : vérifier les chemins relatifs, le contenu public, les secrets, les droits, le rendu et l’URL finale.

## Question de compréhension

Quelles vérifications supplémentaires faut-il faire après un push si l’objectif final est un site GitHub Pages ?

## Transition

Ces outils n’ont de sens que si leurs rôles et limites sont clairement attribués.

---

# 20. Rôles de VS Code, Codex, Git, GitHub et de l’humain

## Objectif

Attribuer à chaque élément sa fonction et son contrôle.

| Élément | Lieu | Rôle principal | Action typique | Ce qu’il ne garantit pas | Contrôle humain |
|---|---|---|---|---|---|
| Dossier de travail | Local | Contenir l’état actuel | Lire ou modifier un fichier | Historique ou sauvegarde | Confirmer la racine |
| VS Code | Local | Explorer et éditer | Ouvrir, rechercher, comparer | Qualité métier | Relire les fichiers |
| Codex | Local/agent selon environnement | Assister lecture, plan, production et contrôle | Analyser, proposer, modifier dans les permissions | Validation finale | Cadrer et vérifier |
| Git | Local | Versionner | Diff, index, commit, branche | Collaboration distante | Contrôler périmètre et historique |
| Index | Local | Préparer le prochain commit | Sélectionner des chemins | Qualité du contenu | Relire le diff indexé |
| Commit | Local | Enregistrer une étape | Créer un point d’historique | Publication | Valider cohérence et message |
| Branche | Local ou distante | Isoler une ligne de travail | Porter un objectif | Absence de conflit | Choisir départ et cible |
| Dépôt local | Local | Conserver l’historique | Consulter le log | Copie externe | Vérifier la racine |
| Remote | Configuration locale | Nommer une destination distante | Associer une URL | Transfert réel | Vérifier l’adresse |
| GitHub | Distant | Héberger et collaborer | Dépôt, droits, discussions | Validation métier | Gérer visibilité et accès |
| Issue | Distant ou simulée localement | Cadrer et suivre un besoin | Décrire des critères | Autorisation automatique | Valider le besoin |
| Pull Request | Distant ou simulée | Proposer une intégration | Présenter diff et tests | Merge automatique | Examiner et décider |
| Review | Distant ou documentée | Évaluer la proposition | Commenter, approuver, demander | Qualité absolue | Assumer la décision |
| Merge | Git/GitHub | Intégrer des historiques | Fusionner une branche | Publication ou release | Autoriser l’intégration |
| Release | Distant ou documentaire | Nommer une version diffusable | Publier des notes | Qualité ou conformité | Autoriser la diffusion |
| GitHub Pages | Distant/public | Publier un site statique | Déployer une source configurée | Validation du contenu | Contrôler le site public |
| README | Projet | Transmettre le projet | Documenter usage et limites | Exactitude sans relecture | Vérifier les faits |
| Preuve pédagogique | Projet/portfolio | Démontrer l’apprentissage | Relier action et résultat | Validation automatique | Évaluer la maîtrise |
| Pilote humain | Gouvernance | Décider et valider | Autoriser, arbitrer, signer | Infaillibilité sans preuve | S’appuyer sur les contrôles |

## Gouvernance LN-IA en texte simple

```text
IA PROPOSE → CANDIDAT COMPREND → GIT TRACE → GITHUB PARTAGE
→ HUMAIN CONTRÔLE → PREUVE VALIDE L’APPRENTISSAGE
```

## Gouvernance LN-IA en Mermaid

```mermaid
flowchart LR
    A[IA propose] --> B[Candidat comprend]
    B --> C[Git trace]
    C --> D[GitHub partage si autorisé]
    D --> E[Humain contrôle et décide]
    E --> F[Preuve démontre l'apprentissage]
```

## Rôle de l’IA

| L’IA peut assister | L’IA doit demander un accord | L’IA ne peut pas valider |
|---|---|---|
| Lire une arborescence | Modifier un fichier substantiel | Le besoin métier final |
| Résumer un état | Créer un commit si l’accord est requis | La conformité juridique |
| Proposer un plan | Exécuter une action distante | La publication publique |
| Expliquer une commande | Ouvrir une PR réelle | Le statut `VALIDÉ` |
| Préparer une issue | Fusionner une branche | La réussite humaine |
| Proposer un nom de branche | Créer une release | La maîtrise du candidat |
| Analyser un diff | Publier un site | L’autorisation du pilote |
| Proposer un message de commit | Modifier les droits | La qualité métier absolue |
| Préparer une PR | Exposer une nouvelle donnée |  |
| Repérer un risque |  |  |
| Rédiger une documentation fondée sur les faits |  |  |

## Question de compréhension

Pourquoi une analyse correcte de Codex ne suffit-elle pas pour attribuer le statut `VALIDÉ` ?

## Transition

La gouvernance commence par la protection des données, des droits et des identités.

---

# 21. Sécurité, permissions et contrôle

## Objectif

Appliquer un contrôle avant toute trace partagée.

## Chaîne de sécurité

```text
REPÉRER → EXCLURE → RELIRE → AUTORISER → AGIR → CONTRÔLER → PROUVER
```

## Éléments à protéger

- mots de passe ;
- tokens et jetons d’accès ;
- clés API ;
- clés privées ;
- fichiers `.env` réels ;
- données personnelles ;
- listes nominatives ;
- captures affichant une adresse ou un identifiant privé ;
- fichiers internes non destinés au dépôt ;
- identité Git non autorisée.

## Avant chaque seuil

| Seuil | Contrôles |
|---|---|
| Avant Git | Racine, copie de travail, données et fichiers privés |
| Avant `git add` | `.gitignore`, chemins précis, secrets, caches, sauvegardes |
| Avant commit | Diff indexé, test, identité Git, message |
| Avant push | Autorisation, remote, visibilité, historique complet concerné |
| Avant PR | Branche cible, résumé, tests, risques, données |
| Avant merge | Review, critères, corrections et décision |
| Avant publication | Contenu public, droits, rendu, URL, mentions et validation |

## Dépôt privé

Un dépôt privé reste accessible à des personnes et intégrations autorisées. Sa visibilité peut changer. Des copies locales peuvent exister. Il ne faut donc jamais y enregistrer un secret.

## Commandes exclues

```text
git reset --hard
git clean -fd
git push --force
suppression de branche distante
suppression de dépôt
réécriture de l’historique
```

## Confusion fréquente

Ajouter un secret à `.gitignore` après l’avoir commité ne le retire pas de l’historique.

## Contrôle humain

En cas de doute : arrêter, ne pas pousser, ne pas effacer l’historique et demander un diagnostic.

## Question de compréhension

Pourquoi faut-il contrôler l’historique avant un premier push, et pas seulement l’état actuel du dossier ?

## Transition

Appliquons maintenant toutes ces notions au même cas fil rouge.

---

# 22. Cas fil rouge du Module 06

## Objectif

Suivre un même changement à travers les quatre séances sans prétendre exécuter ce qui ne l’est pas.

## Projet unique

```text
COPIE-PEDAGOGIQUE-SEANCE-21-MODULE-05-BROUILLON
```

Cette copie contient la PWA fonctionnelle issue du Module 05 et les livrables des séances 21 et 22.

## Besoin

Clarifier une section du `README.md` afin qu’un candidat comprenne le lancement local et les limites de la PWA.

## Progression

| Séance | Travail | Statut dans le fil rouge |
|---|---|---|
| 21 | Racine, arborescence, nommage, risques | DÉJÀ RÉALISÉ selon preuve 21 |
| 22 | Modification locale limitée, test, diff, commit local | DÉJÀ RÉALISÉ ou à confirmer par preuve 22 |
| 23 | Positionner le changement dans le cycle Git/GitHub | À COMPRENDRE |
| 24 | Appliquer le workflow validé avec branche et preuves | À PRÉPARER |
| 24 — distant | Push, PR, review, merge, release ou publication | RÉSERVÉ À S24 ET À L’AUTORISATION |

## Chemin théorique des objets

```text
besoin
→ issue ou fiche de tâche
→ branche
→ modification README
→ test
→ sélection
→ commit
→ push autorisé
→ Pull Request
→ review
→ merge validé
→ documentation
→ release éventuelle
→ publication éventuelle autorisée
```

## Matrice entrée-action-sortie-contrôle-preuve

| Étape | Entrée | Action | Sortie | Contrôle | Preuve |
|---|---|---|---|---|---|
| Idée | Difficulté de lancement | Reformuler | Besoin clair | Public et critère | Note de cadrage |
| Issue | Besoin clair | Délimiter | Tâche | Fichiers protégés | Issue/fichier simulé |
| Branche | Tâche validée | Isoler | Ligne de travail | Point de départ | Nom de branche |
| Produire | README autorisé | Clarifier | Texte modifié | Test et diff | Résultats observés |
| Commit | Index relu | Enregistrer | Commit local | Fichiers et message | Identifiant |
| Push/PR | Commit contrôlé | Partager/proposer | Branche distante et PR | Autorisation | État distant |
| Review/merge | PR complète | Examiner/intégrer | Décision et historique | Critères | Review/merge |
| Release/doc | État intégré | Documenter/versionner | Version compréhensible | Validation | Notes et statut |

## Confusion fréquente

La présence d’une étape dans ce tableau ne prouve pas son exécution. La preuve 23 doit marquer les actions distantes `NON EXÉCUTÉES`.

## Question de compréhension

Quelles étapes du cas fil rouge peuvent être préparées pendant la séance 23 sans modifier le dépôt ?

## Transition

Les activités suivantes vérifient cette compréhension sans action distante.

---

# 23. Activités de compréhension

## Activité 1 — Reconstituer le cycle

Découper ou recopier les huit étapes dans le désordre. Les remettre en ordre. Pour chaque transition, écrire une phrase commençant par « Nous pouvons passer à l’étape suivante lorsque… ».

**Trace attendue :** cycle ordonné et huit justifications.

## Activité 2 — Qui fait quoi ?

Classer les actions suivantes : lire un fichier, proposer un plan, sélectionner un changement, héberger une PR, autoriser un push, attribuer `VALIDÉ`, conserver une preuve.

| PROJET | VS CODE / CODEX | GIT | GITHUB | HUMAIN |
|---|---|---|---|---|
|  |  |  |  |  |

**Trace attendue :** tableau complété avec les actions qui nécessitent plusieurs acteurs.

## Activité 3 — Lire une situation

> Le candidat a modifié `README.md`, exécuté le test prévu, relu le diff et créé un commit. Aucun remote n’est configuré et aucune connexion n’a été utilisée.

Répondre :

1. Qu’est-ce qui existe réellement ?
2. Où se trouve le commit ?
3. Qu’est-ce qui n’existe pas encore ?
4. Le projet est-il publié ?
5. Quelle preuve peut être produite ?

## Activité 4 — Détecter les confusions

Corriger ces phrases :

1. « J’ai commité donc mon projet est sur GitHub. »
2. « J’ai poussé donc mon site est publié. »
3. « La Pull Request est ouverte donc elle est fusionnée. »
4. « Le dépôt est privé donc je peux y placer un mot de passe. »
5. « Codex a testé donc le résultat est validé. »

## Activité 5 — Préparer le workflow de la séance 24

```text
Besoin :
Résultat attendu :
Fichier autorisé :
Fichiers protégés :
Branche prévue :
Test prévu :
Message de commit envisagé :
Action GitHub envisagée :
Autorisation nécessaire :
Preuve attendue :
```

## Contrôle humain

Les activités produisent une trace écrite, mais aucun `push`, aucune PR réelle et aucune publication.

## Question de synthèse

Pouvez-vous expliquer le cycle en trois minutes sans lire le guide ?

## Transition

La dernière activité devient la fiche d’entrée de la séance pratique.

---

# 24. Préparer la séance 24

## Objectif

Arriver à l’atelier avec un scénario sûr, court et vérifiable.

## Conditions d’entrée

```text
[ ] copie de travail disponible
[ ] racine confirmée
[ ] projet sans secret
[ ] modification courte choisie
[ ] fichier autorisé nommé
[ ] fichiers protégés listés
[ ] test réaliste défini
[ ] workflow préparé
[ ] autorisation explicite prévue pour toute action distante
[ ] méthode de preuve préparée
```

## Fiche d’entrée

```text
Nom du candidat :
Projet : copie pédagogique PWA Module 05
Racine :

Besoin :
Résultat attendu :
Critère de réussite :

Fichier autorisé :
Fichiers protégés :
Données à exclure :

Issue réelle ou simulée :
Branche prévue :
Test prévu :
Message de commit envisagé :

Remote existant : oui / non / à vérifier
Action distante envisagée :
Autorisation accordée : oui / non / à demander

Preuves prévues :
Point d’arrêt :
```

## Cycle pratique annoncé

```text
CADRER
→ OUVRIR UNE ISSUE OU LA SIMULER
→ CRÉER UNE BRANCHE
→ MODIFIER
→ TESTER
→ CONTRÔLER
→ COMMITER
→ POUSSER SI AUTORISÉ
→ OUVRIR UNE PR RÉELLE OU SIMULÉE
→ RELIRE
→ FUSIONNER SI VALIDÉ
→ DOCUMENTER
→ PROUVER
```

## Annexe — RÉSERVÉ À LA SÉANCE 24

Les actions suivantes ne sont réalisées qu’avec le formateur et une autorisation explicite :

- vérifier ou ajouter un remote ;
- pousser une branche ;
- ouvrir une Pull Request réelle ;
- effectuer une review sur GitHub ;
- fusionner ;
- créer une release ;
- activer ou mettre à jour une publication.

Si la connexion ou les droits manquent, les objets GitHub peuvent être simulés dans des fichiers Markdown. Le candidat doit alors écrire `SIMULÉ` ou `NON EXÉCUTÉ`.

## Question de compréhension

Quelle est la première action à arrêter si le dépôt distant ou sa visibilité ne sont pas certains ?

---

# 25. Mémento d’une page

## Le workflow en huit étapes

```text
1. IDÉE CLAIRE
   Besoin + public + résultat + critère.

2. CADRAGE ET ISSUE
   Contexte + périmètre + exclusions + preuves.

3. BRANCHE
   Une ligne de travail pour un objectif cohérent.

4. PRODUIRE ET TESTER
   Modifier peu, observer le résultat, relire le diff.

5. COMMIT
   Sélectionner puis enregistrer une étape locale claire.

6. PUSH ET PULL REQUEST
   Transmettre si autorisé, puis proposer l’intégration.

7. REVIEW ET MERGE
   Examiner, corriger et intégrer après décision.

8. RELEASE ET DOCUMENTATION
   Expliquer la version et diffuser seulement si autorisé.
```

## Les distinctions à retenir

```text
Git ≠ GitHub
commit ≠ push
push ≠ publication
Pull Request ≠ merge
GitHub ≠ GitHub Pages
PRÊT POUR VALIDATION ≠ VALIDÉ
```

## Les six questions avant d’agir

1. Suis-je dans la bonne racine ?
2. Quel besoin précis dois-je traiter ?
3. Quels fichiers sont autorisés et protégés ?
4. Quel test donnera un résultat observable ?
5. Quelle action exige une autorisation ?
6. Quelle preuve conserverai-je ?

## Règle LN-IA

```text
L’IA propose.
Le candidat comprend et agit.
Git trace.
GitHub organise la collaboration.
L’humain contrôle et décide.
La preuve démontre l’apprentissage.
```

---

# 26. Glossaire

| Terme | Définition simple |
|---|---|
| Arbre ou dossier de travail | Fichiers actuels visibles dans le projet |
| Branche | Nom désignant une ligne de travail Git |
| Branche distante | Référence d’une branche connue sur un dépôt distant |
| Clone | Copie locale créée à partir d’un dépôt distant avec son historique |
| Codex | Assistant pouvant lire, proposer, modifier et contrôler dans les permissions accordées |
| Commit | Enregistrement local identifié construit depuis l’index |
| Critère d’acceptation | Condition vérifiable permettant d’évaluer le résultat |
| Diff | Comparaison montrant les changements |
| Dépôt, repository | Projet suivi par Git avec son historique |
| Git | Système de gestion de versions distribué |
| GitHub | Plateforme d’hébergement Git et de collaboration |
| GitHub Pages | Service de publication de sites statiques depuis une source GitHub configurée |
| Historique local | Ensemble des commits présents sur l’ordinateur |
| Index, staging area | Sélection préparée pour le prochain commit |
| Issue | Élément de suivi décrivant un besoin, une tâche ou un problème |
| Merge, fusion | Intégration d’une ligne d’historique dans une autre |
| Preuve | Trace reliant une action réelle à un résultat contrôlé |
| Pull | Récupération suivie d’une intégration selon la configuration |
| Pull Request, PR | Proposition d’intégration accompagnée d’une comparaison et d’une discussion |
| Push | Transfert de commits locaux vers un dépôt distant |
| Release | Version nommée et présentée comme diffusable selon une décision |
| Remote | Nom local associé à l’adresse d’un dépôt distant |
| Review, revue | Examen d’un changement avant décision |
| Tag | Nom stable attaché à un point de l’historique Git |
| Test | Comparaison entre un résultat attendu et un résultat observé |
| Workflow | Méthode reliant étapes, rôles, contrôles, décisions et preuves |

---

# 27. Autoévaluation

Pour chaque affirmation, choisir : `NON`, `AVEC AIDE`, `OUI`.

| Je peux… | Non | Avec aide | Oui | Preuve ou remarque |
|---|:---:|:---:|:---:|---|
| définir un workflow |  |  |  |  |
| expliquer pourquoi il réduit les erreurs |  |  |  |  |
| distinguer Git de GitHub |  |  |  |  |
| distinguer travail, index et historique |  |  |  |  |
| expliquer une issue |  |  |  |  |
| expliquer une branche |  |  |  |  |
| distinguer commit et push |  |  |  |  |
| distinguer PR et merge |  |  |  |  |
| distinguer GitHub et GitHub Pages |  |  |  |  |
| repérer trois risques de sécurité |  |  |  |  |
| identifier les décisions humaines |  |  |  |  |
| préparer le scénario de la séance 24 |  |  |  |  |
| expliquer le cycle en trois minutes |  |  |  |  |
| séparer prévu, exécuté, contrôlé et validé |  |  |  |  |

## Interprétation

```text
Majorité NON : À REPRENDRE
Majorité AVEC AIDE : À AMÉLIORER
Majorité OUI avec explication et trace : PRÊT POUR VALIDATION HUMAINE
```

Seul le pilote peut attribuer `VALIDÉ`.

## Modèle de preuve 23

```text
Nom du candidat :
Projet choisi : copie pédagogique PWA Module 05
Cycle reconstitué :
Différence Git/GitHub expliquée :
Différence commit/push expliquée :
Rôle d’une branche :
Rôle d’une Pull Request :
Trois contrôles de sécurité :
Décisions humaines repérées :
Scénario préparé pour la séance 24 :
Actions réellement exécutées :
Actions non exécutées :
Point encore incompris :

Statut :
[ ] À REPRENDRE
[ ] À AMÉLIORER
[ ] PRÊT POUR VALIDATION HUMAINE
```

---

# 28. Questions de compréhension

1. Qu’est-ce qu’un workflow et pourquoi ne se réduit-il pas à une liste de commandes ?
2. Quelle différence fondamentale existe entre Git et GitHub ?
3. Quels sont les trois espaces locaux principaux avant le dépôt distant ?
4. Quelle différence existe entre un commit et un push ?
5. Pourquoi une branche n’est-elle pas simplement une copie de dossier ?
6. Quelle différence existe entre une Pull Request et un merge ?
7. Pourquoi un push ne signifie-t-il pas nécessairement que le site est publié ?
8. Quelles décisions restent obligatoirement humaines dans le workflow LN-IA ?
9. Pourquoi un dépôt privé ne doit-il pas contenir de secret ?
10. Que doit préparer le candidat pour la séance 24 sans l’exécuter pendant la séance 23 ?

---

# 29. Corrigé formateur

1. Un workflow organise les étapes, rôles, entrées, sorties, contrôles, décisions et preuves. Les commandes ne sont que certains moyens d’action.
2. Git versionne principalement le projet localement. GitHub héberge des dépôts distants et organise la collaboration.
3. Le dossier de travail, l’index et l’historique ou dépôt local.
4. Le commit enregistre localement une sélection cohérente. Le push transmet des commits vers un dépôt distant.
5. Une branche est reliée à l’historique et facilite comparaison et intégration. Une copie ordinaire diverge sans traçabilité Git automatique.
6. Une PR propose, montre et discute un changement. Le merge l’intègre effectivement dans la branche cible.
7. GitHub Pages ou un autre mécanisme de déploiement doit être configuré et contrôlé séparément.
8. Le besoin, le périmètre, les droits, l’autorisation distante, l’acceptation, le merge, la publication et le statut final.
9. La visibilité peut changer, les accès peuvent s’élargir et les copies persistent. Un secret versionné peut rester dans l’historique.
10. Une copie sûre, une racine, un besoin court, les fichiers autorisés et protégés, une branche, un test, un message de commit, les autorisations et les preuves.

---

# 30. Sources et statut documentaire

## Sources LN-IA réellement utilisées

- pack documentaire de la séance 21 ;
- pack documentaire validé de la séance 22 ;
- Guide Git pratique LN-IA et son dépôt local validé ;
- pack documentaire existant de la séance 23, utilisé comme matériau à réorienter ;
- pack documentaire de la séance 24, utilisé pour définir la frontière pratique ;
- prompt maître validé de la séance 23 ;
- affiche « Le cycle fondamental du développement moderne » fournie par le pilote.

## Références techniques officielles

- Git — documentation : https://git-scm.com/docs
- Git — `git status` : https://git-scm.com/docs/git-status
- Git — `git diff` : https://git-scm.com/docs/git-diff
- Git — `git add` : https://git-scm.com/docs/git-add
- Git — `git commit` : https://git-scm.com/docs/git-commit
- GitHub Docs — GitHub Flow : https://docs.github.com/en/get-started/using-github/github-flow
- GitHub Docs — Pull Requests : https://docs.github.com/en/pull-requests
- GitHub Docs — Releases : https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases
- GitHub Docs — GitHub Pages : https://docs.github.com/en/pages
- Guide Git pratique LN-IA : https://elhisse-clprepas.github.io/guide-git-pratique/

## Distinction des statuts

| Statut | Signification |
|---|---|
| Action prévue | Décrite mais non exécutée |
| Action exécutée | Commande ou manipulation réellement réalisée |
| Action contrôlée | Résultat observé et comparé à l’attendu |
| PRÊT POUR VALIDATION HUMAINE | Contrôles documentés, décision encore attendue |
| VALIDÉ | Décision explicite du pilote humain |

## Points soumis à validation humaine

1. Fidélité pédagogique à la progression des séances 21 à 24.
2. Usage exclusif de la copie pédagogique de la PWA comme cas fil rouge.
3. Niveau de détail adapté aux candidats débutants.
4. Place des issues et branches dans la séance 24.
5. Conditions d’autorisation du push, de la PR, de la review et du merge.
6. Conditions justifiant une release.
7. Conditions séparées d’une publication GitHub Pages.
8. Forme finale de la preuve 23.
9. Conversion ultérieure en Word et en présentation.
10. Attribution éventuelle du statut `VALIDÉ`.

## Contrôle technique

```text
[x] Git et GitHub sont distingués
[x] dépôt local et dépôt distant sont distingués
[x] commit et push sont distingués
[x] push et publication sont distingués
[x] Pull Request et merge sont distingués
[x] GitHub et GitHub Pages sont distingués
[x] branche locale et branche distante sont distinguées
[x] documentation et release sont distinguées
[x] contrôle humain et assistance IA sont distingués
[x] séance 23 et séance 24 sont clairement séparées
[x] aucune action non prouvée n’est présentée comme réalisée
[x] aucune commande destructive n’est recommandée
[x] aucun secret réel n’apparaît
[x] chaque schéma possède une version textuelle
[x] les termes anglais sont définis en français
```

## Contrôle éditorial

```text
[x] titre exact
[x] Module 06 et séance 23 visibles
[x] progression S21 → S22 → S23 → S24 visible
[x] niveaux de titres cohérents
[x] paragraphes courts
[x] tableaux lisibles
[x] commandes séparées du texte
[x] exemples reliés au même projet fil rouge
[x] statut À VALIDER visible
[x] sources listées
[x] éléments à confirmer signalés
```

---

```text
GUIDE WORKFLOWS PRATIQUE — SÉANCE 23
PRÊT POUR VALIDATION HUMAINE
```
