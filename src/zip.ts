// Format ZIP sans compression, adapté de l’atelier S20.
const encodeur = new TextEncoder();
const drapeauUtf8 = 0x0800;
const dateDos = 33; // 1er janvier 1980

const tableCrc = Uint32Array.from({ length: 256 }, (_, valeur) => {
  for (let bit = 0; bit < 8; bit++) {
    valeur = valeur & 1 ? 0xedb88320 ^ (valeur >>> 1) : valeur >>> 1;
  }
  return valeur;
});

function crc32(contenu: Uint8Array) {
  let somme = 0xffffffff;
  for (const octet of contenu) somme = tableCrc[(somme ^ octet) & 255] ^ (somme >>> 8);
  return (somme ^ 0xffffffff) >>> 0;
}

export function createZip(entrees: readonly { name: string; data: string | Uint8Array }[]) {
  const fichiers: BlobPart[] = [];
  const repertoireCentral: BlobPart[] = [];
  const dejaVu = new Set();
  let pos = 0;
  let tailleRepertoire = 0;

  for (const { name, data } of entrees) {
    if (!name || name.includes('\\') || name.split('/').some((partie) => !partie || partie === '.' || partie === '..') || dejaVu.has(name)) {
      throw new Error('Nom de fichier invalide dans le ZIP.');
    }
    dejaVu.add(name);
    const nom = encodeur.encode(name);
    const octets = typeof data === 'string' ? encodeur.encode(data) : new Uint8Array(data);
    const crc = crc32(octets);

    const enTete = new Uint8Array(30 + nom.length);
    const local = new DataView(enTete.buffer);
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, drapeauUtf8, true);
    local.setUint16(12, dateDos, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, octets.length, true);
    local.setUint32(22, octets.length, true);
    local.setUint16(26, nom.length, true);
    enTete.set(nom, 30);
    fichiers.push(enTete, octets);

    const entree = new Uint8Array(46 + nom.length);
    const centrale = new DataView(entree.buffer);
    centrale.setUint32(0, 0x02014b50, true);
    centrale.setUint16(4, 20, true);
    centrale.setUint16(6, 20, true);
    centrale.setUint16(8, drapeauUtf8, true);
    centrale.setUint16(14, dateDos, true);
    centrale.setUint32(16, crc, true);
    centrale.setUint32(20, octets.length, true);
    centrale.setUint32(24, octets.length, true);
    centrale.setUint16(28, nom.length, true);
    centrale.setUint32(42, pos, true);
    entree.set(nom, 46);
    repertoireCentral.push(entree);
    tailleRepertoire += entree.length;
    pos += enTete.length + octets.length;
  }

  const fin = new Uint8Array(22);
  const vue = new DataView(fin.buffer);
  vue.setUint32(0, 0x06054b50, true);
  vue.setUint16(8, entrees.length, true);
  vue.setUint16(10, entrees.length, true);
  vue.setUint32(12, tailleRepertoire, true);
  vue.setUint32(16, pos, true);
  return new Blob([...fichiers, ...repertoireCentral, fin], { type: 'application/zip' });
}
