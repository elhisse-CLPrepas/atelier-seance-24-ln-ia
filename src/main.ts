import './style.css';
import vues from './diapositives.json';
import { contenu, lire, nouveau, pieces, serialiser, type Carnet } from './carnet.ts';
import { monterChronometre } from './oral.ts';
import { h, site } from './pages.ts';
import { prompts, quiz, rubriques } from './pedagogie.ts';
import { createZip } from './zip.ts';

function el<T extends HTMLElement = HTMLElement>(id:string): T {
  const element=document.getElementById(id);
  if (!element) throw new Error('Élément manquant · '+id);
  return element as T;
}
const app=el('app');
app.innerHTML=site();
const nav=el('navigation');
const menuBouton=el<HTMLButtonElement>('menu');
const slides=Array.from(el('vues').querySelectorAll<HTMLElement>('.vue'));
const cle='ln-ia-s24-carnet-v1';

let carnet:Carnet=nouveau();
let page='';
let indice=0;
function message(id:string, texte:string, type='') {
  const e=el(id);
  if (e.textContent!==texte) e.textContent=texte;
  e.dataset.type=type;
}
try {
  const texte=localStorage.getItem(cle);
  if (texte) { carnet=lire(texte); message('carnet-message','Carnet local repris.'); }
} catch {
  message('carnet-message','Reprise locale indisponible. Importez votre sauvegarde JSON.','notice');
}
function sauver() {
  try {
    localStorage.setItem(cle,serialiser(carnet));
    message('carnet-message','Carnet enregistré dans ce navigateur.');
    return true;
  } catch {
    message('carnet-message','Stockage indisponible. Téléchargez le JSON pour garder le travail.','notice');
    return false;
  }
}
type Controle = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
const cleMeta=(id:string): id is 'contexte'|'resultat'|'partage'=>['contexte','resultat','partage'].includes(id);
function remplir() {
  app.querySelectorAll<Controle>('[data-carnet]').forEach((e)=>{ e.value=cleMeta(e.id)?carnet[e.id]:carnet.champs[e.id]; });
  app.querySelectorAll<HTMLInputElement>('[data-check]').forEach((e)=>{ e.checked=carnet.checks[e.dataset.check??'']; });
}
el<HTMLInputElement>('import').addEventListener('change',async (event)=>{
  const input=event.currentTarget as HTMLInputElement;
  const fichier=input.files?.item(0);
  input.value='';
  if (!fichier) return;
  try {
    if (fichier.size>800000) throw new Error('La sauvegarde dépasse la taille permise.');
    const suivant=lire(await fichier.text());
    if (contenu(carnet) && !window.confirm('Remplacer le carnet affiché par la sauvegarde sélectionnée ?')) return;
    carnet=suivant;
    remplir();
    if (sauver()) message('carnet-message','Carnet JSON importé et enregistré.');
  } catch (error) {
    message('carnet-message','Import refusé. '+(error instanceof Error?error.message:'Fichier incorrect.'),'error');
  }
});
app.addEventListener('input',(event)=>{
  const e=event.target;
  if (!(e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement)) return;
  if (e.hasAttribute('data-carnet')) {
    if (e.id==='contexte') carnet.contexte=e.value as Carnet['contexte'];
    else if (e.id==='resultat') carnet.resultat=e.value as Carnet['resultat'];
    else if (e.id==='partage') carnet.partage=e.value as Carnet['partage'];
    else carnet.champs[e.id]=e.value;
    sauver();
  } else if (e instanceof HTMLInputElement && e.dataset.check) {
    carnet.checks[e.dataset.check]=e.checked;
    sauver();
  }
});
function telecharger(nom:string,data:Blob) {
  const url=URL.createObjectURL(data);
  const a=document.createElement('a');
  a.href=url;a.download=nom;
  document.body.append(a);
  a.click();a.remove();
  window.setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function vue(num:number,update=false) {
  indice=Math.max(0,Math.min(vues.length-1,num));
  slides.forEach((e,i)=>{e.hidden=i!==indice;});
  el<HTMLButtonElement>('prev').disabled=indice===0;
  el<HTMLButtonElement>('next').disabled=indice===vues.length-1;
  el<HTMLProgressElement>('vue-progress').value=indice+1;
  el('slide-num').textContent=`Vue ${indice+1} / ${vues.length}`;
  const s=vues[indice];
  el('notes-content').innerHTML=`<p>${h(s.phase)} · ${h(s.temps)}</p><ul>${s.notes.map((n)=>`<li>${h(n)}</li>`).join('')}</ul><small>Source · ${h(s.source)}</small>`;
  if (update) history.replaceState(null,'','#presentation/'+(indice+1));
}
function projection(active:boolean) {
  document.body.classList.toggle('projection-mode',active);
  const b=el('projection');
  b.setAttribute('aria-pressed',String(active));
  b.textContent=active?'Quitter la projection':'Mode projection';
}
function menu(ouvert:boolean) {
  nav.classList.toggle('open',ouvert);
  menuBouton.setAttribute('aria-expanded',String(ouvert));
}
function route(focus:boolean) {
  const [id,num]=location.hash.slice(1).split('/');
  const [r,titre]=rubriques.find(([key])=>key===id)??rubriques[0];
  const change=r!==page;
  page=r;
  app.querySelectorAll<HTMLElement>('[data-page]').forEach((e)=>{e.hidden=e.dataset.page!==r;});
  nav.querySelectorAll<HTMLElement>('[data-nav]').forEach((a)=>{
    if(a.dataset.nav===r) a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  document.body.dataset.view=r;
  document.title=titre+' · Atelier S24 | LN-IA';
  menu(false);
  if (r==='presentation') vue(/^\d+$/.test(num??'')?Number(num)-1:0);
  else projection(false);
  if (focus&&change) {
    window.scrollTo(0,0);
    el('page-'+r).querySelector<HTMLElement>('h1')?.focus({preventScroll:true});
  }
}
async function copier(i:number,b:HTMLButtonElement) {
  try {
    await navigator.clipboard.writeText(prompts[i][2]);
    b.textContent='Copié';
    message('prompt-message','Prompt '+prompts[i][0]+' copié.');
    window.setTimeout(()=>{b.textContent='Copier';},1800);
  } catch {
    const texte=el('prompt-'+i);
    texte.focus();
    window.getSelection()?.selectAllChildren(texte);
    message('prompt-message','Texte sélectionné. Copiez avec Ctrl+C ou Cmd+C.','notice');
  }
}
app.querySelector('.skip-link')?.addEventListener('click',(event)=>{event.preventDefault();el('contenu').focus();});
nav.addEventListener('click',(event)=>{
  if (event.target instanceof Element && event.target.closest<HTMLElement>('[data-nav]')?.dataset.nav===page && nav.classList.contains('open')) {
    menu(false);el('page-'+page).querySelector<HTMLElement>('h1')?.focus();
  }
});
app.addEventListener('click',(event)=>{
  if (!(event.target instanceof Element)) return;
  const b=event.target.closest('button');
  if (!b) return;
  const d=b.dataset;
  if (b.hasAttribute('data-json')) {
    telecharger('carnet-S24.json',new Blob([serialiser(carnet)],{type:'application/json;charset=utf-8'}));
  } else if (d.export) {
    const piece=pieces(carnet).find(({name})=>name===d.export);
    if (!piece) return;
    telecharger(piece.name.split('/').at(-1)!,new Blob([piece.data],{type:'text/markdown;charset=utf-8'}));
    message('export-message','Téléchargement Markdown lancé.');
  } else if (d.copy!==undefined) {
    void copier(Number(d.copy),b);
  } else if (d.demo!==undefined) {
    app.querySelectorAll('[data-demo]').forEach((e)=>e.setAttribute('aria-pressed',String(e===b)));
    app.querySelectorAll<HTMLElement>('[data-demo-panel]').forEach((e)=>{e.hidden=e.dataset.demoPanel!==d.demo;});
  } else {
    switch (b.id) {
      case 'menu':menu(!nav.classList.contains('open'));break;
      case 'prev':vue(indice-1,true);break;
      case 'next':vue(indice+1,true);break;
      case 'projection':projection(b.getAttribute('aria-pressed')!=='true');window.scrollTo(0,0);break;
      case 'save':sauver();break;
      case 'choose-import':el<HTMLInputElement>('import').click();break;
      case 'export-zip':
        telecharger('S24-Travaux-candidat.zip',createZip(pieces(carnet)));
        message('export-message','Quatre pièces Markdown téléchargées.');
        break;
    }
  }
});
window.addEventListener('hashchange',()=>route(true));
window.addEventListener('keydown',(event)=>{
  if (event.key==='Escape' && nav.classList.contains('open')) { menu(false);menuBouton.focus();return; }
  if (event.key==='Escape' && document.body.classList.contains('projection-mode')) { projection(false);el('projection').focus();return; }
  if (page!=='presentation'||event.altKey||event.metaKey||event.ctrlKey||
      (event.target instanceof Element && event.target.closest('input,textarea,select,#notes'))) return;
  const touches:Record<string,number>={ArrowLeft:indice-1,ArrowRight:indice+1,Home:0,End:vues.length-1};
  if (Object.hasOwn(touches,event.key)) {event.preventDefault();vue(touches[event.key],true);}
});

const quizForm=el<HTMLFormElement>('quiz-form');
quizForm.addEventListener('submit',(event)=>{
  event.preventDefault();
  const valeurs=new FormData(quizForm);
  let total=0;
  quiz.forEach(([,options,attendu,explication],i)=>{
    const saisie=valeurs.get('q'+i);
    const bon=saisie!==null&&Number(saisie)===attendu;
    total+=Number(bon);
    const feedback=el('feedback-'+i);
    feedback.textContent=(bon?'Correct. ':saisie===null?'Sans réponse. ':'À revoir. ')+options[attendu]+'. '+explication;
    feedback.dataset.type=bon?'ok':'notice';feedback.hidden=false;
  });
  el('score').textContent='Score · '+total+' / '+quiz.length;
  el('score').focus();
});
quizForm.addEventListener('reset',()=>{
  quizForm.querySelectorAll<HTMLElement>('.inline-feedback').forEach((e)=>{e.hidden=true;});
  el('score').textContent='';
});
monterChronometre(el('oral'));
remplir();
route(false);
