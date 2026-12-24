import React, { useEffect, useRef } from 'react';
import { mouvementReduit } from '../../utils/defilement';

const LARGEUR = 1440;
const HAUTEUR = 720;

// Trace une crête de gauche à droite puis ferme la forme en bas du cadre.
const crete = (hauteurA: (x: number) => number, bas = HAUTEUR) => {
  const points: string[] = [];
  for (let x = 0; x <= LARGEUR; x += 12) points.push(`${x} ${hauteurA(x).toFixed(1)}`);
  return `M0 ${bas} L${points.join(' L')} L${LARGEUR} ${bas}Z`;
};

const pic = (x: number, periode: number, phase: number) =>
  Math.pow(1 - Math.abs(Math.sin(x / periode + phase)), 1.35);

const SOMMET_X = 560;
const grandSommet = (x: number) => {
  const distance = Math.abs(x - SOMMET_X);
  if (distance < 26) return 365 + Math.sin(x / 9) * 2.5;
  return Math.min(640, 365 + 235 * (1 - Math.exp(-(distance - 26) / 190)));
};

const neige = () => {
  const haut: string[] = [];
  for (let x = SOMMET_X - 62; x <= SOMMET_X + 62; x += 4) haut.push(`${x} ${(grandSommet(x) - 1).toFixed(1)}`);
  const bas = [62, 44, 30, 12, -6, -22, -40, -62].map((ecart, i) => {
    const creux = i % 7 === 0 ? 0 : i % 2 ? 26 : 8;
    return `${SOMMET_X + ecart} ${(grandSommet(SOMMET_X + ecart) + creux).toFixed(1)}`;
  });
  return `M${haut.join(' L')} L${bas.join(' L')}Z`;
};

const SOMMET = crete(grandSommet);
const NEIGE = neige();
const PLANS = [
  crete((x) => 560 - 120 * pic(x, 250, 0.9) - 26 * pic(x, 90, 0.3) - 5 * Math.sin(x / 29)),
  crete((x) => 612 - 84 * pic(x, 310, 2.2) - 18 * pic(x, 110, 1) - 4 * Math.sin(x / 33)),
  crete((x) => 636 - 24 * Math.sin(x / 310 + 4.4) - 8 * Math.sin(x / 120)),
  crete((x) => 690 - 7 * Math.sin(x / 400 + 1)),
];

const course = (pixels: number) => ({ '--course': pixels }) as React.CSSProperties;

/**
 * Paysage du hero. Sur ordinateur, les plans lointains descendent légèrement
 * au défilement (40 px au plus) ; immobile sur mobile et en mouvement réduit.
 */
const Paysage = ({ className = '' }: { className?: string }) => {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || mouvementReduit() || !window.matchMedia('(min-width: 1024px)').matches) return;

    let image = 0;
    const actualiser = () => {
      image = 0;
      svg.style.setProperty('--defilement', Math.min(1, window.scrollY / HAUTEUR).toFixed(3));
    };
    const auDefilement = () => {
      if (!image) image = requestAnimationFrame(actualiser);
    };
    window.addEventListener('scroll', auDefilement, { passive: true });
    return () => {
      window.removeEventListener('scroll', auDefilement);
      cancelAnimationFrame(image);
    };
  }, []);

  return (
    <svg
      ref={ref}
      className={className}
      viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <g className="plan" style={course(40)} fill="var(--plan-soleil)">
        <circle className="hidden lg:block" cx="1060" cy="250" r="190" />
        <circle className="lg:hidden" cx="860" cy="290" r="140" />
      </g>
      <g className="plan" style={course(30)}>
        <path d={SOMMET} fill="var(--plan-1)" />
        <path d={NEIGE} fill="var(--surface)" />
      </g>
      <path className="plan" style={course(20)} d={PLANS[0]} fill="var(--plan-2)" />
      <path className="plan" style={course(10)} d={PLANS[1]} fill="var(--plan-3)" />
      <path d={PLANS[2]} fill="var(--plan-4)" />
      <path d={PLANS[3]} fill="var(--plan-5)" />
    </svg>
  );
};

const LISIERE = [
  { trace: crete((x) => 150 - 100 * pic(x, 280, 0.2) - 22 * pic(x, 95, 1.1), 200), couleur: 'var(--plan-2)' },
  { trace: crete((x) => 172 - 78 * pic(x, 240, 1.5) - 16 * pic(x, 88, 0.4), 200), couleur: 'var(--plan-3)' },
  { trace: crete((x) => 186 - 34 * pic(x, 330, 2.6) - 6 * Math.sin(x / 70), 200), couleur: 'var(--or)' },
];

/** Crêtes de transition entre une section claire et une section dorée. */
export const LisiereMontagnes = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox={`0 0 ${LARGEUR} 200`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
    {LISIERE.map(({ trace, couleur }) => (
      <path key={couleur} d={trace} fill={couleur} />
    ))}
  </svg>
);

export default Paysage;
