import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { allerASection, mouvementReduit } from '../../utils/defilement';

// couvert : posé dès le chargement ; monte : vient couvrir la page ;
// leve : découvre la page ; cache : hors écran.
type Etat = 'couvert' | 'monte' | 'leve' | 'cache';

// Noms écrits en entier pour que Tailwind garde ces classes.
const CLASSES: Record<Etat, string> = {
  couvert: 'rideau-couvert',
  monte: 'rideau-monte',
  leve: 'rideau-leve',
  cache: 'rideau-cache',
};

const DUREE_MONTEE = 650;
const DUREE_LEVEE = 900;
const ACCUEIL_MIN = 1200;
const ACCUEIL_MAX = 2600;
const CLE = 'ajbb-ouverture';

const attendre = (ms: number) => new Promise<void>((suite) => window.setTimeout(suite, ms));

const premiereVisite = () => {
  try {
    if (sessionStorage.getItem(CLE)) return false;
    sessionStorage.setItem(CLE, '1');
  } catch {
    // Stockage refusé : l'ouverture est simplement rejouée.
  }
  return true;
};

const VAGUE = 'M0 60C240 0 480 0 720 50S1200 110 1440 50V121H0Z';

/**
 * Dune qui sert d'écran d'ouverture sur l'accueil (une fois par visite), puis
 * de transition entre les pages. Ne s'affiche jamais en mouvement réduit.
 */
const Rideau = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [etat, setEtat] = useState<Etat>(() =>
    pathname === '/' && !window.location.hash && !mouvementReduit() && premiereVisite() ? 'couvert' : 'cache'
  );
  const occupe = useRef(etat !== 'cache');

  // Le hero attend ce signal pour jouer son entrée (voir index.css).
  useLayoutEffect(() => {
    document.documentElement.dataset.rideau = etat;
  }, [etat]);

  const lever = useCallback(async () => {
    setEtat('leve');
    await attendre(DUREE_LEVEE);
    setEtat('cache');
    occupe.current = false;
  }, []);

  useEffect(() => {
    if (etat !== 'couvert') return;
    let actif = true;
    const image = document.querySelector<HTMLImageElement>('.judokas');
    const pret = Promise.all([attendre(ACCUEIL_MIN), document.fonts.ready, image?.decode().catch(() => undefined)]);
    Promise.race([pret, attendre(ACCUEIL_MAX)]).then(() => {
      if (actif) lever();
    });
    return () => {
      actif = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Liens internes des pages passées au nouveau design.
  useEffect(() => {
    const auClic = async (event: MouseEvent) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const lien = (event.target as Element).closest?.('a');
      const href = lien?.getAttribute('href');
      if (!lien || !href?.startsWith('/') || lien.target || lien.hasAttribute('download') || !lien.closest('.theme-dojo')) return;

      if (href === pathname || href.startsWith(`${pathname}#`)) {
        // L'en-tête gère lui-même ses ancres, après la fermeture du menu.
        if (lien.closest('header')) return;
        event.preventDefault();
        allerASection(href.split('#')[1] ?? 'accueil');
        return;
      }
      if (mouvementReduit()) return;
      event.preventDefault();
      if (occupe.current) return;
      occupe.current = true;
      setEtat('monte');
      await attendre(DUREE_MONTEE + 200);
      navigate(href);
      await attendre(120);
      lever();
    };
    document.addEventListener('click', auClic, true);
    return () => document.removeEventListener('click', auClic, true);
  }, [pathname, navigate, lever]);

  return (
    <div className={`rideau ${CLASSES[etat]}`} aria-hidden="true">
      <svg className="rideau-vague bottom-full -mb-px" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d={VAGUE} fill="var(--dune)" />
      </svg>
      <svg className="rideau-vague top-full -mt-px -scale-y-100" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d={VAGUE} fill="var(--dune)" />
      </svg>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none" stroke="var(--trait-dune)">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d="M0 640C300 520 520 720 820 690S1260 560 1440 610"
            transform={`translate(0 ${i * 16})`}
            opacity={0.4 - i * 0.05}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="rideau-soleil">
        <svg viewBox="0 0 200 200" fill="none" strokeLinecap="round">
          <circle cx="100" cy="100" r="84" fill="var(--papier)" />
          <circle className="rideau-cercle" cx="100" cy="100" r="93" pathLength={1} stroke="var(--encre)" strokeWidth="1.6" />
        </svg>
        <img src="/img/Logo.png" alt="" width={749} height={410} />
      </div>
    </div>
  );
};

export default Rideau;
