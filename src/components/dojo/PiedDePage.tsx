import React from 'react';
import { Facebook, Instagram } from 'lucide-react';
import { useHydrate } from '../../utils/hydratation';
import Vague from './Vague';
import LogosPartenaires from './LogosPartenaires';
import DevenirPartenaire from './DevenirPartenaire';

const liens = [
  { label: 'Accueil', href: '/' },
  { label: 'Nos lieux', href: '/#lieux' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Le Club', href: '/le-club' },
  { label: 'Planning', href: '/planning' },
  { label: 'Calendrier', href: '/calendrier' },
  { label: 'Photos & Actualités', href: '/photos' },
  { label: 'Quiz Judo', href: '/quiz' },
  { label: 'Partenaires', href: '/partenaires' },
  { label: 'Infos pratiques', href: '/informations-pratiques' },
  { label: 'Inscription', href: '/inscription' },
];

const reseaux = [
  {
    nom: 'Facebook',
    href: 'https://www.facebook.com/groups/226073905995315',
    icone: <Facebook size={20} aria-hidden="true" />,
  },
  {
    nom: 'Instagram',
    href: 'https://www.instagram.com/alliance_judo_bassin_biterrois/',
    icone: <Instagram size={20} aria-hidden="true" />,
  },
  {
    nom: 'TikTok',
    href: 'https://www.tiktok.com/@ajbb707',
    icone: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.16 8.16 0 0 0 4.77 1.52V6.82a4.85 4.85 0 0 1-1.01-.13z" />
      </svg>
    ),
  },
];

const PiedDePage = () => {
  const annee = useHydrate() ? new Date().getFullYear() : __ANNEE__;

  return (
    <footer className="sur-encre relative bg-nuit text-gray-300">
      <Vague forme={1} className="text-nuit" lisere="var(--dune)" />
      <div className="conteneur pb-14 pt-6 lg:pb-20 lg:pt-10">
        <div className="mb-12 grid gap-6 border-b border-white/10 pb-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="text-2xl font-black text-white">Nos partenaires</h3>
            <p className="mt-1">Ils nous soutiennent dans notre mission</p>
            <DevenirPartenaire className="mt-3 text-[15px]" classeBouton="text-white" />
          </div>
          <LogosPartenaires compact />
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr_auto] lg:gap-16">
          <div>
            <div className="mb-4 flex items-center gap-3 text-xl font-black text-white">
              <img src="/img/logo-320.webp" alt="AJBB Logo" width={749} height={410} className="h-10 w-auto" />
              <span>AJBB</span>
            </div>
            <p>Club affilié à la Fédération Française de Judo</p>
          </div>

          <div>
            <h4 className="mb-2 font-bold text-white">Navigation</h4>
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
              {liens.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-[44px] items-center transition duration-500 ease-[var(--sortie)] hover:translate-x-1 hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-white">Suivez-nous</h4>
            <div className="flex gap-3">
              {reseaux.map(({ nom, href, icone }) => (
                <a
                  key={nom}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={nom}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition duration-500 ease-[var(--sortie)] hover:-translate-y-1 hover:bg-or hover:text-nuit"
                >
                  {icone}
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-8 text-[15px]">
          &copy; {annee} Alliance Judo Bassin Biterrois. Tous droits réservés.
          {' '}·{' '}
          <a href="/mentions-legales" className="inline-block py-2.5 underline underline-offset-4 transition-colors duration-200 hover:text-white">
            Mentions légales
          </a>
        </p>
      </div>
    </footer>
  );
};

export default PiedDePage;
