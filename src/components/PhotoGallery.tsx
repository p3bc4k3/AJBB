import React, { useState } from 'react';
import { ArrowLeft, Image as ImageIcon } from 'lucide-react';
import type { Album } from '../utils/albums';
import Lightbox from './Lightbox';
import Mots from './dojo/Mots';
import Photo from './dojo/Photo';
import Reveal from './dojo/Reveal';
import Vague from './dojo/Vague';

interface PhotoGalleryProps {
  album: Album;
  onBack: () => void;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ album, onBack }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      <section className="bg-gradient-to-b from-papier to-[var(--ciel-bas)] pt-[var(--hauteur-entete)]">
        <div className="conteneur pb-24 pt-8 sm:pb-32 lg:pb-40 lg:pt-14">
          <button type="button" onClick={onBack} className="btn btn-blanc hero-entree mb-8">
            <ArrowLeft size={20} aria-hidden="true" />
            Retour aux albums
          </button>
          <h2 className="titre-hero text-[2rem] font-bold leading-[1.1] text-encre lg:text-[3.25rem]">
            <Mots texte={album.displayName} />
          </h2>
          <p className="mt-3 flex items-center gap-2 text-lg font-medium text-encre">
            <ImageIcon size={20} aria-hidden="true" />
            {album.photos.length} photo{album.photos.length > 1 ? 's' : ''}
          </p>
        </div>
      </section>

      <section className="section bg-surface">
        <Vague forme={1} className="text-surface" />
        <div className="conteneur grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {album.photos.map((photo, index) => (
            <Reveal key={photo.src} rang={index % 4} effet="grandit">
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="zoom block aspect-square w-full overflow-hidden rounded-[24px] bg-[var(--creme)] shadow-[var(--ombre)] lg:rounded-[32px]"
              >
                <Photo
                  src={photo.vignette}
                  onError={(event) => {
                    if (!event.currentTarget.src.endsWith(encodeURI(photo.src))) event.currentTarget.src = photo.src;
                  }}
                  alt={photo.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {selectedIndex !== null && (
        <Lightbox
          images={album.photos.map((photo) => photo.grande)}
          currentIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onNavigate={setSelectedIndex}
        />
      )}
    </>
  );
};

export default PhotoGallery;
