> Relance automne — S24 : Lundi 14 décembre 2026 — fin du module. Adaptation du 2 décembre 2026 à valider. Les dates et validations historiques ne valent pas validation de cette relance.

# Prompts candidats — Séance 24

## 24-A — Construire le workflow V1

```text
Tu es assistant de méthode LN-IA.
À partir de mes preuves 21 à 23 et de mon projet, propose un workflow V1.

Chaque étape doit préciser : entrée, action humaine, assistance IA possible, sortie, contrôle et preuve.
Inclure cadrage, lecture, plan, validation du périmètre, production, test, correction, Git local, documentation, preuve et validation humaine.
Séparer toute action GitHub distante.
Utiliser des phrases courtes et des étapes exécutables.
Ne modifie aucun fichier.
```

## 24-B — Tester le workflow

```text
Applique le workflow validé au changement-test suivant :
[DÉCRIRE_LE_CHANGEMENT]

Fichiers autorisés : [LISTE].
Fichiers protégés : [LISTE].
Test prévu : [TEST].

Avance étape par étape.
Avant toute modification, présente le plan.
Après modification, exécute le test autorisé, relis le diff, contrôle la sécurité et propose un message de commit.
Attends mon accord avant le commit.
Ne pousse rien.
Note les étapes inutiles ou manquantes du workflow.
```

## 24-C — Rédiger le README à partir des faits

```text
Rédige 06-workflows/README-projet.md après lecture du projet réel.

Inclure : objectif, public, livrable, structure réelle, prérequis, utilisation, tests vérifiés, versionnement, sécurité, état, limites, prochaines actions et validation.

Contraintes :
- ne pas inventer de fonctionnalité ;
- ne pas inventer de commande ;
- marquer À CONFIRMER ce qui manque ;
- ne pas exposer de donnée personnelle ;
- ne pas annoncer une URL non autorisée ;
- utiliser le statut À VALIDER.
```

## 24-D — Auditer workflow et README

```text
Audite workflow-production-v1.md et README-projet.md sans les modifier.

Vérifie : fidélité au projet, étapes exécutables, contrôles humains, sécurité, commandes, chemins, tests, Git/GitHub, limites, statut et cohérence avec les preuves 21 à 23.

Classe les anomalies en : bloquantes, importantes et mineures.
Pour chaque anomalie, indique la preuve, la correction minimale et le contrôle à refaire.
Termine par un statut proposé sans utiliser VALIDÉ.
```

## 24-E — Assembler la preuve globale

```text
À partir des preuves 21, 22, 23 et 24, rédige 07-portfolio/preuves-module-06.md.

Pour chaque séance, relie : objectif, livrable, action du candidat, preuve observable, difficulté, correction et acquis.
Ajoute une synthèse avant/après, le niveau qualitatif proposé selon les critères du Module 06, les points non vérifiés et les décisions humaines nécessaires.
N’invente aucun résultat.
Termine par : MODULE 06 PRÊT POUR VALIDATION HUMAINE.
```
