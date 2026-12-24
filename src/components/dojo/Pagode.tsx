import React from 'react';

const ENCRE = 'var(--contour-pagode)';
const n1 = (valeur: number) => Number(valeur.toFixed(1));

interface Etage {
  base: number;
  mur: number;
  hauteur: number;
  toit: number;
}

// Du rez-de-chaussée au sommet : base du mur, demi-largeur et hauteur du mur, demi-largeur du toit.
const ETAGES: Etage[] = [
  { base: 0, mur: 37, hauteur: 38, toit: 78 },
  { base: -61, mur: 32, hauteur: 25, toit: 69 },
  { base: -108, mur: 27.5, hauteur: 23, toit: 61 },
  { base: -152, mur: 23.5, hauteur: 21, toit: 53 },
  { base: -193, mur: 19.5, hauteur: 19, toit: 46 },
];
const HAUTEUR_TOIT = 21;

// Avant-toit : presque droit au centre, relevé aux extrémités (u va de -1 à 1).
const avantToit = (u: number) => 2 - 13 * Math.abs(u) ** 3.4;

// Arête du faîte à l'avant-toit, creusée comme une toiture de temple.
const arete = (u: number, demi: number, faite: number) =>
  `${n1(u * (faite + (demi - faite) * 0.28))} ${n1(-HAUTEUR_TOIT * 0.3)} ${n1(u * demi)} ${n1(avantToit(u))}`;

const tracerEtage = ({ mur, hauteur, toit }: Etage, rez: boolean) => {
  const faite = mur * 0.7;
  const bord = Array.from({ length: 49 }, (_, i) => 1 - i / 24);
  const ligneBord = bord.map((u) => `${n1(u * toit)} ${n1(avantToit(u))}`);
  const tuiles = Array.from({ length: 13 }, (_, i) => (i - 6) / 7);
  const chevrons = Array.from({ length: 13 }, (_, i) => (i - 6) / 7);
  const travee = (mur * 2) / 5;
  const haut = -hauteur + 9;
  const bas = rez ? -1 : -7;

  return {
    pente:
      `M${-faite} ${-HAUTEUR_TOIT}H${faite}Q${arete(1, toit, faite)}L${ligneBord.join('L')}` +
      `Q${n1(-(faite + (toit - faite) * 0.28))} ${n1(-HAUTEUR_TOIT * 0.3)} ${-faite} ${-HAUTEUR_TOIT}Z`,
    tuiles: tuiles.map((u) => `M${n1(u * faite)} ${-HAUTEUR_TOIT}Q${arete(u, toit, faite)}`).join(''),
    bord: `M${bord.map((u) => `${n1(u * toit * 0.985)} ${n1(avantToit(u) + 2.6)}`).join('L')}`,
    chevrons: chevrons
      .map((u) => `M${n1(u * toit * 0.93)} ${n1(avantToit(u) + 3)}L${n1(u * (mur + 5))} ${n1(avantToit(u) + 7.5)}`)
      .join(''),
    poteaux: [0, 1, 2, 3, 4, 5].map((i) => `M${n1(i * travee - mur)} ${-hauteur}V0`).join(''),
    // Croisillons des panneaux de papier, sauf dans la travée centrale
    croisillons: [0, 1, 3, 4]
      .map((i) => {
        const x = i * travee - mur;
        const verticales = [0.5].map((v) => `M${n1(x + travee * v)} ${haut}V${bas}`).join('');
        const horizontales = [0.5].map((h) => `M${n1(x)} ${n1(haut + (bas - haut) * h)}h${n1(travee)}`).join('');
        return verticales + horizontales;
      })
      .join(''),
    porte: `M${n1(-travee / 2 + 1)} 0V${haut + 2}Q0 ${haut - 3} ${n1(travee / 2 - 1)} ${haut + 2}V0ZM0 ${haut}V0`,
    balustrade:
      `M${-mur - 6} -6.5H${mur + 6}M${-mur - 6} -3.6H${mur + 6}M${-mur - 7} 0H${mur + 7}` +
      Array.from({ length: 9 }, (_, i) => `M${n1(-mur - 6 + ((mur + 6) * 2 * i) / 8)} -7.4V0`).join(''),
  };
};

const TRACES = ETAGES.map((etage, i) => ({ ...etage, ...tracerEtage(etage, i === 0) }));
const ANNEAUX = Array.from({ length: 8 }, (_, i) => {
  const y = -247 - i * 4.6;
  const r = 7 - i * 0.55;
  return `M${n1(-r)} ${n1(y)}Q0 ${n1(y + 2.4)} ${n1(r)} ${n1(y)}`;
}).join('');

