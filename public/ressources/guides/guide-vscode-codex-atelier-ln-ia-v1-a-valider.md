# Guide — VS Code et Codex dans l’atelier LN-IA

**Version :** V1
**Statut :** À VALIDER

## 1. Répartition des rôles

```text
VS Code : voir et manipuler l’espace de travail.
Codex : assister l’analyse, la modification et le contrôle selon les permissions.
Git : rendre les changements visibles et enregistrables.
Humain : définir, autoriser, contrôler et valider.
```

## 2. Repères dans VS Code

- explorateur : structure des fichiers ;
- recherche : occurrences d’un texte ;
- éditeur : lecture et modification ;
- aperçu Markdown : contrôle du rendu ;
- terminal : commandes du projet ;
- comparaison ou diff : changements avant/après ;
- panneau de problèmes : erreurs détectées par les outils disponibles.

## 3. Demande complète à Codex

Une demande utile contient :

| Élément | Question |
|---|---|
| Objectif | Quel résultat voulez-vous ? |
| Contexte | Quels fichiers et faits sont utiles ? |
| Contraintes | Que faut-il conserver, éviter ou protéger ? |
| Fini lorsque | Comment vérifier que la mission est terminée ? |

Exemple :

```text
Objectif : documenter les tests locaux du projet.
Contexte : lire README.md et tests/CHECKLIST-RECETTE-PWA.md.
Contraintes : ne modifier aucun code, ne publier rien, ne rien inventer.
Fini lorsque : les commandes vérifiées, résultats observés et limites sont visibles.
Commence par un plan.
```

## 4. Cycle de maîtrise

```text
1. vérifier la bonne racine
2. lire les instructions
3. donner le contexte
4. demander un diagnostic
5. demander un plan
6. valider le périmètre
7. appliquer un changement limité
8. exécuter les contrôles
9. relire le diff
10. documenter le résultat
```

## 5. `AGENTS.md`

Ce fichier contient des instructions durables pour les agents travaillant dans le dépôt.

Contenu utile :

- but du projet ;
- arborescence ;
- commandes de test ;
- conventions ;
- fichiers protégés ;
- actions interdites ;
- définition de fini.

Il doit rester court, concret et conforme au fonctionnement réel du projet.

## 6. Permissions

Les capacités réelles dépendent de l’environnement et des permissions. Le candidat doit savoir si l’outil peut :

- lire ;
- écrire ;
- exécuter une commande ;
- accéder au réseau ;
- agir sur un service externe.

Une permission plus large n’est pas un objectif pédagogique. Elle est accordée uniquement lorsqu’une action autorisée la nécessite.

## 7. Contrôle du résultat

Pour chaque action :

```text
[ ] fichiers attendus modifiés
[ ] aucun fichier inattendu modifié
[ ] contenu métier fidèle
[ ] test approprié exécuté
[ ] résultat observé noté
[ ] diff relu
[ ] aucune donnée sensible
[ ] rapport produit
```

## 8. Source officielle

Les principes sur le contexte, le plan, `AGENTS.md`, les permissions, les tests et la revue sont détaillés dans la documentation officielle :

- https://learn.chatgpt.com/guides/best-practices
