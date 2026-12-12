import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { chemins, lire, nouveau, pieces, serialiser } from '../src/carnet.ts';
import { quiz, ressources, rubriques } from '../src/pedagogie.ts';
import { createZip } from '../src/zip.ts';

const lireFichier=(name)=>fs.readFile(new URL('../'+name,import.meta.url));
assert.deepEqual(rubriques.map(([id])=>id),['accueil','presentation','methode','demonstration','carnet','prompts','flashcards','quiz','validation','portfolio','ressources']);
const vues=JSON.parse(await lireFichier('src/diapositives.json'));
assert.equal(vues.length,22);
assert.ok(vues.every((slide)=>slide.notes.length&&slide.source));
assert.equal(quiz.length,10);
for (const [,items] of ressources) {
  for (const [,name] of items) {
    const buffer=await lireFichier('public/ressources/'+name);
    assert.ok(buffer.length&&buffer.equals(await lireFichier('dist/ressources/'+name)),name);
  }
}
const page=String(await lireFichier('dist/ouvrir-sans-installation.html'));
assert.ok(!page.includes('type="module"'));
assert.ok(page.includes('./assets/logo-LN-IA.png'));
assert.ok((await lireFichier('src/demo-observee.json')).equals(await lireFichier('public/ressources/journal-workflow-S24.json')));
const j=JSON.parse(await lireFichier('src/demo-observee.json'));
assert.match(j.avant,/1 lien local en échec/);
assert.match(j.apres,/0 liens locaux en échec/);
assert.equal(j.traces.find((v)=>v.commande==='git diff --cached --name-only').sortie,'index.html');
assert.equal(j.traces.at(-1).sortie,'');
const carnet=nouveau();
assert.equal(carnet.champs.decision,'');
carnet.champs.projet='<b>Nom avec balises</b>';
carnet.champs['s23-fait']='Comparer A | B';
assert.deepEqual(lire(serialiser(carnet)),carnet);
assert.throws(()=>lire('{'));
assert.throws(()=>lire('{}'));
assert.throws(()=>lire(serialiser({...carnet,resultat:'VALIDÉ'})));
assert.deepEqual(pieces(carnet).map(({name})=>name),Object.values(chemins));
assert.ok(pieces(carnet).every(({data})=>data.includes('&lt;b&gt;')));
assert.ok((await createZip(pieces(carnet)).arrayBuffer()).byteLength>22);
console.log('RÉUSSI · Vues, rubriques, ressources, journal, schéma JSON et quatre pièces du candidat.');
