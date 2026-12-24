import React, { useState, useEffect } from 'react';
import { Camera, Image as ImageIcon, Newspaper } from 'lucide-react';
import PageDojo from '../components/dojo/PageDojo';
import Banniere from '../components/dojo/Banniere';
import { SoleilAttente } from '../components/dojo/Cadre';
import Choix from '../components/dojo/Choix';
import Couverture from '../components/dojo/Couverture';
import Note from '../components/dojo/Note';
import Reveal from '../components/dojo/Reveal';
import Vague from '../components/dojo/Vague';
import AppelInscription from '../components/AppelInscription';
import PhotoGallery from '../components/PhotoGallery';
import Videos from '../components/Videos';
import { loadAlbums, Album } from '../utils/albums';

type Onglet = 'photos' | 'actualites';

const ONGLETS: { cle: Onglet; label: string; icone: React.ReactNode }[] = [
  { cle: 'photos', label: 'Photos', icone: <ImageIcon size={18} aria-hidden="true" /> },
  { cle: 'actualites', label: 'Actualités', icone: <Newspaper size={18} aria-hidden="true" /> },
];

const LienReseau = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-bold text-encre underline decoration-or decoration-2 underline-offset-4 [overflow-wrap:anywhere] hover:text-or-fonce"
  >
    {children}
  </a>
);

const Photos = () => {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Onglet>('photos');

  useEffect(() => {
    try {
      const loadedAlbums = loadAlbums();
      setAlbums(loadedAlbums);
    } catch (error) {
      console.error('Erreur lors du chargement des albums:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const ouvrirAlbum = (album: Album | null) => {
    setSelectedAlbum(album);
    window.scrollTo(0, 0);
  };

  if (selectedAlbum) {
    return (
      <PageDojo key={selectedAlbum.id}>
        <PhotoGallery album={selectedAlbum} onBack={() => ouvrirAlbum(null)} />
      </PageDojo>
    );
  }

  return (
    <PageDojo key="albums">
      <Banniere titre="Photos & Actualités" intro="Revivez les meilleurs moments du club en images" decor="pagode" />

      <section className="section bg-surface">
        <Vague className="text-surface" />
        <div className="conteneur">
          <Choix options={ONGLETS} valeur={activeTab} onChange={setActiveTab} className="mx-auto mb-12 lg:mb-16" />

          <div key={activeTab} className="arrivee">
            {activeTab === 'actualites' ? (
              <>
                <Videos />
                <Note icone={<Newspaper size={26} aria-hidden="true" />} className="mt-14">
                  <h4 className="titre-carte mb-2">Suivez-nous</h4>
                  <p>
                    Retrouvez toute notre actualité sur{' '}
                    <LienReseau href="https://www.facebook.com/groups/226073905995315">Facebook</LienReseau>, TikTok{' '}
                    <LienReseau href="https://www.tiktok.com/@ajbb707">@ajbb707</LienReseau> et Instagram{' '}
                    <LienReseau href="https://www.instagram.com/alliance_judo_bassin_biterrois/">
                      @alliance_judo_bassin_biterrois
                    </LienReseau>
                    .
                  </p>
                </Note>
              </>
            ) : loading ? (
              <div className="py-12 text-center">
                <div className="flex justify-center">
                  <SoleilAttente />
                </div>
                <p className="mt-4">Chargement des albums...</p>
              </div>
            ) : albums.length === 0 ? (
              <div className="mx-auto max-w-xl py-12 text-center">
                <span className="pastille mx-auto mb-6">
                  <ImageIcon size={28} aria-hidden="true" />
                </span>
                <h3 className="titre-carte mb-2">Aucun album disponible</h3>
                <p>Les photos seront bientôt disponibles. Revenez plus tard pour découvrir nos albums.</p>
              </div>
            ) : (
              <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2">
                {albums.map((album, index) => (
                  <Reveal key={album.id} rang={index % 2} effet="grandit">
                    <div className="zoom group relative cursor-pointer" onClick={() => ouvrirAlbum(album)}>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-[var(--creme)] shadow-[var(--ombre)] lg:rounded-[48px]">
                        <Couverture album={album} />
                      </div>
                      <h3 className="titre-carte mt-5 transition-colors duration-200 group-hover:text-or-fonce">
                        {/* Le bouton couvre toute la vignette pour le clavier et les lecteurs d'écran. */}
                        <button type="button" className="text-left after:absolute after:inset-0">{album.displayName}</button>
                      </h3>
                      <p className="mt-1 flex items-center gap-2">
                        <ImageIcon size={18} aria-hidden="true" />
                        {album.photos.length} photo{album.photos.length > 1 ? 's' : ''}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          {activeTab === 'photos' && (
            <Note icone={<Camera size={26} aria-hidden="true" />} className="mt-14 lg:mt-20">
              <h4 className="titre-carte mb-2">À propos des photos</h4>
              <p>
                Retrouvez ici les photos des événements marquants du club : remises de grade,
                stages, compétitions et moments conviviaux. Les albums sont régulièrement mis à jour.
              </p>
            </Note>
          )}
        </div>
      </section>

      <AppelInscription
        titre="Envie de vivre ces moments avec nous ?"
        description="Rejoignez l'AJBB et participez aux prochains entraînements, stages et événements du club."
      />
    </PageDojo>
  );
};

export default Photos;
