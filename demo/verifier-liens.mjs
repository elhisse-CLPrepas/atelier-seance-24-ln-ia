import fs from 'node:fs/promises';
import path from 'node:path';

const racine = path.resolve(process.argv[2] ?? '.');
const pages = ['index.html', 'guides/demarrage.html'];
let erreurs = 0;

for (const page of pages) {
  const texte = await fs.readFile(path.join(racine, page), 'utf8');
  for (const [, , href] of texte.matchAll(/\b(?:href|src)=(["'])([^"']+)\1/g)) {
    if (/^(?:[a-z]+:|\/\/|#)/i.test(href)) continue;
    const cible = path.resolve(racine, path.dirname(page), href);
    const relatif = path.relative(racine, cible);
    const stat = relatif === '..' || relatif.startsWith('..' + path.sep) || path.isAbsolute(relatif)
      ? null : await fs.stat(cible).catch(() => null);
    console.log((stat?.isFile() ? 'OK' : 'ABSENT') + ' · ' + page + ' → ' + href);
    if (!stat?.isFile()) erreurs += 1;
  }
}
console.log(erreurs + (erreurs === 1 ? ' lien local en échec' : ' liens locaux en échec'));
process.exitCode = Number(erreurs > 0);
