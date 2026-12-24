// Après le build : vignettes de la galerie et versions allégées des photos
// lourdes. Les originaux de public/img/picture ne sont pas modifiés.
import { mkdir } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { lireAlbums } from './albums.mjs';

const racine = process.cwd();
const taches = [];

for (const { id, photos, lourdes } of lireAlbums(racine)) {
  const source = (fichier) => join(racine, 'public/img/picture', id, fichier);
  const sortie = (dossier, fichier) => join(racine, 'dist/img', dossier, id, `${fichier}.webp`);
  await mkdir(join(racine, 'dist/img/vignettes', id), { recursive: true });
  await mkdir(join(racine, 'dist/img/grandes', id), { recursive: true });

  for (const fichier of photos) {
    taches.push(() =>
      sharp(source(fichier)).rotate().resize(480, 480, { fit: 'cover' }).webp({ quality: 72 }).toFile(sortie('vignettes', fichier))
    );
  }
  for (const fichier of lourdes) {
    taches.push(() =>
      sharp(source(fichier))
        .rotate()
        .resize(1920, 1920, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(sortie('grandes', fichier))
    );
  }
}

const total = taches.length;
await Promise.all(
  Array.from({ length: availableParallelism() }, async () => {
    for (let tache = taches.pop(); tache; tache = taches.pop()) await tache();
  })
);
console.log(`${total} images de galerie préparées`);
