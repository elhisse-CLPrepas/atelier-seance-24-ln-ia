import { controles, etapes, jalons } from './pedagogie.ts';

export type Champ = readonly [string, string, number];
export const contextes = ['Copie de mon projet','Démonstration observée','Cas fictif rejoué'] as const;
export const resultats = ['NON TESTÉ','ÉCHEC','RÉUSSI'] as const;
export const partages = ['À COMPLÉTER','NON RÉALISÉ','NON APPLICABLE','RÉALISÉ AVEC AUTORISATION'] as const;
export const cadre: readonly Champ[] = [
  ['projet','Nom ou alias du projet',180], ['racine','Racine relative ou alias',260], ['besoin','Besoin et changement-test',1300],
  ['perimetre','Fichiers autorisés et fichiers à préserver',1400], ['critere','Test prévu et résultat attendu',1500],
  ['risque','Risque et retour prévu',1200],
];
export const execution: readonly Champ[] = [
  ['actions','Actions ou commandes réellement exécutées',2400], ['observe','Résultat réellement observé',1800],
  ['diff','Fichiers contrôlés et revue de l’index',1400], ['commit','Identifiant et message du commit, s’il existe',950],
  ['correction','Difficulté, correction et amélioration du workflow',1600], ['securite','Données exclues et contrôles de sécurité',1500],
  ['publication','Adresse vérifiée et preuve de publication si applicable',1200],
];
export const documentation: readonly Champ[] = [
  ['objectif','Objectif et livrable principal',1000], ['public','Public prévu',390], ['structure','Structure réelle des dossiers',1700],
  ['prerequis','Prérequis et utilisation vérifiée',1900], ['limites','Limites et éléments à confirmer',1400],
  ['initial','Situation initiale',1200], ['progres','Progression observée',1200], ['suite','Prochaine action pour le Module 07',1200],
];
export const champsEtapes: readonly Champ[] = etapes.flatMap(([id, titre]) => [
  [id+'-entree','Entrée · '+titre,430],
  [id+'-action','Action humaine et assistance · '+titre,900],
  [id+'-sortie','Sortie et preuve · '+titre,550],
  [id+'-controle','Contrôle ou décision · '+titre,650],
] as Champ[]);
export const champsPreuves: readonly Champ[] = jalons.flatMap(([n]) => [
  ['s'+n+'-ref','Référence et livrable S'+n,410],
  ['s'+n+'-fait','Action et résultat observé S'+n,900],
] as Champ[]);
export const decision: Champ = ['decision','Décision du pilote',1200];
export const champs = [...cadre, ...execution, ...documentation, ...champsEtapes, ...champsPreuves, decision];
export const chemins = {
  workflow:'06-workflows/workflow-production-v1.md',
  readme:'06-workflows/README-projet.md',
  preuve:'07-portfolio/preuve-24-documentation.md',
  global:'07-portfolio/preuves-module-06.md',
} as const;

type Valeur<T extends readonly string[]> = T[number];
export interface Carnet {
  champs: Record<string,string>;
  contexte: '' | Valeur<typeof contextes>;
  resultat: Valeur<typeof resultats>;
  partage: Valeur<typeof partages>;
  checks: Record<string,boolean>;
}
const schema = 'ln-ia-s24-carnet';
export const nouveau = (): Carnet => ({
  champs:Object.fromEntries(champs.map(([id]) => [id,''])),
  contexte:'', resultat:'NON TESTÉ', partage:'À COMPLÉTER',
  checks:Object.fromEntries(controles.map(([id]) => [id,false])),
});
export const serialiser = (carnet: Carnet): string => JSON.stringify({schema,version:1,carnet},null,2);

const cles = (value: unknown, keys: readonly string[]): value is Record<string,unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every((key)=>Object.hasOwn(value,key));

