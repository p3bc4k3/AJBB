import React, { useRef, useState } from 'react';
import { Navigation } from 'lucide-react';
import Lightbox from './Lightbox';
import TitreSection from './dojo/TitreSection';
import Photo from './dojo/Photo';
import Reveal from './dojo/Reveal';
import Vague from './dojo/Vague';
import { VueCanal, VueVignes } from './dojo/Biterrois';

// Délai (ms) avant agrandissement : survol prolongé à la souris ou appui
// long au doigt sur mobile.
const ZOOM_PRESS_DELAY = 1200;

interface LocationPhoto {
  src: string;
  srcSet?: string;
  alt: string;
}

interface LocationInfo {
  name: string;
  address: string;
  googleMapsUrl: string;
  photos?: LocationPhoto[];
  /** Dessin affiché tant que le lieu n'a pas de photo. */
  illustration?: React.ReactNode;
}

const Locations = () => {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const pressTimer = useRef<number | null>(null);

  const clearPress = () => {
    if (pressTimer.current !== null) {
      window.clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  const startPress = (photos: LocationPhoto[], index: number) => {
    clearPress();
    pressTimer.current = window.setTimeout(() => {
      setLightbox({ images: photos.map((photo) => photo.src), index });
    }, ZOOM_PRESS_DELAY);
  };

  const locations: LocationInfo[] = [
    {
      name: "Villeneuve-lès-Béziers",
      address: "Chem. Saint-Michel\n34420 Villeneuve-lès-Béziers",
      googleMapsUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8",
      illustration: <VueCanal />
    },
    {
      name: "Thézan-lès-Béziers",
      address: "Rue Antoine de Saint-Exupéry\n34490 Thézan-lès-Béziers",
      googleMapsUrl: "https://maps.app.goo.gl/43a6zSveVgwm777i9",
      photos: [
        {
          src: "/img/locations/thezan-les-beziers/dojo-thezan-les-beziers-exterieur.webp",
          srcSet: "/img/locations/thezan-les-beziers/dojo-thezan-les-beziers-exterieur-960.webp 960w, /img/locations/thezan-les-beziers/dojo-thezan-les-beziers-exterieur.webp 2000w",
          alt: "Extérieur du dojo de judo de l'AJBB à Thézan-lès-Béziers"
        },
        {
          src: "/img/locations/thezan-les-beziers/dojo-thezan-les-beziers-tatami.webp",
          srcSet: "/img/locations/thezan-les-beziers/dojo-thezan-les-beziers-tatami-640.webp 640w, /img/locations/thezan-les-beziers/dojo-thezan-les-beziers-tatami.webp 2000w",
          alt: "Tatami du dojo de judo de l'AJBB à Thézan-lès-Béziers"
        },
        {
          src: "/img/locations/thezan-les-beziers/dojo-thezan-les-beziers-entree.webp",
          srcSet: "/img/locations/thezan-les-beziers/dojo-thezan-les-beziers-entree-640.webp 640w, /img/locations/thezan-les-beziers/dojo-thezan-les-beziers-entree.webp 1500w",
          alt: "Accueil et entrée du dojo de judo de l'AJBB à Thézan-lès-Béziers"
        }
      ]
    },
    {
      name: "Sauvian",
      address: "26 Rue des Tulipes\n34410 Sauvian",
      googleMapsUrl: "https://maps.app.goo.gl/3cPcEGXFb8XW63sVA",
      illustration: <VueVignes />
    }
  ];

  return (
    <>
    <section id="lieux" className="section bg-surface">
      <Vague className="text-surface" />
      <div className="conteneur">
        <TitreSection titre="Nos lieux d'entraînement" intro="Trois dojos pour vous accueillir" />

        <div className="grid gap-5 md:grid-cols-3 lg:gap-7">
          {locations.map((location, index) => (
            <Reveal key={location.name} rang={index * 1.5} effet="grandit">
              <div className="carte flex h-full flex-col overflow-hidden">
                {location.photos ? (
                  <div className="grid aspect-[2/1] grid-cols-3 md:aspect-[3/2] grid-rows-2 gap-1.5 bg-surface">
                    {location.photos.map((photo, photoIndex) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => {
                          clearPress();
                          setLightbox({ images: location.photos!.map(({ src }) => src), index: photoIndex });
                        }}
                        onMouseEnter={() => startPress(location.photos!, photoIndex)}
                        onMouseLeave={clearPress}
                        onTouchStart={() => startPress(location.photos!, photoIndex)}
                        onTouchEnd={clearPress}
                        onTouchCancel={clearPress}
                        onContextMenu={(e) => e.preventDefault()}
                        className={`zoom relative cursor-zoom-in select-none overflow-hidden focus-visible:!outline-offset-[-6px] ${
                          photoIndex === 0 ? 'col-span-2 row-span-2' : ''
                        }`}
                      >
                        <Photo
                          src={photo.src}
                          srcSet={photo.srcSet}
                          sizes={photoIndex === 0 ? '(min-width: 768px) 360px, 67vw' : '(min-width: 768px) 170px, 40vw'}
                          alt={photo.alt}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  location.illustration
                )}

                <div className="flex grow flex-col items-start p-6 md:max-lg:p-5 lg:p-8">
                  <h3 className="titre-carte">{location.name}</h3>
                  <p className="mb-4 mt-1 whitespace-pre-line">{location.address}</p>
                  <a
                    href={location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`S'y rendre : ${location.name}`}
                    className="btn mt-auto"
                  >
                    <Navigation size={18} aria-hidden="true" />
                    S'y rendre
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {lightbox && (
      <Lightbox
        images={lightbox.images}
        currentIndex={lightbox.index}
        onClose={() => setLightbox(null)}
        onNavigate={(navIndex) => setLightbox({ ...lightbox, index: navIndex })}
      />
    )}
    </>
  );
};

export default Locations;
