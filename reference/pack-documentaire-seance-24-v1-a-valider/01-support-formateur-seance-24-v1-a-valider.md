> Relance automne — S24 : Lundi 14 décembre 2026 — fin du module. Adaptation du 2 décembre 2026 à valider. Les dates et validations historiques ne valent pas validation de cette relance.

# Support formateur — Séance 24

## Produire, contrôler et prouver

**Version :** V1
**Statut de cette adaptation :** V1 — À VALIDER
**Durée :** 90 à 120 minutes

## 1. Intention

Rendre la méthode visible. Le candidat doit conduire une action courte du cadrage au commit local puis expliquer le projet à une autre personne.

## 2. Objectifs observables

Le candidat peut :

- rédiger un workflow de production ;
- tester ce workflow sur un changement réel ;
- rédiger un README utile ;
- documenter les commandes et tests exécutés ;
- assembler les preuves 21 à 24 ;
- présenter sa progression en trois minutes ;
- distinguer `PRÊT POUR VALIDATION` de `VALIDÉ`.

## 3. Message d’ouverture

```text
Un projet sans méthode dépend de la mémoire.
Un README transmet le projet.
Un workflow transmet la méthode.
Une preuve transmet la maîtrise.
```

## 4. Déroulé conseillé

| Temps | Activité | Résultat |
|---:|---|---|
| 0–10 min | Choisir le changement-test | Périmètre limité |
| 10–25 min | Rédiger le workflow V1 | Étapes explicites |
| 25–55 min | Exécuter le workflow | Traces réelles |
| 55–75 min | Rédiger le README | Projet transmissible |
| 75–90 min | Contrôle croisé | Anomalies corrigées |
| 90–105 min | Assembler les preuves | Preuve globale |
| 105–120 min | Présenter en trois minutes | Synthèse orale |

## 5. Workflow de référence

```text
1. Cadrer la demande
2. Lire les sources
3. Inventorier l’état initial
4. Planifier
5. Valider le périmètre
6. Produire une modification limitée
7. Tester
8. Contrôler le diff et la sécurité
9. Corriger
10. Versionner avec Git
11. Documenter
12. Constituer la preuve
13. Demander la validation humaine
14. Partager seulement après autorisation
```

Le candidat adapte les étapes à son projet. Il ne retire pas le contrôle humain ni la sécurité.

## 6. Changement-test recommandé

Choisir une action réalisable en trente minutes :

- clarifier une section du README ;
- corriger un lien local ;
- améliorer le nom de fichiers documentaires ;
- ajouter une checklist ;
- compléter la documentation d’un test ;
- corriger un texte métier validé.

Éviter une nouvelle fonctionnalité complexe pendant la séance de synthèse.

## 7. Contenu minimal du README

```text
# Nom du projet

## Objectif
## Public
## Résultat ou livrable principal
## Structure du dossier
## Prérequis
## Utilisation ou consultation
## Tests
## Versionnement
## Sécurité et données
## État d’avancement
## Limites
## Prochaines actions
## Pilotage et validation
```

Les commandes inscrites dans le README doivent être réellement vérifiées ou marquées `À CONFIRMER`.

## 8. Démonstration de contrôle

Le formateur prend un README incomplet et vérifie :

1. le titre correspond au projet ;
2. l’objectif est compréhensible ;
3. l’arborescence correspond aux fichiers réels ;
4. les commandes existent ;
5. les tests ne sont pas inventés ;
6. les limites sont visibles ;
7. aucune donnée privée n’apparaît ;
8. le statut n’est pas auto-validé.

## 9. Preuve globale

La preuve globale ne copie pas tous les documents. Elle relie :

| Séance | Compétence | Livrable | Preuve |
|---|---|---|---|
| 21 | Organiser | Arborescence et nommage | Preuve 21 |
| 22 | Piloter l’atelier | Journal et action contrôlée | Preuve 22 |
| 23 | Versionner | Historique Git | Preuve 23 |
| 24 | Documenter et transmettre | Workflow et README | Preuve 24 |

## 10. Erreurs fréquentes

- décrire un workflow jamais testé ;
- copier un README générique ;
- inscrire une commande non exécutée ;
- masquer les erreurs au lieu de les expliquer ;
- confondre dépôt local propre et projet validé ;
- ajouter une URL publique non autorisée ;
- lire le texte de la présentation sans montrer la preuve.

## 11. Contrôle de fin

Le candidat doit pouvoir répondre :

1. Où se trouve le projet ?
2. Quel est son objectif ?
3. Comment sont classés les livrables ?
4. Que montre le dernier commit ?
5. Quels tests ont été exécutés ?
6. Quelles données sont exclues ?
7. Quelle est la prochaine action ?

## 12. Liaison avec le Module 07

Sélectionner les preuves les plus parlantes. Préparer un récit de progression fondé sur l’état initial, les décisions, les corrections et le résultat.
