import React from 'react';

const ENCRE = '#4a2b0f';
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
  const bord = Array.from({ length: 25 }, (_, i) => 1 - i / 12);
  const ligneBord = bord.map((u) => `${n1(u * toit)} ${n1(avantToit(u))}`);
  const tuiles = Array.from({ length: 19 }, (_, i) => (i - 9) / 10);
  const chevrons = Array.from({ length: 23 }, (_, i) => (i - 11) / 12.5);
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
        const verticales = [0.33, 0.66].map((v) => `M${n1(x + travee * v)} ${haut}V${bas}`).join('');
        const horizontales = [0.33, 0.66].map((h) => `M${n1(x)} ${n1(haut + (bas - haut) * h)}h${n1(travee)}`).join('');
        return verticales + horizontales;
      })
      .join(''),
    porte: `M${n1(-travee / 2 + 1)} 0V${haut + 2}Q0 ${haut - 3} ${n1(travee / 2 - 1)} ${haut + 2}V0ZM0 ${haut}V0`,
    balustrade:
      `M${-mur - 6} -6.5H${mur + 6}M${-mur - 6} -3.6H${mur + 6}M${-mur - 7} 0H${mur + 7}` +
      Array.from({ length: 13 }, (_, i) => `M${n1(-mur - 6 + ((mur + 6) * 2 * i) / 12)} -7.4V0`).join(''),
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
    <path d="M-56 12L-51 0H51L56 12Z" fill="#ecd09a" strokeWidth=".8" />
    <path d="M-53.5 6H53.5M-38 0V6M-20 6V12M-30 6V12M20 6V12M30 6V12M38 0V6M-12 12V0M12 12V0M-12 4H12M-12 8H12" strokeWidth=".6" />
    {TRACES.map((etage, i) => (
      <g key={etage.base} transform={`translate(0 ${etage.base})`}>
        <path d={`M${-etage.mur} 0V${-etage.hauteur}H${etage.mur}V0Z`} fill="#fff6dd" strokeWidth=".9" />
        <path d={etage.croisillons} strokeWidth=".45" stroke="#a9773a" />
        <path d={etage.porte} fill="#f3c566" strokeWidth=".6" />
        <path d={etage.poteaux} strokeWidth="1.1" stroke="#8a4f1d" />
        {i > 0 && <path d={etage.balustrade} strokeWidth=".6" stroke="#8a4f1d" />}
        <g transform={`translate(0 ${-etage.hauteur})`}>
          <path d={etage.chevrons} strokeWidth=".6" stroke="#8a4f1d" />
          <path d={etage.pente} fill="#6d4420" strokeWidth=".7" />
          <path d={etage.tuiles} strokeWidth=".45" stroke="#d9a95c" opacity=".75" />
          <path d={etage.bord} strokeWidth=".8" stroke="#c98f33" />
          <path
            d={`M${n1(-etage.toit * 0.96)} -8V-3M${n1(etage.toit * 0.96)} -8V-3`}
            strokeWidth=".5"
          />
          <g fill="#c98f33" stroke="none">
            <circle cx={-etage.toit * 0.96} cy="-2" r="1.3" />
            <circle cx={etage.toit * 0.96} cy="-2" r="1.3" />
          </g>
        </g>
      </g>
    ))}
    <path d="M-5 -233Q0 -240 5 -233M0 -236V-296" strokeWidth="1" />
    <path d={ANNEAUX} strokeWidth=".8" />
    <path d="M0 -288Q-4 -292 0 -299Q4 -292 0 -288Z" fill="#c98f33" strokeWidth=".5" />
  </g>
);

// Aiguilles en éventail le long d'un plateau de feuillage.
const aiguilles = (longueur: number, decalage: number) =>
  Array.from({ length: 27 }, (_, i) => {
    const u = (i - 13) / 13;
    const x = u * 27;
    const y = decalage - 7 * (1 - u * u);
    const angle = u * 1.05 + Math.sin(i * 2.3) * 0.22;
    const l = longueur * (0.8 + 0.25 * Math.sin(i * 1.7));
    return `M${n1(x)} ${n1(y)}l${n1(Math.sin(angle) * l)} ${n1(-Math.cos(angle) * l)}`;
  }).join('');
const AIGUILLES_HAUTES = aiguilles(7, 1);
const AIGUILLES_BASSES = aiguilles(6, 6);

const PLATEAUX: [number, number, number][] = [
  [-27, -40, 0.82],
  [28, -53, 0.78],
  [-19, -71, 0.7],
  [18, -86, 0.62],
  [-2, -106, 0.58],
];

/** Pin japonais taillé en plateaux, aiguilles au trait fin. */
export const Pin = ({ transform }: { transform: string }) => (
  <g transform={transform} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path
      d="M-5 2C-6 -18 9 -30 4 -50C0 -68 -5 -80 -2 -104C0 -82 6 -70 9 -52C12 -30 -1 -18 3 2Z"
      fill="#8a5a2a"
      stroke={ENCRE}
      strokeWidth=".7"
    />
    <path d="M-1 0C-1 -16 9 -30 7 -48M3 -24C-8 -30 -16 -34 -27 -37M7 -40C14 -46 20 -49 28 -50M2 -60C-6 -65 -12 -67 -19 -68M1 -76C8 -80 12 -82 18 -83" stroke={ENCRE} strokeWidth=".9" />
    {PLATEAUX.map(([x, y, taille]) => (
      <g key={y} transform={`translate(${x} ${y}) scale(${taille})`}>
        <path d="M-31 3C-24 -9 -12 -11 0 -11S24 -9 31 3C20 7 -20 7 -31 3Z" fill="#b3aa5c" />
        <path d={AIGUILLES_BASSES} stroke="#5f5a22" strokeWidth=".75" />
        <path d={AIGUILLES_HAUTES} stroke="#77702c" strokeWidth=".75" />
      </g>
    ))}
  </g>
);
