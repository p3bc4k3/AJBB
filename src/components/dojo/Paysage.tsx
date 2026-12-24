import React, { useEffect, useRef } from 'react';
import { mouvementReduit } from '../../utils/defilement';
import { Pagode, Pin } from './Pagode';

const COURSE_MAX = 700;

const plan = (course: number, retard = 0) =>
  ({ '--course': course, '--retard': `${retard}s` }) as React.CSSProperties;

const Nuage = ({ transform, className = '' }: { transform: string; className?: string }) => (
  <g transform={transform}>
    <path
      className={`nuage ${className}`}
      d="M10 40C-6 40 -6 20 12 20C14 2 40 -4 52 10C66 -8 100 -2 102 18C124 12 134 40 112 40Z"
      fill="#fff"
      opacity=".8"
    />
  </g>
);

/**
 * Paysage du hero : soleil, collines et pagode. Le cadre est très large pour
 * que seule sa hauteur compte ; le centre (x = 1200) reste toujours visible.
 * Sur ordinateur, les plans lointains descendent un peu au défilement.
 */
const Paysage = ({ className = '' }: { className?: string }) => {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || mouvementReduit() || !window.matchMedia('(min-width: 1024px)').matches) return;

    let image = 0;
    const actualiser = () => {
      image = 0;
      svg.style.setProperty('--defilement', Math.min(1, window.scrollY / COURSE_MAX).toFixed(3));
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
      viewBox="0 0 2400 480"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="soleil" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffe3a0" />
          <stop offset="1" stopColor="#f8c25c" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset=".45" stopColor="#ffe6a8" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffe6a8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ombre-judokas">
          <stop stopColor="#7a4a14" stopOpacity=".5" />
          <stop offset="1" stopColor="#7a4a14" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="colline-1" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fbe5b0" />
          <stop offset="1" stopColor="#fdf0cd" />
        </linearGradient>
        <linearGradient id="colline-2" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f6d183" />
          <stop offset="1" stopColor="#fae1a6" />
        </linearGradient>
        <linearGradient id="colline-3" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#eebb58" />
          <stop offset="1" stopColor="#f4cc7c" />
        </linearGradient>
      </defs>

      <g className="plan" style={plan(40)}>
        <g className="soleil-leve">
          <circle cx="1200" cy="226" r="300" fill="url(#halo)" />
          <circle cx="1200" cy="226" r="186" fill="url(#soleil)" />
        </g>
      </g>
      <Nuage transform="translate(700 70)" />
      <Nuage transform="translate(1560 44) scale(1.25)" className="nuage-lent" />
      <Nuage transform="translate(960 34) scale(.6)" className="nuage-lent" />

      <g className="plan" style={plan(28)}>
        <path
          className="colline"
          d="M0 300C150 210 330 190 500 262S760 330 900 262S1180 190 1330 262S1620 180 1790 170S2200 300 2400 240V480H0Z"
          fill="url(#colline-1)"
        />
      </g>

      <g className="plan" style={plan(16)}>
        <g className="colline" style={plan(0, 0.1)}>
          <path
            d="M0 330C200 320 340 236 560 246S880 372 1080 366S1440 262 1660 268S2100 350 2400 300V480H0Z"
            fill="url(#colline-2)"
          />
          <path d="M560 246C640 262 600 330 700 368S920 420 1080 366C880 372 780 256 560 246Z" fill="#eec677" opacity=".45" />
          {/* Pagode à droite des judokas ; plus proche du centre sur petit écran */}
          <g className="hidden lg:block">
            <Pin transform="translate(1520 304) scale(1.05)" />
            <Pagode transform="translate(1640 290) scale(.92)" />
            <Pin transform="translate(1764 300) scale(.8)" />
            <Pin transform="translate(662 278) scale(.95)" />
            <Pin transform="translate(596 262) scale(.7)" />
          </g>
          <g className="lg:hidden">
            <Pagode transform="translate(1428 318) scale(.74)" />
            <Pin transform="translate(978 356) scale(.8)" />
          </g>
        </g>
      </g>

      <g className="plan" style={plan(6)}>
        <g className="colline" style={plan(0, 0.2)}>
          <path
            d="M0 372C180 300 420 306 640 352S1000 420 1200 398S1520 290 1760 306S2180 400 2400 352V480H0Z"
            fill="url(#colline-3)"
          />
          <path d="M1760 306C1680 330 1730 372 1640 404S1480 440 1440 480H2060C2010 400 1930 316 1760 306Z" fill="#e4a83f" opacity=".45" />
        </g>
      </g>

      <path d="M0 470C300 462 560 452 800 418S1080 384 1210 386S1500 440 1720 452S2160 462 2400 446V481H0Z" fill="var(--dune)" />
      <path d="M1210 386C1340 388 1500 440 1720 452C1570 470 1400 464 1330 446S1290 402 1210 386Z" fill="var(--dune-ombre)" opacity=".55" />
      <ellipse cx="1215" cy="413" rx="170" ry="13" fill="url(#ombre-judokas)" />
    </svg>
  );
};

export default Paysage;
