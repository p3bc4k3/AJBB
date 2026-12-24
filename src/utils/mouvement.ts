import { useEffect } from 'react';
import { mouvementReduit } from './defilement';

const COURSE_HERO = 700;
const borner = (valeur: number) => Math.min(1, Math.max(0, valeur));

/**
 * Mouvements de la page, tous coupés en mouvement réduit :
 * - `[data-defile]` reçoit `--p`, sa traversée de l'écran de 0 (bas) à 1 (haut) ;
 * - `[data-hero]` reçoit `--defilement`, de 0 à 1 ;
 * - `.btn` : onde au toucher, légère attraction vers la souris ;
 * - `.carte` : inclinaison et reflet sous la souris.
 */
export const useMouvement = () => {
  useEffect(() => {
    if (mouvementReduit()) return;

    const suivis = [...document.querySelectorAll<HTMLElement>('[data-defile]')];
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    let image = 0;
    const actualiser = () => {
      image = 0;
      const ecran = window.innerHeight;
      if (window.scrollY <= COURSE_HERO * 1.5) {
        hero?.style.setProperty('--defilement', borner(window.scrollY / COURSE_HERO).toFixed(3));
      }
      // Toutes les lectures avant les écritures, pour un seul calcul de mise en page.
      const cadres = suivis.map((element) => element.getBoundingClientRect());
      cadres.forEach(({ top, bottom, height }, i) => {
        if (bottom < -200 || top > ecran + 200) return;
        suivis[i].style.setProperty('--p', borner((ecran - top) / (ecran + height)).toFixed(3));
      });
    };
    const demander = () => {
      if (!image) image = requestAnimationFrame(actualiser);
    };
    actualiser();

    const onde = (event: PointerEvent) => {
      const bouton = (event.target as Element).closest?.<HTMLElement>('.theme-dojo .btn');
      if (!bouton) return;
      const cadre = bouton.getBoundingClientRect();
      const trace = document.createElement('span');
      trace.className = 'onde';
      trace.style.left = `${event.clientX - cadre.left}px`;
      trace.style.top = `${event.clientY - cadre.top}px`;
      trace.addEventListener('animationend', () => trace.remove());
      bouton.append(trace);
    };

    let survole: HTMLElement | null = null;
    const relacher = () => {
      ['--mx', '--my', '--rx', '--ry'].forEach((variable) => survole?.style.removeProperty(variable));
      survole = null;
    };
    const attirer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const element = (event.target as Element).closest?.<HTMLElement>('.theme-dojo .btn, .theme-dojo .carte') ?? null;
      if (element !== survole) relacher();
      if (!element) return;
      survole = element;
      const cadre = element.getBoundingClientRect();
      const x = (event.clientX - cadre.left) / cadre.width - 0.5;
      const y = (event.clientY - cadre.top) / cadre.height - 0.5;
      if (element.classList.contains('btn')) {
        element.style.setProperty('--mx', `${(x * 10).toFixed(1)}px`);
        element.style.setProperty('--my', `${(y * 8).toFixed(1)}px`);
      } else {
        element.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
        element.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
        element.style.setProperty('--lx', `${((x + 0.5) * 100).toFixed(1)}%`);
        element.style.setProperty('--ly', `${((y + 0.5) * 100).toFixed(1)}%`);
      }
    };

    window.addEventListener('scroll', demander, { passive: true });
    window.addEventListener('resize', demander);
    document.addEventListener('pointerdown', onde);
    document.addEventListener('pointermove', attirer, { passive: true });
    document.documentElement.addEventListener('pointerleave', relacher);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener('scroll', demander);
      window.removeEventListener('resize', demander);
      document.removeEventListener('pointerdown', onde);
      document.removeEventListener('pointermove', attirer);
      document.documentElement.removeEventListener('pointerleave', relacher);
    };
  }, []);
};
