import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { allerASection, mouvementReduit } from '../../utils/defilement';
import { prechargerPage } from '../../routes';

// État posé sur <html data-rideau>, lu par index.css.
// couvert : ouverture de l'accueil, gérée par index.html sans attendre React ;
// monte : vient couvrir la page ; leve : découvre la page ; cache : hors écran.
type Etat = 'couvert' | 'monte' | 'leve' | 'cache';

const lireEtat = () => document.documentElement.dataset.rideau as Etat | undefined;
const changer = (etat: Etat) => {
  document.documentElement.dataset.rideau = etat;
};

const DUREE_MONTEE = 650;
const DUREE_LEVEE = 900;

const attendre = (ms: number) => new Promise<void>((suite) => window.setTimeout(suite, ms));

const VAGUE = 'M0 60C240 0 480 0 720 50S1200 110 1440 50V121H0Z';

/**
 * Dune qui sert d'écran d'ouverture sur l'accueil (une fois par visite), puis
 * de transition entre les pages. Ne s'affiche jamais en mouvement réduit.
 */
const Rideau = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const occupe = useRef(false);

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
      if (occupe.current || lireEtat() === 'couvert') return;
      occupe.current = true;
      changer('monte');
      try {
        await Promise.all([attendre(DUREE_MONTEE), prechargerPage(href.split(/[?#]/)[0])]);
      } catch {
        // Fichier absent ou réseau coupé : le navigateur ouvre lui-même la page.
        window.location.assign(href);
        return;
      }
      navigate(href);
      await attendre(80);
      changer('leve');
      await attendre(DUREE_LEVEE);
      changer('cache');
      occupe.current = false;
    };
    document.addEventListener('click', auClic, true);
    return () => document.removeEventListener('click', auClic, true);
  }, [pathname, navigate]);

  return (
    <div className="rideau" aria-hidden="true">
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
        <img src="/img/logo-320.webp" alt="" width={749} height={410} />
      </div>
    </div>
  );
};

export default Rideau;
