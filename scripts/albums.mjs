import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DOSSIER = 'public/img/picture';
// Au-delà, une version allégée est servie en plein écran.
const POIDS_MAX = 500 * 1024;

const nomAffiche = (dossier) =>
  dossier
    .split('-')
    .map((mot) => mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase())
    .join(' ');

/** Un album par sous-dossier de public/img/picture, avec ses photos triées. */
export const lireAlbums = (racine) =>
  readdirSync(join(racine, DOSSIER), { withFileTypes: true })
    .filter((entree) => entree.isDirectory())
    .map(({ name: id }) => {
      const dossier = join(racine, DOSSIER, id);
      const photos = readdirSync(dossier)
        .filter((fichier) => /\.(jpg|jpeg|png|webp)$/.test(fichier))
        .sort((a, b) => a.localeCompare(b, 'fr'));
      const lourdes = photos.filter((fichier) => statSync(join(dossier, fichier)).size > POIDS_MAX);
      return { id, displayName: nomAffiche(id), photos, lourdes };
    })
    .filter(({ photos }) => photos.length > 0)
    .sort((a, b) => b.id.localeCompare(a.id, 'fr'));

const COMPLET = 'virtual:albums';
const RESUME = 'virtual:albums-resume';

/**
 * `virtual:albums` : toutes les photos, pour la page Photos.
 * `virtual:albums-resume` : noms et couvertures seulement, pour l'accueil.
 */
export const pluginAlbums = () => {
  let racine = process.cwd();
  return {
    name: 'albums',
    configResolved(config) {
      racine = config.root;
    },
    resolveId: (id) => (id === COMPLET || id === RESUME ? `\0${id}` : undefined),
    load(id) {
      if (id === `\0${COMPLET}`) return `export default ${JSON.stringify(lireAlbums(racine))}`;
      if (id === `\0${RESUME}`) {
        const resume = lireAlbums(racine).map(({ id, displayName, photos }) => ({ id, displayName, couverture: photos[0] }));
        return `export default ${JSON.stringify(resume)}`;
      }
    },
  };
};
