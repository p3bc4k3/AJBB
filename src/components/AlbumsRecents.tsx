import React from 'react';
import { Link } from 'react-router-dom';
import albumsResume from 'virtual:albums-resume';
import TitreSection from './dojo/TitreSection';
import Vague from './dojo/Vague';
import Couverture from './dojo/Couverture';
import Reveal from './dojo/Reveal';

const albums = albumsResume.slice(0, 4).map(({ couverture, ...album }) => ({
  ...album,
  coverPhoto: `/img/picture/${album.id}/${couverture}`,
}));

const AlbumsRecents = () => (
  <section className="section bg-surface">
    <Vague className="text-surface" />
    <div className="conteneur">
      <TitreSection titre="Photos & Actualités" intro="Revivez les meilleurs moments du club en images">
        <Link to="/photos" className="btn btn-doux self-start lg:self-auto">
          Photos & Actualités
        </Link>
      </TitreSection>

      <Reveal className="suite grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 lg:gap-6">
        {albums.map((album) => (
          <Link key={album.id} to={`/photos?album=${encodeURIComponent(album.id)}`} className="zoom group block">
            <div className="aspect-square overflow-hidden rounded-[28px] bg-[var(--creme)] shadow-[var(--ombre)] lg:rounded-[40px]">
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
