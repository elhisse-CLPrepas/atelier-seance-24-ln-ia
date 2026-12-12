import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const source = path.dirname(fileURLToPath(import.meta.url));
const sortie = path.resolve(process.argv[2] ?? os.tmpdir());
await fs.mkdir(sortie, { recursive: true });
const execution = await fs.mkdtemp(path.join(sortie, 'ln-ia-s24-'));
const repo = path.join(execution, 'copie-pedagogique');
await fs.cp(path.join(source, 'copie-depart'), repo, { recursive: true });
await fs.writeFile(path.join(repo,'.gitignore'), '.env\n.env.*\n*.key\n*.pem\nnode_modules/\n*.log\n');

const env = Object.fromEntries(Object.entries(process.env).filter(([name])=>!name.startsWith('GIT_')));
Object.assign(env, {
  GIT_CONFIG_NOSYSTEM:'1', GIT_CONFIG_GLOBAL:path.join(execution,'configuration-neutre'),
  GIT_TERMINAL_PROMPT:'0', LC_ALL:'C',
});
const traces = [];
function commande(programme, args, label, code=0) {
  const out = spawnSync(programme,args,{cwd:repo,env,encoding:'utf8',windowsHide:true});
  const texte = out.stdout?.trimEnd() ?? '';
  traces.push({commande:label,code:out.status,sortie:texte.split(repo).join('<copie-pedagogique>')});
  if (out.error) throw out.error;
  assert.equal(out.status,code,label+' · '+(out.stderr??'')+texte);
  return texte;
}
const git = (...args) => commande('git',args,'git '+args.join(' '));
const test = (code) => commande(process.execPath,[path.join(source,'verifier-liens.mjs'),'.'],
  'node verifier-liens.mjs <copie-pedagogique>',code);

const gitVersion=git('--version');
git('init','--initial-branch=main','--template=');
git('config','--local','user.name','Démo LN-IA');
git('config','--local','user.email','demo-ln-ia@example.invalid');
git('config','--local','core.autocrlf','false');
git('add','--','.gitignore','README.md','index.html','assets/theme.css','guides/demarrage.html');
git('commit','-m','Préparer la copie fictive S24');
assert.equal(git('status','--short'),'');
assert.equal(git('diff','--cached'),'');
assert.equal(await fs.realpath(git('rev-parse','--show-toplevel')),await fs.realpath(repo));
git('check-ignore','-v','--','.env','node_modules/exemple');
const branche='docs/guide-demarrage';
git('switch','-c',branche);

const mauvais='href="guide-demarrage.html"';
const corrige='href="guides/demarrage.html"';
const avant = test(1);
assert.match(avant,/ABSENT · index\.html → guide-demarrage\.html/);
assert.match(avant,/1 lien local en échec/);
const indexPath=path.join(repo,'index.html');
const contenu=await fs.readFile(indexPath,'utf8');
assert.equal(contenu.split(mauvais).length,2);
await fs.writeFile(indexPath,contenu.replace(mauvais,corrige));

const apres = test(0);
assert.match(apres,/OK · index\.html → guides\/demarrage\.html/);
assert.match(apres,/0 liens locaux en échec/);
assert.equal(git('status','--short'),' M index.html');
const diff=git('diff','--','index.html');
git('diff','--check');

git('add','--','index.html');
assert.equal(git('diff','--cached','--name-only'),'index.html');
const index=git('diff','--cached');
assert.match(index,/^\+.*href="guides\/demarrage\.html"/m);
git('diff','--cached','--check');
const message='Corriger le lien du guide de démarrage';
git('commit','-m',message);
const commit=git('rev-parse','--short','HEAD');
assert.equal(git('show','--format=','--name-only','HEAD').trim(),'index.html');
const historique=git('log','--oneline','--decorate','-n','2');
const statut=git('status','--short','--branch');
assert.equal(statut,'## '+branche);
assert.equal(git('remote','-v'),'');

const journal = {
  contexte:'Cas fictif S24 dérivé de la copie pédagogique S23',
  gitVersion, branche, mauvais, corrige, avant, apres, diff, index, message, commit, historique, statut, traces,
  distant:'NON RÉALISÉ · aucun remote configuré',
  controle:'Repérer le lien absent, corriger un chemin, retester et vérifier un commit limité à index.html.',
};
const md = [
  '# Démonstration S24 · Journal réellement observé',journal.contexte+'.',
  'Le script a testé les chemins des deux pages du cas fictif.',
  '## Test initial · échec observé',
  '~~~text\n'+avant+'\n~~~',
  '## Même test après correction · réussite observée',
  '~~~text\n'+apres+'\n~~~',
  '## Diff indexé et relu','~~~diff\n'+index+'\n~~~',
  '## Commit et état local','~~~text\n'+historique+'\n'+statut+'\n~~~',
  'Le commit '+commit+' contient uniquement index.html. État distant · '+journal.distant+'.',
  '## Commandes et résultats',
  ...traces.map(({commande,code,sortie})=>'~~~text\n'+commande+'\nCode '+code+'\n'+(sortie||'(sortie vide)')+'\n~~~'),
  'La réussite du test de liens porte sur ce scénario. La décision pédagogique du candidat relève du pilote.',
].join('\n\n')+'\n';
await fs.writeFile(path.join(execution,'journal-workflow-S24.md'),md);
await fs.writeFile(path.join(execution,'journal-workflow-S24.json'),JSON.stringify(journal,null,2)+'\n');
console.log(execution);
