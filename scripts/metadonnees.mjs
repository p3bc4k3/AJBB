// Après le build : retire des photos publiées les informations cachées (position GPS,
// numéro de série de l'appareil, auteur, date). L'image n'est pas recompressée.
// À la main, sur des photos précises : node scripts/metadonnees.mjs photo.webp …
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** Sens de la photo (1 à 8), à garder : sans lui, une photo de téléphone s'affiche couchée. */
const orientation = (tiff) => {
  const petit = tiff.toString('latin1', 0, 2) === 'II';
  const u16 = (o) => (petit ? tiff.readUInt16LE(o) : tiff.readUInt16BE(o));
  const u32 = (o) => (petit ? tiff.readUInt32LE(o) : tiff.readUInt32BE(o));
  try {
    const debut = u32(4);
    for (let i = 0; i < u16(debut); i++) {
      const o = debut + 2 + i * 12;
      if (u16(o) === 0x0112) return u16(o + 8);
    }
  } catch {
    // EXIF illisible : rien à garder.
  }
  return 1;
};

/** EXIF réduit au sens de la photo, ou rien si elle est déjà droite. */
const exifMinimal = (tiff) => {
  const sens = orientation(tiff);
  if (sens < 2 || sens > 8) return null;
  const exif = Buffer.from('49492a00080000000100120103000100000000000000' + '00000000', 'hex');
  exif.writeUInt16LE(sens, 18);
  return exif;
};

const EXIF = Buffer.from('Exif\0\0', 'latin1');

const jpeg = (image) => {
  const morceaux = [image.subarray(0, 2)];
  let o = 2;
  while (image[o] === 0xff && image[o + 1] !== 0xda) {
    const marque = image[o + 1];
    if (marque === 0xff) {
      o += 1;
      continue;
    }
    const fin = o + 2 + image.readUInt16BE(o + 2);
    const segment = image.subarray(o, fin);
    if (marque === 0xe1) {
      const exif = segment.subarray(4, 10).equals(EXIF) && exifMinimal(segment.subarray(10));
      if (exif) {
        const entete = Buffer.from([0xff, 0xe1, 0, 0]);
        entete.writeUInt16BE(2 + EXIF.length + exif.length, 2);
        morceaux.push(entete, EXIF, exif);
      }
    } else if (marque !== 0xed && marque !== 0xfe) {
      morceaux.push(segment);
    }
    o = fin;
  }
  morceaux.push(image.subarray(o));
  return Buffer.concat(morceaux);
};

const webp = (image) => {
  const blocs = [];
  let garde = false;
  for (let o = 12; o + 8 <= image.length; ) {
    const type = image.toString('latin1', o, o + 4);
    const taille = image.readUInt32LE(o + 4);
    const fin = o + 8 + taille + (taille % 2);
    if (type === 'EXIF') {
      const donnees = image.subarray(o + 8, o + 8 + taille);
      const exif = exifMinimal(donnees.subarray(0, 6).equals(EXIF) ? donnees.subarray(6) : donnees);
      if (exif) {
        const entete = Buffer.from('EXIF\0\0\0\0', 'latin1');
        entete.writeUInt32LE(exif.length, 4);
        blocs.push(entete, exif);
        garde = true;
      }
    } else if (type !== 'XMP ') {
      blocs.push(Buffer.from(image.subarray(o, fin)));
    }
    o = fin;
  }
  // Le premier bloc annonce ceux qui suivent : EXIF (0x08) et XMP (0x04).
  if (blocs[0]?.toString('latin1', 0, 4) === 'VP8X') blocs[0][8] = (blocs[0][8] & ~0x0c) | (garde ? 0x08 : 0);
  const corps = Buffer.concat(blocs);
  const entete = Buffer.from(image.subarray(0, 12));
  entete.writeUInt32LE(corps.length + 4, 4);
  return Buffer.concat([entete, corps]);
};

const png = (image) => {
  const blocs = [image.subarray(0, 8)];
  for (let o = 8; o + 12 <= image.length; ) {
    const fin = o + 12 + image.readUInt32BE(o);
    if (!['eXIf', 'tEXt', 'zTXt', 'iTXt', 'tIME'].includes(image.toString('latin1', o + 4, o + 8))) {
      blocs.push(image.subarray(o, fin));
    }
    o = fin;
  }
  return Buffer.concat(blocs);
};

export const nettoyer = (image) => {
  if (image[0] === 0xff && image[1] === 0xd8) return jpeg(image);
  if (image.toString('latin1', 0, 4) === 'RIFF' && image.toString('latin1', 8, 12) === 'WEBP') return webp(image);
  if (image.toString('latin1', 1, 4) === 'PNG') return png(image);
  return image;
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  let fichiers = process.argv.slice(2);
  if (fichiers.length === 0) {
    fichiers = (await readdir('dist/img', { recursive: true }))
      .filter((nom) => /\.(jpe?g|png|webp)$/i.test(nom))
      .map((nom) => join('dist/img', nom));
  }
  let nettoyees = 0;
  for (const fichier of fichiers) {
    const image = await readFile(fichier);
    const propre = nettoyer(image);
    if (propre.length !== image.length) {
      await writeFile(fichier, propre);
      nettoyees += 1;
    }
  }
  console.log(`${nettoyees} photos nettoyées de leurs informations cachées`);
}
