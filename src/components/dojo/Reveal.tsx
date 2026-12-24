import React, { useLayoutEffect, useRef } from 'react';
import { mouvementReduit } from '../../utils/defilement';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Rang dans un groupe : chaque rang part 0,1 s après le précédent. */
  rang?: number;
  /** Direction d'arrivée. */
  effet?: 'monte' | 'gauche' | 'droite' | 'grandit';
}

// Apparition au défilement. Seuls les éléments situés sous l'écran au
// chargement sont masqués, et uniquement par ce script : sans lui, ou en
// mouvement réduit, le contenu reste visible.
const Reveal = ({ children, className = '', rang = 0, effet = 'monte' }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || mouvementReduit() || !('IntersectionObserver' in window)) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.classList.add('reveal-attente');
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Affiché aussi si l'élément a été dépassé d'un coup (ancre, touche Fin).
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        element.classList.add('reveal-visible');
        element.classList.remove('reveal-attente');
        observer.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      element.classList.remove('reveal-attente');
    };
  }, []);

  return (
    <div ref={ref} data-effet={effet} className={className} style={{ '--retard': `${rang * 0.1}s` } as React.CSSProperties}>
      {children}
    </div>
  );
};

export default Reveal;
