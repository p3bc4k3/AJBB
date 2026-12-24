import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { allerASection } from '../../utils/defilement';
import Glisseur from './Glisseur';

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
  const [survol, setSurvol] = useState<string | null>(null);
  const [survolSousMenu, setSurvolSousMenu] = useState<string | null>(null);
  const [defile, setDefile] = useState(false);
  const [lieuxVisibles, setLieuxVisibles] = useState(false);
  const enTeteRef = useRef<HTMLElement>(null);
  const boutonMenuRef = useRef<HTMLButtonElement>(null);
  const lectureRef = useRef<HTMLSpanElement>(null);

  const fermer = () => {
    setMenuOuvert(false);
    setGroupeOuvert(null);
  };

  // Fond de l'en-tête, ligne de lecture et repérage de la section « Nos lieux ».
  useEffect(() => {
    const auDefilement = () => {
      setDefile(window.scrollY > 8);
      const course = document.documentElement.scrollHeight - window.innerHeight;
      lectureRef.current?.style.setProperty('transform', `scaleX(${course > 0 ? Math.min(1, window.scrollY / course) : 0})`);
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

  const entreeActive =
    pathname === '/' && !lieuxVisibles
      ? 'accueil'
      : clubItems.some((item) => estActif(item.to))
        ? 'club'
        : pratiquerItems.some((item) => estActif(item.to))
          ? 'pratiquer'
          : pathname === '/photos'
            ? 'photos'
            : null;

  const niveau1 = (cle: string) => ({
    'data-glisse': cle,
    onMouseEnter: () => setSurvol(cle),
    className: `entree-menu ${entreeActive === cle ? 'entree-active' : ''}`,
  });

  const rang = (i: number) => ({ '--rang': i }) as React.CSSProperties;

  const auClicSection = (event: React.MouseEvent, id: string) => {
    fermer();
    if (pathname !== '/') return;
    event.preventDefault();
    // Après la fermeture du menu, qui rend son défilement à la page.
    requestAnimationFrame(() => requestAnimationFrame(() => allerASection(id)));
  };

  const renderGroupe = (cle: Groupe, label: string, items: Entree[], position: number) => {
    const ouvert = groupeOuvert === cle;
    const actif = items.find((item) => estActif(item.to))?.to ?? null;
    return (
      <div className="relative" style={rang(position)}>
        <button
          type="button"
          aria-expanded={ouvert}
          aria-controls={`sous-menu-${cle}`}
          onClick={() => setGroupeOuvert(ouvert ? null : cle)}
          {...niveau1(cle)}
        >
          {label}
          <ChevronDown
            aria-hidden="true"
            className={`h-5 w-5 transition-transform duration-500 ease-[var(--sortie)] lg:h-4 lg:w-4 ${ouvert ? 'rotate-180' : ''}`}
          />
        </button>
        <div id={`sous-menu-${cle}`} className={`sous-menu ${ouvert ? 'sous-menu-ouvert' : ''}`}>
          <div className="relative min-h-0 overflow-hidden" onMouseLeave={() => setSurvolSousMenu(null)}>
            <Glisseur cible={ouvert ? survolSousMenu ?? actif : null} className="hidden !rounded-2xl lg:block" />
            {items.map(({ label: libelle, to }, i) => {
              const proprietes = {
                'data-glisse': to,
                style: rang(i),
                onMouseEnter: () => setSurvolSousMenu(to),
                className: `entree-sous-menu ${estActif(to) ? 'font-bold' : ''}`,
              };
              return to.startsWith('/#') ? (
                <a key={to} href={to} onClick={(event) => auClicSection(event, to.slice(2))} {...proprietes}>
                  <span>{libelle}</span>
                </a>
              ) : (
                <Link key={to} to={to} onClick={fermer} aria-current={estActif(to) ? 'page' : undefined} {...proprietes}>
                  <span>{libelle}</span>
                </Link>
              );
            })}
          </div>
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
          <img src="/img/Logo.png" alt="AJBB Logo" width={749} height={410} className={`h-8 w-auto origin-left transition-transform duration-700 ease-[var(--sortie)] lg:h-10 ${defile ? 'scale-90' : ''}`} />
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
            <span aria-hidden="true" className={`barres ${menuOuvert ? 'barres-croix' : ''}`}>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <div
          id="navigation-principale"
          className={`menu-panneau ${menuOuvert ? 'menu-panneau-ouvert' : ''}`}
          onMouseLeave={() => setSurvol(null)}
        >
          <Glisseur cible={survol ?? groupeOuvert ?? entreeActive} className="hidden lg:block" />
          <Link
            to="/"
            onClick={() => {
              fermer();
              if (pathname === '/') requestAnimationFrame(() => requestAnimationFrame(() => allerASection('accueil')));
            }}
            aria-current={pathname === '/' ? 'page' : undefined}
            style={rang(0)}
            {...niveau1('accueil')}
          >
            Accueil
          </Link>
          {renderGroupe('club', 'Le Club', clubItems, 1)}
          {renderGroupe('pratiquer', 'Pratiquer', pratiquerItems, 2)}
          <Link
            to="/photos"
            onClick={fermer}
            aria-current={pathname === '/photos' ? 'page' : undefined}
            style={rang(3)}
            {...niveau1('photos')}
          >
            Photos & Actualités
          </Link>
        </div>
      </nav>
      <span
        ref={lectureRef}
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-or transition-opacity duration-500 ${defile && !menuOuvert ? '' : 'opacity-0'}`}
      />
    </header>
  );
};

export default EnTete;
