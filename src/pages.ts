import vues from './diapositives.json';
import demo from './demo-observee.json';
import { cadre, chemins, champsEtapes, champsPreuves, contextes, decision, documentation, execution, partages, resultats, type Champ } from './carnet.ts';
import { formatTemps } from './oral.ts';
import { controles, etapes, flashcards, jalons, liens, parcours, prompts, quiz, ressources, rubriques, trame } from './pedagogie.ts';

const entites: Record<string,string>={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
export const h=(v:string|number):string=>String(v).replace(/[&<>"']/g,(c)=>entites[c]);
const heroTitre=(nom:string,lead:string)=>`<header class="page-header"><h1 tabindex="-1">${h(nom)}</h1><p>${h(lead)}</p></header>`;
const cadreHTML=(nom:string,corps:string)=>`<section class="panel"><h2>${h(nom)}</h2>${corps}</section>`;
const nav=(id:string,label:string,classe='button secondary')=>`<a class="${classe}" href="#${id}">${h(label)}</a>`;
const fichier=(nom:string,label:string,classe='button secondary')=>`<a class="${classe}" download href="./ressources/${nom}">${h(label)}</a>`;
const code=(v:string)=>`<code>${h(v)}</code>`;
const pre=(v:string)=>`<pre class="terminal" tabindex="0">${h(v)}</pre>`;
const source=(url:string,label:string)=>`<a class="button secondary" href="${url}" target="_blank" rel="noopener">${h(label)}</a>`;

function tableau(label:string, entetes:readonly string[], rows:readonly (readonly string[])[]) {
  return `<div class="table-scroll" tabindex="0" role="region" aria-label="${h(label)}"><table>
    <caption>${h(label)}</caption><thead><tr>${entetes.map((t)=>`<th scope="col">${h(t)}</th>`).join('')}</tr></thead><tbody>
    ${rows.map(([titre,...cells])=>`<tr><th scope="row">${h(titre)}</th>${cells.map((c)=>`<td>${h(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
}
const affiches = [
  ['module-06', 'Module 06 · Le parcours complet', 'De l’organisation des fichiers au portfolio documenté.'],
  ['seance-21', 'S21 · Comprendre et organiser', 'Retrouver l’arborescence, les noms et la première preuve.'],
  ['seance-22', 'S22 · Manipuler dans l’atelier', 'Lire, planifier, modifier, tester et relire avec VS Code / Codex.'],
  ['seance-23', 'S23 · Approfondir Git et GitHub', 'Distinguer travail, index, commit local et partage autorisé.'],
  ['seance-24', 'S24 · Documenter, contrôler et prouver', 'Réunir le workflow testé, le README, les quatre preuves et l’oral.'],
] as const;
function galerieAffiches(selection: readonly string[]) {
  return `<div class="posters-grid ${selection.length===2?'posters-focus':''}">${selection.map(id=>{
    const affiche=affiches.find(([nom])=>nom===id)!;
    const [nom,titre,description]=affiche;
    const url=`./assets/affiches/${nom}.png`;
    return `<figure><a href="${url}" target="_blank" rel="noopener" aria-label="${h(titre)} · ouvrir en grand"><img class="poster" src="${url}" alt="${h(titre)}" loading="lazy" width="1024" height="1536"></a><figcaption><h3>${h(titre)}</h3><p>${h(description)}</p><a href="${url}" download>Télécharger l’affiche PNG</a></figcaption></figure>`;
  }).join('')}</div>`;
}
function accueil() {
  return `<section class="hero">
    <div class="hero-main"><p class="eyebrow">CHALLENGE 100 JOURS · SÉANCE 24</p>
      <h1 tabindex="-1">Produire, contrôler <em>et prouver</em></h1>
      <p>Appliquez votre workflow à un changement court. Faites vérifier le résultat par un autre lecteur et reliez les preuves du Module 06.</p>
      <div class="actions">${nav('presentation','Commencer la présentation','button gold')}${nav('demonstration','Voir l’essai réel','button outline-inverse')}</div>
    </div>
    <aside class="hero-aside"><p class="eyebrow">LES PIÈCES À TRANSMETTRE</p>
      <div class="tree-root">Dossier du candidat</div>
      <div class="tree-folder"><strong>06-workflows/</strong><span>workflow-production-v1.md</span><span>README-projet.md</span></div>
      <div class="tree-folder"><strong>07-portfolio/</strong><span>preuve-24-documentation.md</span><span>preuves-module-06.md</span></div>
    </aside>
  </section>
  <dl class="facts">
    <div><dt>Date</dt><dd>Lundi 14 décembre 2026</dd><small>Clôture du Module 06</small></div>
    <div><dt>Durée</dt><dd>90 min + 30 min</dd><small>Approfondissement facultatif</small></div>
    <div><dt>Point de départ</dt><dd>Copie et traces S21–S23</dd><small>Ou cas fictif fourni</small></div>
  </dl>
  <section class="panel"><h2>De l’organisation à la transmission</h2>
    <ol class="jalons">${jalons.map(([n,h1,h2])=>`<li><small>S${n}</small><strong>${h(h1)}</strong><span>${h(h2)}</span></li>`).join('')}</ol>
  </section>
  ${cadreHTML('Les affiches de votre atelier',`<p>La séance 24 clôture le parcours du Module 06. Ouvrez les affiches en grand pour les lire ou les projeter.</p>${galerieAffiches(['module-06','seance-24'])}<div class="actions">${nav('ressources','Retrouver les cinq affiches')}</div>`)}
  ${cadreHTML('Déroulé',`<ol class="timeline">${parcours.map(([temps,title,desc])=>`<li><time>${temps}</time><div><strong>${h(title)}</strong><p>${h(desc)}</p></div></li>`).join('')}</ol>`)}`;
}
function presentation() {
  return heroTitre('Présentation','22 vues avec notes du formateur. Le dernier bloc prépare la validation et le Module 07.')+`
    <div class="projection-controls print-hide">
      <div class="slide-move"><button id="prev" class="button secondary">← Précédente</button><button id="next" class="button primary">Suivante →</button></div>
      <div class="slide-progress"><output id="slide-num" aria-live="polite">Vue 1 / 22</output><progress id="vue-progress" value="1" max="22" aria-label="Progression de la présentation"></progress></div>
      <button id="projection" class="button secondary" aria-pressed="false">Mode projection</button>
    </div>
    <div id="vues">${vues.map((s,i)=>`<article class="vue ${i===0?'cover-view':''} ${s.affiche?'vue-affiche':''} ${i>=17?'optional-view':''}" ${i?'hidden':''}>
      <div class="vue-texte">
        <p class="eyebrow vue-phase">${i===0?'SÉANCE 24 · MODULE 06':h(s.phase+' · '+s.temps)}</p><h2>${h(s.titre)}</h2><p class="vue-intro">${h(s.intro)}</p>
        <ul class="vue-points items-${s.points.length}">${s.points.map(([t,d])=>`<li><strong>${h(t)}</strong><p>${h(d)}</p></li>`).join('')}</ul>
        <p class="vue-action">${h(s.action)}</p>
      </div>
      ${s.affiche?'<a class="vue-illustration" href="./assets/affiches/module-06.png"><img class="poster" src="./assets/affiches/module-06.png" alt="Affiche du Module 06 LN-IA" width="1024" height="1536"></a>':''}
      <div class="vue-footer"><img src="./assets/logo-LN-IA.png" alt="LN-IA" width="78" height="39"><span>Challenge 100 Jours · Module 06</span><span>${i+1} / ${vues.length}</span></div>
    </article>`).join('')}</div>
    <div class="projection-options print-hide">
      <details class="panel" id="notes"><summary>Notes formateur</summary><div id="notes-content"></div></details>
      <details class="panel"><summary>Sommaire des vues</summary><ol class="slide-index">${vues.map((s,i)=>`<li>${nav('presentation/'+(i+1),s.titre,'')}</li>`).join('')}</ol></details>
    </div><div class="actions print-hide">${fichier('S24-Presentation-LN-IA.pptx','PowerPoint')}${fichier('S24-Presentation-LN-IA.pdf','PDF à projeter')}<small>Clavier · ← et → · Début et Fin</small></div>`;
}
function methode() {
  return heroTitre('Méthode','Cadrer le changement, tester la correction et conserver une preuve vérifiable.')+
    tableau('Les huit étapes du workflow',['Étape','Entrée','Sortie','Contrôle'],etapes.map(([,titre,entree,sortie,controle])=>[titre,entree,sortie,controle]))+
    cadreHTML('Décisions de contrôle',`<ol class="method-list">
      <li><span class="method-number">1</span><div><h3>Valider le périmètre</h3><p>Confirmez la racine, les fichiers autorisés et l’état initial Git avant de produire.</p></div></li>
      <li><span class="method-number">2</span><div><h3>Corriger et retester</h3><p>En cas d’écart, consignez la cause, ajustez le fichier autorisé et relancez le même contrôle.</p></div></li>
      <li><span class="method-number">3</span><div><h3>Relire et prouver</h3><p>Contrôlez tout l’index, enregistrez le commit autorisé et préparez les documents à relire.</p></div></li>
    </ol><div class="actions">${fichier('Cycle-S24.mmd','Télécharger le cycle Mermaid')}${fichier('guides/guide-git-github-pages-module06-reference.pdf','Guide Git et GitHub')}</div>`)+
    `<details class="panel"><summary>Relire le cycle de S23</summary><img class="cycle-image" src="./assets/cycle-s23.png" width="1650" height="913" alt="Cycle fondamental S23, du travail local à la collaboration autorisée"></details>`;
}
const demoPanneaux = [
  ['Point de départ','Repartir de S23',`<p>Le README de la copie S23 explique comment ouvrir le mini-site. Le dépôt de démonstration documente ses dépendances de rejeu. La copie fictive S24 est livrée avec les fichiers nécessaires à son propre essai.</p>
    <p>Besoin · une personne doit pouvoir suivre le lien vers le guide et revenir à l’accueil.</p><div class="actions">${source(liens.demonstration,'Dépôt de démonstration S23')}${source(liens.module,'Atelier interactif du Module 06')}</div>`],
  ['Test initial','Reproduire le lien absent',`<p>Attendu · toutes les cibles locales existent. Observation · le lien déclaré dans index.html vise un fichier absent à la racine.</p>${pre(demo.avant)}<p class="resultat-code echec">Code 1 · ÉCHEC observé</p>`],
  ['Correction','Modifier le chemin autorisé',`<div class="two-col diff-panes"><div><h3>Avant</h3>${pre(demo.mauvais)}</div><div><h3>Après</h3>${pre(demo.corrige)}</div></div><p>La cible est dans le sous-dossier guides. Le navigateur calcule le chemin depuis index.html.</p>`],
  ['Nouveau test','Vérifier le guide, les styles et le retour',`${pre(demo.apres)}<p class="resultat-code reussi">Code 0 · RÉUSSI</p><p>Le test lit les chemins locaux. Pour voir le résultat, ouvrez le site corrigé, cliquez sur le guide, puis revenez à l’accueil.</p><p><a class="button primary" href="./exemple-s24/index.html" target="_blank" rel="noopener">Ouvrir le mini-site corrigé</a></p>`],
  ['Diff et commit','Relire tout l’index et retrouver l’historique',`<p>Chemin indexé · ${code('index.html')}</p>${pre(demo.index)}${pre(demo.historique+'\n'+demo.statut)}<p>Commit observé ${code(demo.commit)}. Partage distant · ${h(demo.distant)}.</p>`],
  ['Preuve','Expliquer ce que le test établit',`
    ${tableau('Attendu et observé',['Contrôle','Initial','Après correction'],[['Destinations locales','1 lien en échec','0 lien en échec'],['Périmètre Git','Index vide avant l’action','Commit limité à index.html'],['Statut distant','Aucun remote','NON RÉALISÉ']])}
    <div class="actions">${fichier('S24-Exemple-preuve-fictive.md','Voir la preuve commentée')}${fichier('journal-workflow-S24.md','Télécharger le journal réel')}</div>`],
] as const;
function demonstration() {
  return heroTitre('Démonstration','Un changement de lien exécuté et contrôlé dans la copie fictive de S24.')+
    `<div class="actions demo-steps" aria-label="Séquences de la démonstration">${demoPanneaux.map(([t],i)=>`<button type="button" class="button secondary demo-tab" data-demo="${i}" aria-pressed="${i===0}">${i+1} · ${t}</button>`).join('')}</div>
    ${demoPanneaux.map(([,t,p],i)=>`<section class="panel" data-demo-panel="${i}" ${i?'hidden':''}><h2>${h(t)}</h2>${p}</section>`).join('')}`+
    cadreHTML('Démonstration 2 · Relire une remise', '<p>Traitez le README comme une notice destinée à quelqu’un qui découvre le projet. Vérifiez le point d’entrée, le trajet accueil → guide → accueil, puis le résultat que vous pouvez déclarer.</p>' +
      tableau('Contrôle de reprise',['Élément','Geste de relecture','Trace attendue'],[
        ['README','Ouvrir exemple-s24/index.html et suivre le guide.','Trajet et limites expliqués.'],
        ['Preuve','Retrouver l’échec, la correction et le second contrôle.','Journal, fichier et commit.'],
        ['Partage éventuel','Écrire le résumé d’une PR et vérifier le périmètre avec le pilote.','Proposition de revue et statut réel.'],
      ])+
      `<div class="actions">${fichier('S24-Exemple-README.md','Lire le README de reprise')}${fichier('S24-Scenario-PR-et-Pages.md','Lire le scénario PR et Pages')}</div>`)+
    cadreHTML('Rejouer depuis VS Code',`<p>Ouvrez le dossier de l’atelier. Avec Node.js et Git, lancez le script suivant. Un nouveau dépôt fictif et ses journaux sont créés dans un dossier temporaire.</p>${pre('node demo/executer-workflow.mjs')}<p class="muted">Chaque exécution produit son identifiant de commit.</p>`);
}

function champ([id,label,max]:Champ):string {
  const input=max<450?`<input type="text" id="${id}" maxlength="${max}" data-carnet>`:`<textarea rows="3" id="${id}" maxlength="${max}" data-carnet></textarea>`;
  return `<label>${h(label)}${input}</label>`;
}
function choix(label:string,id:string,options:readonly string[],vide=false) {
  return `<label>${label}<select id="${id}" data-carnet>${vide?'<option value="">À compléter</option>':''}
    ${options.map((o)=>`<option>${h(o)}</option>`).join('')}</select></label>`;
}
const grille=(items:readonly Champ[])=>`<div class="input-grid two-inputs">${items.map(champ).join('')}</div>`;
function carnet() {
  return heroTitre('Carnet d’essai','Renseignez votre contexte et vos résultats. Les pièces du Portfolio reprennent vos champs.')+`
    <div class="save-bar print-hide"><div class="actions"><button id="save" class="button primary">Enregistrer localement</button><button data-json class="button secondary">Télécharger le JSON</button>
    <button id="choose-import" class="button secondary">Importer un JSON</button><input id="import" type="file" accept=".json,application/json" hidden></div>
    <p id="carnet-message" class="message" role="status">Sauvegarde dans ce navigateur quand le stockage est disponible.</p></div>
    ${cadreHTML('Changement-test',choix('Contexte','contexte',contextes,true)+grille(cadre))}
    ${cadreHTML('Workflow V1',etapes.map(([,titre],i)=>`<details class="champ-groupe"><summary>${i+1}. ${h(titre)}</summary>${grille(champsEtapes.slice(i*4,i*4+4))}</details>`).join(''))}
    ${cadreHTML('Exécution et contrôles',grille(execution)+`<div class="input-grid two-inputs">${choix('Statut du test','resultat',resultats)}${choix('État du partage ou de la publication','partage',partages)}</div>`)}
    ${cadreHTML('README et bilan',grille(documentation))}
    ${cadreHTML('Références des preuves S21 à S24',grille(champsPreuves))}
    <div class="actions">${nav('validation','Relire la preuve','button primary')}${nav('portfolio','Exporter les pièces')}</div>`;
}
function promptsPage() {
  return heroTitre('Prompts','Complétez le besoin, les chemins autorisés et les contrôles avant de coller le prompt dans Codex.')+`
    <p id="prompt-message" role="status" class="message"></p>
    ${prompts.map(([id,t,p],i)=>`<article class="panel prompt-panel"><div class="row-heading"><h2><span>${id}</span> ${h(t)}</h2>
    <button data-copy="${i}" class="button secondary small">Copier</button></div><pre id="prompt-${i}" tabindex="0">${h(p)}</pre></article>`).join('')}
    <div class="actions">${fichier('S24-Prompts.md','Télécharger les prompts')}</div>`;
}
function cartes() {
  return heroTitre('Flashcards','Répondez à voix haute puis ouvrez une carte.')+`<div class="card-grid">${flashcards.map(([q,a])=>`<details class="panel flashcard"><summary>${h(q)}</summary><p>${h(a)}</p></details>`).join('')}</div>`;
}
function questionnaire() {
  return heroTitre('Quiz','Dix questions de compréhension pour choisir le point à revoir.')+
    `<form id="quiz-form" class="stack">${quiz.map(([q,choix],i)=>`<fieldset class="panel quiz-question"><legend>${i+1}. ${h(q)}</legend>
      ${choix.map((v,j)=>`<label class="choice"><input type="radio" name="q${i}" value="${j}">${h(v)}</label>`).join('')}
      <p id="feedback-${i}" class="inline-feedback" hidden></p></fieldset>`).join('')}
      <div class="actions"><button class="button primary" type="submit">Corriger le quiz</button><button class="button secondary" type="reset">Recommencer</button></div><p id="score" class="score" tabindex="-1" role="status"></p></form>`;
}
function validation() {
  return heroTitre('Validation','Relisez les pièces d’après des critères observables. Le pilote renseigne sa décision.')+
    cadreHTML('Checklist qualitative',`<div class="checks">${controles.map(([id,label])=>`<label class="choice"><input type="checkbox" data-check="${id}">${h(label)}</label>`).join('')}</div>`)+
    tableau('Grille de relecture',['Appréciation','Éléments à observer'],[
      ['À REPRENDRE','Périmètre ou résultat difficile à expliquer.'],
      ['EN PROGRESSION','Action et documents disponibles. Une preuve ou une limite reste à préciser.'],
      ['MAÎTRISÉ','Workflow démontrable, fichiers cohérents, tests et décisions traçables.'],
    ])+cadreHTML('Décision du pilote',champ(decision))+
    `<p>La préparation à la validation se juge sur les documents et l’oral. La note du quiz sert à la révision.</p><div class="actions">${nav('portfolio','Ouvrir le Portfolio','button primary')}</div>`;
}
function portfolio() {
  return heroTitre('Portfolio','Assemblez les quatre pièces puis préparez votre oral de trois minutes.')+`
    <div class="export-bar"><div><h2>ZIP des travaux</h2><p>Workflow, README, preuve 24 et preuve globale.</p></div><button class="button gold" id="export-zip">Télécharger le ZIP</button></div>
    ${[['Workflow V1',chemins.workflow],['README du projet',chemins.readme],['Preuve 24',chemins.preuve],['Preuve globale',chemins.global]].map(([label,path])=>
      `<article class="resource-row"><div><h2>${label}</h2>${code(path)}</div><button class="button secondary" data-export="${path}">Markdown</button></article>`).join('')}
    <p id="export-message" role="status" class="message"></p>
    <div class="actions"><button data-json class="button secondary">Sauvegarder le JSON</button>${nav('carnet','Retour au carnet')}</div>
    <section id="oral" class="panel"><h2>Oral de trois minutes</h2><div class="oral-bar"><output data-temps>0:00 / 3:00</output><progress max="180" value="0" aria-label="Temps écoulé"></progress>
      <p data-phase role="status"></p><div class="actions"><button class="button primary" data-bascule>Démarrer</button><button class="button secondary" data-reinitialiser>Réinitialiser</button></div></div>
      <ol class="timeline">${trame.map(([a,b,t,d])=>`<li><time>${formatTemps(a)}–${formatTemps(b)}</time><div><strong>${h(t)}</strong><p>${h(d)}</p></div></li>`).join('')}</ol>
    </section>`;
}
function ressourcesPage() {
  return heroTitre('Ressources','Les guides, les supports et la démonstration sont inclus dans le pack.')+
    cadreHTML('Affiches LN-IA · Module 06',`<p>Retrouvez la progression S21–S24. Série V2 à valider par le pilote.</p>${galerieAffiches(affiches.map(([id])=>id))}`)+
    ressources.map(([titre,files])=>cadreHTML(titre,`<ul class="download-list">${files.map(([label,path,desc])=>`<li><a class="download-item" href="./ressources/${path}" download><strong>${h(label)}</strong><small>${h(desc)}</small><span aria-hidden="true">↓</span></a></li>`).join('')}</ul>`)).join('')+
    cadreHTML('Références en ligne',`<div class="actions">${source(liens.demonstration,'Démonstration S23 sur GitHub')}${source(liens.module,'Atelier interactif Module 06')}${source(liens.sourceModule,'Contenu du module sur GitHub')}</div>`);
}
const pages=[accueil,presentation,methode,demonstration,carnet,promptsPage,cartes,questionnaire,validation,portfolio,ressourcesPage];

export function site() {
  return `<a class="skip-link" href="#contenu">Aller au contenu</a><header class="masthead">
    <a class="identity" href="#accueil"><img src="./assets/logo-LN-IA.png" alt="LN-IA" width="96" height="48"><span>Challenge 100 Jours<small>Automne 2026 · Module 06</small></span></a>
    <div class="mast-actions"><span class="mast-meta">Lundi 14 décembre 2026</span>${fichier('S24-Kit-candidat.zip','Kit candidat ↓','button kit-link')}
    <button class="button secondary menu-button" id="menu" aria-controls="navigation" aria-expanded="false">Rubriques</button></div>
  </header><div class="shell">
    <aside class="sidebar"><nav id="navigation" aria-label="Rubriques de l’atelier"><p class="nav-label">ATELIER SÉANCE 24</p>
    ${rubriques.map(([id,label])=>`<a href="#${id}" data-nav="${id}">${label}</a>`).join('')}</nav></aside>
    <div class="body-column"><main id="contenu" tabindex="-1">${rubriques.map(([id],i)=>`<section id="page-${id}" class="page" data-page="${id}" ${i?'hidden':''}>${pages[i]()}</section>`).join('')}</main>
    <footer class="site-footer"><span>Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA</span><span>Challenge 100 Jours · Séance 24</span></footer></div>
  </div>`;
}
