import React from 'react';
import { Link } from 'react-router-dom';
import { loadAlbums } from '../utils/albums';
import TitreSection from './dojo/TitreSection';
import Vague from './dojo/Vague';
import Couverture from './dojo/Couverture';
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

      {/* Rangée à faire glisser sur mobile. */}
      <Reveal className="suite -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:gap-6">
        {albums.map((album) => (
          <Link key={album.id} to="/photos" className="zoom group block w-[62%] shrink-0 snap-start sm:w-auto">
            <div className="aspect-square overflow-hidden rounded-[28px] bg-[#fdf0c8] shadow-[var(--ombre)] lg:rounded-[40px]">
              <Couverture album={album} />
            </div>
            <h3 className="mt-4 font-bold leading-snug text-encre transition-colors duration-200 group-hover:text-or-fonce">
              {album.displayName}
            </h3>
          </Link>
        ))}
      </Reveal>
    </div>
  </section>
);

export default AlbumsRecents;
