import fs from 'node:fs/promises';
import path from 'node:path';

const dossier = new URL('../dist/', import.meta.url);
let html = await fs.readFile(new URL('index.html', dossier), 'utf8');
const js = /<script type="module"[^>]* src="(\.\/assets\/[^"]+\.js)"[^>]*><\/script>/;
const css = /<link rel="stylesheet"[^>]* href="(\.\/assets\/[^"]+\.css)"[^>]*>/;
const entreeJs = js.exec(html);
const entreeCss = css.exec(html);
if (!entreeJs || !entreeCss) throw new Error('Entrées Vite introuvables pour la version portable.');

const [script, style] = await Promise.all([entreeJs[1], entreeCss[1]].map((item) => fs.readFile(new URL(item, dossier), 'utf8')));
if (/(?:^|;)\s*(?:import|export)\s/.test(script)) throw new Error('Le script portable doit tenir dans un seul fichier.');
html = html.replace(css, () => '<style>' + style.replace(/<\/style/gi, '<\\/style') + '</style>');
html = html.replace(js, () => '');
html = html.replace('</body>', () => '<script>' + script.replace(/<\/script/gi, '<\\/script') + '</script>\n</body>');
const nom = new URL('ouvrir-sans-installation.html', dossier);
await fs.writeFile(nom, html);
console.log('Version hors ligne : ' + path.basename(nom.pathname));
