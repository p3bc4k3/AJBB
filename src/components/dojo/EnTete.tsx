import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { allerASection } from '../../utils/defilement';

type Groupe = 'club' | 'pratiquer';

interface Entree {
  label: string;
  to: string;
}

const clubItems: Entree[] = [
  { label: 'Le Club', to: '/le-club' },
  { label: 'Partenaires', to: '/partenaires' },
];

const pratiquerItems: Entree[] = [
  { label: 'Nos lieux', to: '/#lieux' },
  { label: 'Planning', to: '/planning' },
  { label: 'Calendrier', to: '/calendrier' },
  { label: 'Infos pratiques', to: '/informations-pratiques' },
  { label: 'Quiz Judo', to: '/quiz' },
];

const EnTete = () => {
  const { pathname } = useLocation();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [groupeOuvert, setGroupeOuvert] = useState<Groupe | null>(null);
  const [defile, setDefile] = useState(false);
  const [lieuxVisibles, setLieuxVisibles] = useState(false);
  const enTeteRef = useRef<HTMLElement>(null);
  const boutonMenuRef = useRef<HTMLButtonElement>(null);

  const fermer = () => {
    setMenuOuvert(false);
    setGroupeOuvert(null);
  };

  // Fond de l'en-tête et repérage de la section « Nos lieux » sur l'accueil.
  useEffect(() => {
    const auDefilement = () => {
      setDefile(window.scrollY > 8);
      const cadre = document.getElementById('lieux')?.getBoundingClientRect();
      setLieuxVisibles(!!cadre && cadre.top <= 120 && cadre.bottom > 120);
    };
    auDefilement();
    window.addEventListener('scroll', auDefilement, { passive: true });
    return () => window.removeEventListener('scroll', auDefilement);
  }, [pathname]);

  useEffect(() => {
    if (!groupeOuvert && !menuOuvert) return;
    const auClic = (event: MouseEvent) => {
      if (!enTeteRef.current?.contains(event.target as Node)) fermer();
    };
    const auClavier = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (menuOuvert) boutonMenuRef.current?.focus();
      else enTeteRef.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
      fermer();
    };
    document.addEventListener('mousedown', auClic);
    document.addEventListener('keydown', auClavier);
    return () => {
      document.removeEventListener('mousedown', auClic);
      document.removeEventListener('keydown', auClavier);
    };
  }, [groupeOuvert, menuOuvert]);

  // Menu mobile ouvert : la page derrière ne défile plus et sort du parcours clavier.
  useEffect(() => {
    if (!menuOuvert) return;
    const page = document.querySelectorAll('main, footer');
    const ordinateur = window.matchMedia('(min-width: 1024px)');
    const auChangement = () => ordinateur.matches && fermer();
    page.forEach((element) => element.setAttribute('inert', ''));
    document.body.style.overflow = 'hidden';
    ordinateur.addEventListener('change', auChangement);
    return () => {
      page.forEach((element) => element.removeAttribute('inert'));
      document.body.style.overflow = '';
      ordinateur.removeEventListener('change', auChangement);
    };
  }, [menuOuvert]);

  const estActif = (to: string) => (to === '/#lieux' ? lieuxVisibles : pathname === to);

  const classeNiveau1 = (actif: boolean) =>
    `flex min-h-[56px] w-full items-center justify-between gap-1.5 border-b border-bordure text-xl font-bold transition-colors duration-200 hover:text-or-fonce lg:min-h-[44px] lg:w-auto lg:border-0 lg:text-base lg:font-medium lg:shadow-[0_2px_0_0_transparent] ${
      actif ? 'text-or-fonce lg:!shadow-[0_2px_0_0_var(--or)]' : 'text-encre'
    }`;

  const auClicSection = (event: React.MouseEvent, id: string) => {
    fermer();
    if (pathname !== '/') return;
    event.preventDefault();
    // Après la fermeture du menu, qui rend son défilement à la page.
    requestAnimationFrame(() => requestAnimationFrame(() => allerASection(id)));
  };

  const renderGroupe = (cle: Groupe, label: string, items: Entree[]) => {
    const ouvert = groupeOuvert === cle;
    return (
      <div className="relative">
        <button
          type="button"
          aria-expanded={ouvert}
          aria-controls={`sous-menu-${cle}`}
          onClick={() => setGroupeOuvert(ouvert ? null : cle)}
          className={classeNiveau1(items.some((item) => estActif(item.to)))}
        >
          {label}
          <ChevronDown
            aria-hidden="true"
            className={`h-5 w-5 transition-transform duration-200 lg:h-4 lg:w-4 ${ouvert ? 'rotate-180' : ''}`}
          />
        </button>
        <div
          id={`sous-menu-${cle}`}
          hidden={!ouvert}
          className="menu-mobile py-2 lg:absolute lg:left-0 lg:top-full lg:mt-3 lg:min-w-[220px] lg:overflow-hidden lg:rounded-3xl lg:bg-surface lg:px-2 lg:shadow-[var(--ombre-survol)]"
        >
          {items.map(({ label: libelle, to }) => {
            const classe = `flex min-h-[48px] items-center rounded-2xl px-4 text-[17px] transition-colors duration-200 hover:bg-papier hover:text-or-fonce lg:min-h-[44px] lg:text-base ${
              estActif(to) ? 'font-bold text-or-fonce' : 'text-encre'
            }`;
            return to.startsWith('/#') ? (
              <a key={to} href={to} onClick={(event) => auClicSection(event, to.slice(2))} className={classe}>
                {libelle}
              </a>
            ) : (
              <Link key={to} to={to} onClick={fermer} aria-current={estActif(to) ? 'page' : undefined} className={classe}>
                {libelle}
              </Link>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <header
      ref={enTeteRef}
      className={`fixed inset-x-0 top-0 z-50 before:absolute before:inset-0 before:-z-10 before:transition-opacity before:duration-500 ${
        menuOuvert ? 'before:bg-papier' : 'before:bg-[rgb(254_252_232/0.86)] before:shadow-[0_12px_40px_-24px_rgb(122_74_20/0.5)] before:backdrop-blur-md'
      } ${defile || menuOuvert ? 'before:opacity-100' : 'before:opacity-0'}`}
    >
      <nav className="conteneur flex h-[var(--hauteur-entete)] items-center justify-between">
        <div className="flex items-center gap-2.5 text-xl font-black text-or-fonce">
          <img src="/img/Logo.png" alt="AJBB Logo" width={749} height={410} className="h-8 w-auto lg:h-10" />
          <span className="max-[339px]:sr-only">AJBB</span>
        </div>

        <div className="flex items-center gap-2 lg:order-last lg:ml-8">
          <Link to="/inscription" onClick={fermer} className="btn min-h-[44px] px-4 text-[15px] lg:px-5 lg:text-base">
            Inscription
          </Link>
          <button
            ref={boutonMenuRef}
            type="button"
            aria-label="Menu"
            aria-expanded={menuOuvert}
            aria-controls="navigation-principale"
            onClick={() => (menuOuvert ? fermer() : setMenuOuvert(true))}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-encre lg:hidden"
          >
            {menuOuvert ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </div>

        <div
          id="navigation-principale"
          className={`${
            menuOuvert
              ? 'menu-mobile fixed inset-x-0 bottom-0 top-[var(--hauteur-entete)] overflow-y-auto bg-papier px-5 pb-10 pt-2'
              : 'hidden'
          } lg:static lg:ml-auto lg:flex lg:items-center lg:gap-8 lg:overflow-visible lg:p-0`}
        >
          <Link
            to="/"
            onClick={() => {
              fermer();
              if (pathname === '/') requestAnimationFrame(() => requestAnimationFrame(() => allerASection('accueil')));
            }}
            aria-current={pathname === '/' ? 'page' : undefined}
            className={classeNiveau1(pathname === '/' && !lieuxVisibles)}
          >
            Accueil
          </Link>
          {renderGroupe('club', 'Le Club', clubItems)}
          {renderGroupe('pratiquer', 'Pratiquer', pratiquerItems)}
          <Link
            to="/photos"
            onClick={fermer}
            aria-current={pathname === '/photos' ? 'page' : undefined}
            className={classeNiveau1(pathname === '/photos')}
          >
            Photos & Actualités
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default EnTete;
