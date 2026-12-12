import { trame } from './pedagogie.ts';

export const formatTemps = (secondes: number) =>
  Math.floor(secondes/60) + ':' + String(secondes%60).padStart(2,'0');

export function monterChronometre(zone: HTMLElement) {
  const temps = zone.querySelector<HTMLOutputElement>('[data-temps]')!;
  const phase = zone.querySelector<HTMLElement>('[data-phase]')!;
  const barre = zone.querySelector<HTMLProgressElement>('progress')!;
  const bascule = zone.querySelector<HTMLButtonElement>('[data-bascule]')!;
  let ecoule = 0;
  let depuis: number | null = null;
  let timer: number | null = null;

  const valeur = () => Math.min(180000,ecoule+(depuis===null?0:performance.now()-depuis));
  function arreter() {
    ecoule = valeur();
    depuis = null;
    if (timer!==null) window.clearInterval(timer);
    timer = null;
  }
  function afficher() {
    const secondes = Math.floor(valeur()/1000);
    if (secondes===180 && depuis!==null) arreter();
    temps.textContent=formatTemps(secondes)+' / 3:00';
    barre.value=secondes;
    bascule.disabled=secondes===180;
    bascule.textContent=depuis!==null?'Mettre en pause':secondes===0?'Démarrer':'Reprendre';
    const actuelle=trame.find(([debut,fin])=>secondes>=debut&&secondes<fin);
    const texte=actuelle ? actuelle[2]+' · '+actuelle[3] : 'Temps écoulé · préparez votre réponse à une question.';
    if (phase.textContent!==texte) phase.textContent=texte;
  }
  bascule.addEventListener('click',()=>{
    if (depuis!==null) arreter();
    else if (ecoule<180000) {
      depuis=performance.now();
      timer=window.setInterval(afficher,200);
    }
    afficher();
  });
  zone.querySelector('[data-reinitialiser]')?.addEventListener('click',()=>{
    arreter();
    ecoule=0;
    afficher();
  });
  afficher();
}
