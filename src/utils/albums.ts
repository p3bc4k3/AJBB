import albumsDuDossier from 'virtual:albums';

export interface Photo {
  /** Photo d'origine. */
  src: string;
  /** Petite image carrée de la galerie, créée au build (voir scripts/vignettes.mjs). */
  vignette: string;
  /** Image du plein écran : l'original, ou sa version allégée s'il est lourd. */
  grande: string;
  name: string;
}

export interface Album {
  id: string;
  displayName: string;
  photos: Photo[];
  coverPhoto: string;
}

export const albums: Album[] = albumsDuDossier.map(({ id, displayName, photos, lourdes }) => ({
  id,
  displayName,
  photos: photos.map((fichier) => {
    const src = `/img/picture/${id}/${fichier}`;
    return {
      src,
      vignette: `/img/vignettes/${id}/${fichier}.webp`,
      grande: import.meta.env.PROD && lourdes.includes(fichier) ? `/img/grandes/${id}/${fichier}.webp` : src,
      name: fichier.replace(/\.[^.]+$/, ''),
    };
  }),
  coverPhoto: `/img/picture/${id}/${photos[0]}`,
}));
