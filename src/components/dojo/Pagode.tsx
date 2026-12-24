import React from 'react';

// Toit aux pentes creusées et aux coins relevés, centré sur x = 0, avant-toit à y = 0.
const toit = (demi: number, haut: number, faite: number) =>
  `M${-demi} -13C${-demi * 0.8} -4 ${-faite - 14} ${-haut * 0.42} ${-faite} ${-haut}H${faite}` +
  `C${faite + 14} ${-haut * 0.42} ${demi * 0.8} -4 ${demi} -13C${demi * 0.86} 5 ${demi * 0.45} 4 0 4` +
  `C${-demi * 0.45} 4 ${-demi * 0.86} 5 ${-demi} -13Z`;

// Du rez-de-chaussée au sommet : base du mur, demi-largeur et hauteur du mur, demi-largeur du toit.
const ETAGES = [
  { base: 0, mur: 45, hauteur: 46, toit: 86 },
  { base: -72, mur: 38, hauteur: 32, toit: 75 },
  { base: -129, mur: 32, hauteur: 29, toit: 65 },
  { base: -182, mur: 26, hauteur: 26, toit: 55 },
];

/** Pagode à quatre toits, posée sur son socle à l'origine du repère. */
export const Pagode = ({ transform }: { transform: string }) => (
  <g transform={transform}>
    <path d="M-66 14Q-62 0 -50 0H50Q62 0 66 14Z" fill="#b98330" />
    {ETAGES.map(({ base, mur, hauteur, toit: demiToit }, i) => {
      const haut = base - hauteur;
      const pas = (mur * 2) / 5;
      return (
        <g key={base}>
          <path d={`M${-mur} ${base}V${haut}H${mur}V${base}Z`} fill="#fff3d2" />
          {/* Ombre portée du toit, puis ouvertures arrondies éclairées */}
          <path d={`M${-mur} ${haut}H${mur}V${haut + 8}Q0 ${haut + 13} ${-mur} ${haut + 8}Z`} fill="#dcb366" />
          {[-2, -1, 0, 1, 2].map((n) => (
            <rect
              key={n}
              x={n * pas - pas * 0.29}
              y={haut + 14}
              width={pas * 0.58}
              height={hauteur - (i ? 18 : 14)}
              rx={pas * 0.29}
              fill={n === 0 && i === 0 ? '#7a4a14' : '#f2b84b'}
            />
          ))}
          <path d={toit(demiToit, 28, mur * 0.74)} transform={`translate(0 ${haut + 2})`} fill="#5a3512" />
          <path
            d={`M${-demiToit * 0.9} -7Q${-demiToit * 0.4} -1 0 -1T${demiToit * 0.9} -7`}
            transform={`translate(0 ${haut + 2})`}
            fill="none"
            stroke="#c98f33"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      );
    })}
    <g fill="none" stroke="#5a3512" strokeLinecap="round">
      <path d="M0 -230V-284" strokeWidth="4" />
      <path d="M-10 -243H10M-8 -252H8M-6 -261H6M-4 -270H4" strokeWidth="3.4" />
    </g>
    <circle cy="-287" r="4.5" fill="#c98f33" />
  </g>
);

const PLATEAU = 'M-30 6C-38 6 -38 -5 -28 -6C-26 -15 -13 -17 -7 -11C-2 -20 14 -19 17 -9C27 -13 38 -3 31 4C24 9 -20 10 -30 6Z';
const PLATEAUX: [number, number, number][] = [
  [-20, -34, 0.86],
  [23, -45, 0.84],
  [-15, -62, 0.8],
  [16, -77, 0.68],
  [0, -95, 0.62],
];

/** Pin japonais taillé en plateaux. */
export const Pin = ({ transform }: { transform: string }) => (
  <g transform={transform}>
    <path d="M-5 2C-8 -20 8 -32 3 -52S-4 -76 1 -96" fill="none" stroke="#6b4216" strokeWidth="6" strokeLinecap="round" />
    {PLATEAUX.map(([x, y, taille]) => (
      <g key={y} transform={`translate(${x} ${y}) scale(${taille})`}>
        <path d={PLATEAU} fill="#7c7430" />
        <path d={PLATEAU} transform="translate(-2 -4) scale(.86 .74)" fill="#a39a45" />
      </g>
    ))}
  </g>
);

/** Vue illustrée affichée pour un lieu qui n'a pas encore de photo. */
export const VueIllustree = ({ miroir = false }: { miroir?: boolean }) => (
  <svg
    className="aspect-[3/2] w-full bg-[#fdf0cb]"
    viewBox="0 0 480 320"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
    focusable="false"
  >
    <g transform={miroir ? 'translate(480 0) scale(-1 1)' : undefined}>
      <circle cx="318" cy="118" r="66" fill="#fbd98b" />
      <path d="M0 214C70 150 130 150 200 196S360 220 480 150V320H0Z" fill="#f7dc9c" />
      <Pagode transform="translate(196 248) scale(.72)" />
      <Pin transform="translate(300 258) scale(.9)" />
      <path d="M0 268C90 226 180 232 270 250S420 262 480 232V320H0Z" fill="#eebf62" />
      <path d="M0 300C120 262 240 306 340 290S440 268 480 276V320H0Z" fill="#e0a43c" />
    </g>
  </svg>
);
