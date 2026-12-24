import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { loadAlbums } from '../utils/albums';
import TitreSection from './dojo/TitreSection';
import Vague from './dojo/Vague';
import Photo from './dojo/Photo';
import Reveal from './dojo/Reveal';

const albums = loadAlbums().slice(0, 4);

const AlbumsRecents = () => (
  <section className="section bg-surface">
    <Vague className="text-surface" />
    <div className="conteneur">
      <TitreSection titre="Photos & Actualités" intro="Revivez les meilleurs moments du club en images">
        <Link to="/photos" className="btn btn-doux self-start lg:self-auto">
          Photos & Actualités
        </Link>
      </TitreSection>

      <div data-defile className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-5">
        {albums.map((album, index) => (
          <Reveal key={album.id} rang={index * 1.4} effet="grandit" className={index % 2 ? 'mt-8 lg:mt-14' : ''}>
            <Link to="/photos" className={`flotte zoom group block ${index % 2 ? 'flotte-inverse' : ''}`}>
              <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-[#fdf0c8] shadow-[var(--ombre)] lg:rounded-[40px]">
                {/* Vignette légère si elle existe, sinon la photo d'origine de l'album */}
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
              </div>
              <h3 className="titre-carte mt-4 transition-colors duration-200 group-hover:text-or-fonce">{album.displayName}</h3>
              <p className="mt-1 flex items-center gap-2 text-base">
                <ImageIcon size={16} aria-hidden="true" />
                {album.photos.length} photo{album.photos.length > 1 ? 's' : ''}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default AlbumsRecents;