/** Pagode à cinq toits, dessinée au trait fin, posée à l'origine du repère. */
export const Pagode = ({ transform }: { transform: string }) => (
  <g transform={transform} strokeLinecap="round" strokeLinejoin="round" fill="none" stroke={ENCRE}>
    <path d="M-57 12Q-53 10 -52 3Q-51.5 0 -48 0H48Q51.5 0 52 3Q53 10 57 12Z" fill="var(--pierre-ombre)" strokeWidth=".8" />
    <path d="M-53.5 6H53.5M-12 12V0M12 12V0M-12 4H12M-12 8H12" strokeWidth=".6" />
    {TRACES.map((etage, i) => (
      <g key={etage.base} transform={`translate(0 ${etage.base})`}>
        <g className="etage" style={{ '--i': i } as React.CSSProperties}>
        <path d={`M${-etage.mur} 0V${-etage.hauteur}H${etage.mur}V0Z`} fill="var(--mur)" strokeWidth=".9" />
        <path d={etage.croisillons} strokeWidth=".45" stroke="var(--contour)" />
        <path d={etage.porte} fill="var(--lumiere)" strokeWidth=".6" />
        <path d={etage.poteaux} strokeWidth="1.1" stroke="var(--contour)" />
        {i > 0 && <path d={etage.balustrade} strokeWidth=".6" stroke="var(--contour)" />}
        <g transform={`translate(0 ${-etage.hauteur})`}>
          <path d={etage.chevrons} strokeWidth=".6" stroke="var(--contour)" />
          <path d={etage.pente} fill="var(--toit-pagode)" strokeWidth=".7" />
          <path d={etage.tuiles} strokeWidth=".45" stroke="var(--tuile)" opacity=".75" />
          <path d={etage.bord} strokeWidth=".8" stroke="var(--trait)" />
          <path
            d={`M${n1(-etage.toit * 0.96)} -8V-3M${n1(etage.toit * 0.96)} -8V-3`}
            strokeWidth=".5"
          />
          <g fill="var(--trait)" stroke="none">
            <circle cx={-etage.toit * 0.96} cy="-2" r="1.3" />
            <circle cx={etage.toit * 0.96} cy="-2" r="1.3" />
          </g>
        </g>
        </g>
      </g>
    ))}
    <g className="etage" style={{ '--i': 5 } as React.CSSProperties} stroke="var(--fleche)">
    <path d="M-5 -233Q0 -240 5 -233M0 -236V-296" strokeWidth="1" />
    <path d={ANNEAUX} strokeWidth=".8" />
    <path d="M0 -288Q-4 -292 0 -299Q4 -292 0 -288Z" fill="var(--trait)" strokeWidth=".5" />
    </g>
  </g>
);

const PLATEAUX: [number, number, number][] = [
  [-27, -40, 0.82],
  [28, -53, 0.78],
  [-19, -71, 0.7],
  [18, -86, 0.62],
  [-2, -106, 0.58],
];

/** Pin japonais taillé en plateaux. */
export const Pin = ({ transform }: { transform: string }) => (
  <g transform={transform} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path
      d="M-5 2C-6 -18 9 -30 4 -50C0 -68 -5 -80 -2 -104C0 -82 6 -70 9 -52C12 -30 -1 -18 3 2Z"
      fill="var(--tronc)"
      stroke={ENCRE}
      strokeWidth=".7"
    />
    <path d="M-1 0C-1 -16 9 -30 7 -48M3 -24C-8 -30 -16 -34 -27 -37M7 -40C14 -46 20 -49 28 -50M2 -60C-6 -65 -12 -67 -19 -68M1 -76C8 -80 12 -82 18 -83" stroke={ENCRE} strokeWidth="1" />
    {PLATEAUX.map(([x, y, taille]) => (
      <g key={y} transform={`translate(${x} ${y}) scale(${taille})`}>
        <path d="M-32 4C-37 -4 -27 -9 -21 -7C-18 -15 -7 -16 -3 -11C3 -18 15 -15 17 -8C25 -11 36 -4 32 4C22 9 -22 9 -32 4Z" fill="var(--feuille)" stroke="var(--feuille-trait)" strokeWidth=".9" />
        <path d="M-24 0Q-17 -6 -9 -2M-9 -2Q0 -9 9 -3M9 -3Q17 -7 25 0M-16 4Q-6 0 2 4M2 4Q11 0 19 3" stroke="var(--feuille-trait)" strokeWidth=".7" opacity=".75" />
      </g>
    ))}
  </g>
);
