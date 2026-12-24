import React, { useEffect, useRef } from 'react';
import { mouvementReduit } from '../../utils/defilement';
import { Pagode, Pin } from './Pagode';
import { Cathedrale, Cypres, PontVieux, Vignes } from './Biterrois';

const COURSE_MAX = 700;

const plan = (course: number, retard = 0) =>
  ({ '--course': course, '--retard': `${retard}s` }) as React.CSSProperties;

// Crêtes des collines, de la plus lointaine à la plus proche.
const CRETES = [
  'M0 300C150 210 330 190 500 262S760 330 900 262S1180 190 1330 262S1620 180 1790 170S2200 300 2400 240',
  'M0 330C200 320 340 236 560 246S880 372 1080 366S1440 262 1660 268S2100 350 2400 300',
  'M0 372C180 300 420 306 640 352S1000 420 1200 398S1520 290 1760 306S2180 400 2400 352',
  'M0 470C300 462 560 452 800 418S1080 384 1210 386S1500 440 1720 452S2160 462 2400 446',
];

/** Colline remplie, soulignée de fines courbes qui s'effacent vers le bas. */
const Colline = ({ crete, fond, trait, lignes }: { crete: string; fond: string; trait: string; lignes: number }) => (
  <>
    <path d={`${crete}V481H0Z`} fill={fond} />
    <g fill="none" stroke={trait} strokeWidth=".8">
      {Array.from({ length: lignes }, (_, i) => (
        <path key={i} d={crete} transform={`translate(0 ${i * (5 + i * 0.8)})`} opacity={0.75 * (1 - i / lignes)} />
      ))}
    </g>
  </>
);

// Pan de la deuxième colline qui passe devant le pied des remparts.
const AvantColline = () => (
  <g transform="translate(0 20)">
    <path d="M0 330C200 320 340 236 560 246S880 372 1080 366V481H0Z" fill="url(#colline-2)" />
    <g fill="none" stroke="#c8913a" strokeWidth=".8">
      {[0, 7, 15, 24, 34].map((ecart, i) => (
        <path key={ecart} d="M0 330C200 320 340 236 560 246S880 372 1080 366" transform={`translate(0 ${ecart})`} opacity={0.6 - i * 0.11} />
      ))}
    </g>
  </g>
);

const Nuage = ({ transform, className = '' }: { transform: string; className?: string }) => (
  <g transform={transform}>
    <g className={`nuage ${className}`} strokeLinecap="round" stroke="#d3a14a" strokeWidth=".9">
      <path
        d="M4 34C-8 34 -8 19 5 19C7 6 26 3 33 14C40 -3 68 -3 73 13C84 7 97 14 94 24C106 22 110 34 98 34Z"
        fill="#fffdf4"
      />
      <path d="M33 14C36 19 33 24 28 23M73 13C69 17 71 23 76 23M-26 39H70M18 44H124" fill="none" />
    </g>
  </g>
);

// Hauteur de la troisième colline sous x, pour y planter les vignes : tracé
// de CRETES[2] parcouru par segments de Bézier.
const SEGMENTS = [
  [0, 372, 180, 300, 420, 306, 640, 352],
  [640, 352, 860, 398, 1000, 420, 1200, 398],
  [1200, 398, 1400, 376, 1520, 290, 1760, 306],
  [1760, 306, 2000, 322, 2180, 400, 2400, 352],
];
const bezier = (t: number, a: number, b: number, c: number, d: number) =>
  (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
const solVignes = (x: number) => {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = SEGMENTS.find((segment) => x <= segment[6]) ?? SEGMENTS[3];
  let bas = 0;
  let haut = 1;
  for (let i = 0; i < 16; i += 1) {
    const t = (bas + haut) / 2;
    if (bezier(t, x0, x1, x2, x3) < x) bas = t;
    else haut = t;
  }
  return bezier(bas, y0, y1, y2, y3);
};

/**
 * Paysage du hero : Béziers, ses vignes et une pagode face à face. Le cadre est très large pour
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
          <circle cx="1200" cy="226" r="180" fill="url(#soleil)" />
          <g fill="none" stroke="#dca544" strokeWidth=".8">
            <circle cx="1200" cy="226" r="188" opacity=".9" />
            <circle cx="1200" cy="226" r="197" opacity=".55" />
            <circle cx="1200" cy="226" r="209" opacity=".3" />
          </g>
        </g>
      </g>
      <Nuage transform="translate(700 62)" />
      <Nuage transform="translate(1770 66) scale(1.1)" className="nuage-lent" />
      <Nuage transform="translate(960 40) scale(.62)" className="nuage-lent" />
      <path
        className="hidden xl:block"
        d="M1404 96q7 -7 12 0q6 -6 13 -1M1432 80q6 -6 10 0q5 -5 11 -1M1440 108q5 -5 9 0q5 -5 10 -1"
        fill="none"
        stroke="#6d4420"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M964 118q5 -5 9 0q5 -5 10 -1M942 132q5 -5 8 0q4 -4 9 -1"
        fill="none"
        stroke="#6d4420"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      <g className="plan" style={plan(28)}>
        <g className="colline">
          <Colline crete={CRETES[0]} fond="url(#colline-1)" trait="#d8aa58" lignes={7} />
        </g>
      </g>

      <g className="plan" style={plan(16)}>
        <g className="colline" style={plan(0, 0.1)}>
          <Colline crete={CRETES[1]} fond="url(#colline-2)" trait="#c8913a" lignes={8} />
          {/* Béziers à gauche des judokas, le Japon à droite ; resserrés sur petit écran */}
          <g className="hidden xl:block">
            <Pin transform="translate(1524 300) scale(1.05)" />
            <Pagode transform="translate(1640 288) scale(.92)" />
            <Pin transform="translate(1752 298) scale(.8)" />
            <Cypres transform="translate(434 262) scale(.9)" />
            <Cypres transform="translate(448 266) scale(1.15)" />
            <Cathedrale transform="translate(592 240) scale(1.12)" />
            <AvantColline />
            <PontVieux transform="translate(868 352) scale(.92)" />
          </g>
          <g className="xl:hidden">
            <Cathedrale transform="translate(940 352) scale(.66)" />
            <AvantColline />
            <Pagode transform="translate(1428 314) scale(.74)" />
          </g>
        </g>
      </g>

      <g className="plan" style={plan(6)}>
        <g className="colline" style={plan(0, 0.2)}>
          <Colline crete={CRETES[2]} fond="url(#colline-3)" trait="#a86f1c" lignes={3} />
          <Vignes sol={solVignes} de={300} a={1010} rangs={5} />
          <Vignes sol={solVignes} de={1330} a={2100} rangs={6} />
        </g>
      </g>

      <Colline crete={CRETES[3]} fond="var(--dune)" trait="#9a6212" lignes={6} />
      <ellipse cx="1215" cy="413" rx="170" ry="13" fill="url(#ombre-judokas)" />
    </svg>
  );
};

export default Paysage;
