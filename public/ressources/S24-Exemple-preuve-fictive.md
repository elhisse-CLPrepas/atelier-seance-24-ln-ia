# Preuve 24 commentée · Cas fictif

Challenge 100 Jours · Automne 2026 · Module 06

Lundi 14 décembre 2026 · V1 à relire  
Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA

## Besoin et périmètre

Permettre à un lecteur d’ouvrir le guide de démarrage depuis le mini-site. La copie de départ reprend le README pédagogique S23. Le scénario introduit un lien de départ erroné afin de réaliser un essai avant/après. L’unique modification du commit S24 porte sur index.html.

## Résultats observés

| Moment | Attendu | Observation | Statut |
| --- | --- | --- | --- |
| Contrôle initial | Le lien doit cibler un fichier. | Le test repère guide-demarrage.html absent. Code 1. | ÉCHEC |
| Même contrôle après correction | Les cibles locales du mini-site et du guide existent. | Quatre liens contrôlés. Zéro cible locale en échec. Code 0. | RÉUSSI |
| Revue du commit | Le commit contient index.html seul. | 60fde9d · Corriger le lien du guide de démarrage. | RÉUSSI |
| Partage distant | Consigner l’état réel du cas fictif. | Aucun remote configuré. | NON RÉALISÉ |

## Ce qui change dans le workflow

Conserver les sorties du test initial et du test final. Placer la revue de tout l’index avant le commit. Vérifier ensuite l’identifiant, le fichier committé et l’état du dossier.

## Limites et suite

Le journal du script porte sur la présence des cibles de fichiers. L’essai avec un binôme et la décision pédagogique restent à renseigner pour chaque candidat. Ouvrez le mini-site corrigé pour reproduire le trajet au navigateur.

[Journal observé](journal-workflow-S24.md) · [README de reprise](S24-Exemple-README.md)
