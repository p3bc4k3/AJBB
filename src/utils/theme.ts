import { useEffect, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { mouvementReduit } from './defilement';

export type Theme = 'clair' | 'sombre';

// Même clé dans le script de index.html, qui pose le thème avant le premier affichage.
const CLE = 'ajbb-theme';

const lireChoix = () => {
  try {
    return localStorage.getItem(CLE);
  } catch {
    return null;
  }
};

const lireTheme = (): Theme => (document.documentElement.dataset.mode === 'sombre' ? 'sombre' : 'clair');

const abonnes = new Set<() => void>();
const abonner = (prevenir: () => void) => {
  abonnes.add(prevenir);
  return () => {
    abonnes.delete(prevenir);
  };
};

const appliquer = (nouveau: Theme) => {
  document.documentElement.dataset.mode = nouveau;
  abonnes.forEach((prevenir) => prevenir());
};

/** Thème en cours : celui de l'appareil, jusqu'à ce que la personne choisisse. */
export const useTheme = () => {
  // Le HTML écrit au build est en clair ; le bouton se corrige à l'arrivée de React.
  const theme = useSyncExternalStore(abonner, lireTheme, (): Theme => 'clair');

  useEffect(() => {
    const appareil = window.matchMedia('(prefers-color-scheme: dark)');
    const auChangement = () => {
      if (!lireChoix()) appliquer(appareil.matches ? 'sombre' : 'clair');
    };
    appareil.addEventListener('change', auChangement);
    return () => appareil.removeEventListener('change', auChangement);
  }, []);

  /** Change de thème ; le nouveau s'ouvre en cercle depuis `origine`. */
  const basculer = (origine: HTMLElement) => {
    const nouveau = theme === 'sombre' ? 'clair' : 'sombre';
    try {
      localStorage.setItem(CLE, nouveau);
    } catch {
      // Stockage refusé : le choix vaut pour cette visite.
    }
    if (mouvementReduit() || !('startViewTransition' in document)) {
      appliquer(nouveau);
      return;
    }
    const racine = document.documentElement;
    const { left, top, width, height } = origine.getBoundingClientRect();
    racine.style.setProperty('--theme-x', `${left + width / 2}px`);
    racine.style.setProperty('--theme-y', `${top + height / 2}px`);
    racine.classList.add('theme-change');
    document
      .startViewTransition(() => flushSync(() => appliquer(nouveau)))
      .finished.finally(() => racine.classList.remove('theme-change'));
  };

  return { theme, basculer };
};
