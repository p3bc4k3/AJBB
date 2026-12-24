import React from 'react';
import { Album } from '../../utils/albums';
import Photo from './Photo';

/** Couverture d'album : vignette légère si elle existe, sinon la photo d'origine. */
const Couverture = ({ album }: { album: Album }) => (
  <Photo
    src={`/img/covers/${album.id}.webp`}
    onError={(event) => {
      event.currentTarget.onerror = null;
      event.currentTarget.src = album.coverPhoto;
    }}
    alt={album.displayName}
    loading="lazy"
    className="h-full w-full object-cover"
  />
);

export default Couverture;