export function lire(texte: string): Carnet {
  let objet: unknown;
  try { objet = JSON.parse(texte.replace(/^\uFEFF/,'')); }
  catch { throw new Error('Le fichier ne contient pas de JSON lisible.'); }
  if (!cles(objet,['schema','version','carnet']) || objet.schema!==schema || objet.version!==1) {
    throw new Error('Utilisez une sauvegarde de carnet S24 de version 1.');
  }
  const c=objet.carnet;
  if (!cles(c,['champs','contexte','resultat','partage','checks']) ||
      !['',...contextes].includes(String(c.contexte)) || !resultats.some((v)=>v===c.resultat) ||
      !partages.some((v)=>v===c.partage) || !cles(c.champs,champs.map(([key])=>key)) ||
      !cles(c.checks,controles.map(([key])=>key))) throw new Error('Structure du carnet incorrecte.');
  if (typeof c.contexte !== 'string') throw new Error('Contexte du carnet invalide.');
  for (const [id,label,max] of champs) {
    const valeur=c.champs[id];
    if (typeof valeur !== 'string' || valeur.length>max) throw new Error('Champ invalide · '+label);
  }
  if (Object.values(c.checks).some((valeur)=>typeof valeur!=='boolean')) throw new Error('Checklist invalide.');
  return c as unknown as Carnet;
}
export const contenu = (c: Carnet): boolean => Boolean(c.contexte) || c.resultat !== 'NON TESTÉ' ||
  c.partage !== 'À COMPLÉTER' || Object.values(c.champs).some((v)=>v.trim()) || Object.values(c.checks).some(Boolean);

const sec = (titre: string, valeur: string) => '## '+titre+'\n\n'+txt(valeur);
function txt(valeur: string): string {
  const car: Record<string,string>={'&':'&amp;','<':'&lt;','>':'&gt;'};
  return (valeur.trim()||'À compléter').replace(/[&<>]/g,(v)=>car[v]);
}
function tableau(head: readonly string[], rows: string[][]): string {
  return [head,head.map(()=> '---'),...rows].map((row)=>'| '+row.map((v)=>txt(v)
    .replace(/\\/g,'\\\\').replace(/\|/g,'\\|').replace(/\r?\n/g,' / ')).join(' | ')+' |').join('\n');
}
export function pieces(carnet: Carnet) {
  const c=carnet.champs;
  const enTete='Challenge 100 Jours · LN-IA · S24 · Brouillon à relire\n\nProjet · '+txt(c.projet)+'\n\nContexte · '+txt(carnet.contexte);
  const doc=(name:string,titre:string,sections:string[])=>({name,data:['# '+titre,enTete,...sections].join('\n\n')+'\n'});
  const workflow=doc(chemins.workflow,'Workflow de production V1',[
    sec('Besoin',c.besoin),sec('Périmètre et retour prévu',c.perimetre+'\n'+c.risque),
    tableau(['Étape','Entrée','Action','Sortie et preuve','Contrôle'],etapes.map(([id,label])=>[
      label,c[id+'-entree'],c[id+'-action'],c[id+'-sortie'],c[id+'-controle']])),
    sec('Difficulté, correction et évolution envisagée',c.correction),
  ]);
  const readme=doc(chemins.readme,'README du projet',[
    sec('Objectif et livrable',c.objectif),sec('Public',c.public),sec('Racine et structure',c.racine+'\n'+c.structure),
    sec('Prérequis et lancement',c.prerequis),sec('Tests et résultats constatés',c.observe),
    sec('Versionnement',c.commit),sec('Sécurité et données',c.securite),sec('Limites et éléments à confirmer',c.limites),
    sec('État de publication',carnet.partage+'\n'+c.publication),sec('Prochaine action',c.suite),
  ]);
  const preuve=doc(chemins.preuve,'Preuve 24 · Workflow et documentation',[
    sec('Changement-test',c.besoin),'[Workflow V1](../06-workflows/workflow-production-v1.md) · [README du projet](../06-workflows/README-projet.md)',
    sec('Actions et commandes effectuées',c.actions),
    tableau(['Attendu','Observé','Statut déclaré'],[[c.critere,c.observe,carnet.resultat]]),
    sec('Sélection et revue du diff',c.diff),sec('Commit',c.commit),sec('Correction et évolution du workflow',c.correction),
    sec('Données protégées',c.securite),sec('Limites et statut distant',c.limites+'\n'+carnet.partage+'\n'+c.publication),
    sec('Décision humaine',c.decision),sec('Prochaine action',c.suite),
  ]);
  const global=doc(chemins.global,'Preuves du Module 06',[
    sec('Situation initiale',c.initial),
    tableau(['Séance','Compétence','Pièce ou référence','Action et résultat'],jalons.map(([n,label])=>[
      'S'+n,label,c['s'+n+'-ref'],c['s'+n+'-fait']])),
    '[Preuve 24 du carnet](preuve-24-documentation.md)',
    sec('Progression observée',c.progres),sec('Point à renforcer et suite vers le Module 07',c.suite),
    '## Relecture\n\n'+controles.map(([id,label])=>'- ['+(carnet.checks[id]?'x':' ')+'] '+label).join('\n'),
    sec('Décision humaine',c.decision),
  ]);
  return [workflow,readme,preuve,global];
}
