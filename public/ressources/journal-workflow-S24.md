# Démonstration S24 · Journal réellement observé

Cas fictif S24 dérivé de la copie pédagogique S23.

Le script a testé les chemins des deux pages du cas fictif.

## Test initial · échec observé

~~~text
OK · index.html → assets/theme.css
ABSENT · index.html → guide-demarrage.html
OK · guides/demarrage.html → ../assets/theme.css
OK · guides/demarrage.html → ../index.html
1 lien local en échec
~~~

## Même test après correction · réussite observée

~~~text
OK · index.html → assets/theme.css
OK · index.html → guides/demarrage.html
OK · guides/demarrage.html → ../assets/theme.css
OK · guides/demarrage.html → ../index.html
0 liens locaux en échec
~~~

## Diff indexé et relu

~~~diff
diff --git a/index.html b/index.html
index 1a3597a..ef8a37a 100644
--- a/index.html
+++ b/index.html
@@ -10,6 +10,6 @@
   <p>LN-IA · Cas fictif · Module 06</p>
   <h1>Mini-site V2</h1>
   <p>Le parcours S23 a documenté l’ouverture du mini-site. En S24, ouvrez le guide de démarrage puis vérifiez la navigation.</p>
-  <p><a href="guide-demarrage.html">Consulter le guide de démarrage</a></p>
+  <p><a href="guides/demarrage.html">Consulter le guide de démarrage</a></p>
 </main></body>
 </html>
~~~

## Commit et état local

~~~text
60fde9d (HEAD -> docs/guide-demarrage) Corriger le lien du guide de démarrage
dc43245 (main) Préparer la copie fictive S24
## docs/guide-demarrage
~~~

Le commit 60fde9d contient uniquement index.html. État distant · NON RÉALISÉ · aucun remote configuré.

## Commandes et résultats

~~~text
git --version
Code 0
git version 2.56.1
~~~

~~~text
git init --initial-branch=main --template=
Code 0
Initialized empty Git repository in <copie-pedagogique>/.git/
~~~

~~~text
git config --local user.name Démo LN-IA
Code 0
(sortie vide)
~~~

~~~text
git config --local user.email demo-ln-ia@example.invalid
Code 0
(sortie vide)
~~~

~~~text
git config --local core.autocrlf false
Code 0
(sortie vide)
~~~

~~~text
git add -- .gitignore README.md index.html assets/theme.css guides/demarrage.html
Code 0
(sortie vide)
~~~

~~~text
git commit -m Préparer la copie fictive S24
Code 0
[main (root-commit) dc43245] Préparer la copie fictive S24
 5 files changed, 52 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 README.md
 create mode 100644 assets/theme.css
 create mode 100644 guides/demarrage.html
 create mode 100644 index.html
~~~

~~~text
git status --short
Code 0
(sortie vide)
~~~

~~~text
git diff --cached
Code 0
(sortie vide)
~~~

~~~text
git rev-parse --show-toplevel
Code 0
<copie-pedagogique>
~~~

~~~text
git check-ignore -v -- .env node_modules/exemple
Code 0
.gitignore:1:.env	.env
.gitignore:5:node_modules/	node_modules/exemple
~~~

~~~text
git switch -c docs/guide-demarrage
Code 0
(sortie vide)
~~~

~~~text
node verifier-liens.mjs <copie-pedagogique>
Code 1
OK · index.html → assets/theme.css
ABSENT · index.html → guide-demarrage.html
OK · guides/demarrage.html → ../assets/theme.css
OK · guides/demarrage.html → ../index.html
1 lien local en échec
~~~

~~~text
node verifier-liens.mjs <copie-pedagogique>
Code 0
OK · index.html → assets/theme.css
OK · index.html → guides/demarrage.html
OK · guides/demarrage.html → ../assets/theme.css
OK · guides/demarrage.html → ../index.html
0 liens locaux en échec
~~~

~~~text
git status --short
Code 0
 M index.html
~~~

~~~text
git diff -- index.html
Code 0
diff --git a/index.html b/index.html
index 1a3597a..ef8a37a 100644
--- a/index.html
+++ b/index.html
@@ -10,6 +10,6 @@
   <p>LN-IA · Cas fictif · Module 06</p>
   <h1>Mini-site V2</h1>
   <p>Le parcours S23 a documenté l’ouverture du mini-site. En S24, ouvrez le guide de démarrage puis vérifiez la navigation.</p>
-  <p><a href="guide-demarrage.html">Consulter le guide de démarrage</a></p>
+  <p><a href="guides/demarrage.html">Consulter le guide de démarrage</a></p>
 </main></body>
 </html>
~~~

~~~text
git diff --check
Code 0
(sortie vide)
~~~

~~~text
git add -- index.html
Code 0
(sortie vide)
~~~

~~~text
git diff --cached --name-only
Code 0
index.html
~~~

~~~text
git diff --cached
Code 0
diff --git a/index.html b/index.html
index 1a3597a..ef8a37a 100644
--- a/index.html
+++ b/index.html
@@ -10,6 +10,6 @@
   <p>LN-IA · Cas fictif · Module 06</p>
   <h1>Mini-site V2</h1>
   <p>Le parcours S23 a documenté l’ouverture du mini-site. En S24, ouvrez le guide de démarrage puis vérifiez la navigation.</p>
-  <p><a href="guide-demarrage.html">Consulter le guide de démarrage</a></p>
+  <p><a href="guides/demarrage.html">Consulter le guide de démarrage</a></p>
 </main></body>
 </html>
~~~

~~~text
git diff --cached --check
Code 0
(sortie vide)
~~~

~~~text
git commit -m Corriger le lien du guide de démarrage
Code 0
[docs/guide-demarrage 60fde9d] Corriger le lien du guide de démarrage
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

~~~text
git rev-parse --short HEAD
Code 0
60fde9d
~~~

~~~text
git show --format= --name-only HEAD
Code 0
index.html
~~~

~~~text
git log --oneline --decorate -n 2
Code 0
60fde9d (HEAD -> docs/guide-demarrage) Corriger le lien du guide de démarrage
dc43245 (main) Préparer la copie fictive S24
~~~

~~~text
git status --short --branch
Code 0
## docs/guide-demarrage
~~~

~~~text
git remote -v
Code 0
(sortie vide)
~~~

La réussite du test de liens porte sur ce scénario. La décision pédagogique du candidat relève du pilote.
