import React from 'react';

const ENCRE = 'var(--contour)';
const PIERRE = 'var(--pierre)';
const PIERRE_OMBRE = 'var(--pierre-ombre)';

type Point = [number, number];

// Contour fermé aux angles arrondis.
const arrondi = (points: Point[], rayon = 2.5) =>
  points
    .map(([x, y], i) => {
      const vers = ([a, b]: Point) => {
        const distance = Math.hypot(a - x, b - y);
        const part = Math.min(rayon, distance / 2) / distance;
        return `${(x + (a - x) * part).toFixed(2)} ${(y + (b - y) * part).toFixed(2)}`;
      };
      const avant = points[(i + points.length - 1) % points.length];
      const apres = points[(i + 1) % points.length];
      return `${i ? 'L' : 'M'}${vers(avant)}Q${x} ${y} ${vers(apres)}`;
    })
    .join('') + 'Z';

const mur = (gauche: number, droite: number, haut: number, bas = 0) =>
  arrondi([[gauche, bas], [gauche, haut], [droite, haut], [droite, bas]]);

// Couronne de créneaux adoucis en petites vagues.
const creneaux = (gauche: number, droite: number, haut: number, nombre: number) => {
  const pas = (droite - gauche) / nombre;
  return `M${gauche} ${haut + 2}${Array.from({ length: nombre }, () => `q${pas * 0.08} -5.5 ${pas * 0.5} -5.5t${pas * 0.5} 5.5`).join('')}Z`;
};

const toitDoux = (gauche: number, droite: number, bas: number, hauteur: number) => {
  const l = droite - gauche;
  return `M${gauche} ${bas}Q${gauche + l * 0.12} ${bas - 1} ${gauche + l * 0.24} ${bas - hauteur}Q${gauche + l / 2} ${bas - hauteur - 2} ${droite - l * 0.24} ${bas - hauteur}Q${droite - l * 0.12} ${bas - 1} ${droite} ${bas}Q${gauche + l / 2} ${bas + 2} ${gauche} ${bas}Z`;
};

const ogive = (x: number, bas: number, largeur: number, hauteur: number) => {
  const d = largeur / 2;
  return `M${x - d} ${bas}V${bas - hauteur + largeur * 0.8}Q${x - d} ${bas - hauteur + 1} ${x} ${bas - hauteur}Q${x + d} ${bas - hauteur + 1} ${x + d} ${bas - hauteur + largeur * 0.8}V${bas}Z`;
};

const RAYONS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * Math.PI) / 6;
  return `M${(-37 + Math.cos(angle) * 3).toFixed(1)} ${(-60 + Math.sin(angle) * 3).toFixed(1)}L${(-37 + Math.cos(angle) * 10).toFixed(1)} ${(-60 + Math.sin(angle) * 10).toFixed(1)}`;
}).join('');

const rang = (i: number) => ({ '--i': i }) as React.CSSProperties;

/** Cathédrale Saint-Nazaire de Béziers, stylisée au trait fin, sur ses remparts. */
export const Cathedrale = ({ transform }: { transform: string }) => (
  <g transform={transform} fill={PIERRE} stroke={ENCRE} strokeWidth=".8" strokeLinecap="round" strokeLinejoin="round">
    {/* Clocher et son campanile de fer */}
    <g className="bati" style={rang(3)}>
      <path d={creneaux(-9, 21, -121, 5)} />
      <path d={mur(-7, 19, -121)} />
      <path d="M-7 -84Q6 -82 19 -84M-7 -46Q6 -44 19 -46" fill="none" strokeWidth=".5" />
      <path d={ogive(1, -90, 6, 24) + ogive(11, -90, 6, 24) + ogive(6, -54, 5, 18)} fill="var(--ouverture)" stroke="none" />
      <path d="M-1 -125C-1 -138 3 -142 6 -143C9 -142 13 -138 13 -125M6 -143V-153M3.4 -149.5H8.6" fill="none" strokeWidth=".7" />
      <path d="M4 -129Q4 -134 6 -134T8 -129Z" fill="var(--lumiere)" stroke="none" />
    </g>

    {/* Nef, contreforts et chevet */}
    <g className="bati" style={rang(2)}>
      <path d={mur(76, 95, -47)} />
      <path d="M74 -49Q79 -52 81 -57Q88 -56 97 -44Q86 -46 74 -49Z" fill="var(--toit)" />
      <path d={mur(17, 76, -66)} />
      <path d={toitDoux(14, 79, -65, 12)} fill="var(--toit)" />
      <path d={ogive(29, -14, 7, 42) + ogive(46.5, -14, 7, 42) + ogive(64, -14, 7, 42) + ogive(83, -12, 5, 28) + ogive(90.5, -12, 4, 24)} fill="var(--lumiere)" strokeWidth=".45" />
      <path d="M36 0C36 -24 36.5 -48 38 -61C39.5 -48 40 -24 40 0ZM53.5 0C53.5 -24 54 -48 55.5 -61C57 -48 57.5 -24 57.5 0ZM72 0C72 -24 72.5 -48 74 -61C75.5 -48 76 -24 76 0Z" fill={PIERRE_OMBRE} strokeWidth=".6" />
    </g>

    {/* Façade fortifiée et grande rose */}
    <g className="bati" style={rang(1)}>
      <path d={creneaux(-55, -19, -85, 6)} />
      <path d={mur(-56, -18, -85)} />
      <path d={creneaux(-67, -53, -95, 3) + creneaux(-21, -7, -95, 3)} fill={PIERRE_OMBRE} />
      <path d={mur(-66, -54, -95) + mur(-20, -8, -95)} fill={PIERRE_OMBRE} />
      <path d="M-54 -40Q-37 -37 -20 -40M-60 -74V-68M-14 -74V-68M-60 -46V-40M-14 -46V-40" fill="none" strokeWidth=".5" />
      <circle cx="-37" cy="-60" r="13" />
      <circle cx="-37" cy="-60" r="10.5" fill="var(--lumiere)" strokeWidth=".5" />
      <path d={RAYONS} fill="none" strokeWidth=".45" />
      <circle cx="-37" cy="-60" r="3" strokeWidth=".5" />
      <path d={ogive(-37, 0, 16, 32)} strokeWidth=".6" />
      <path d={ogive(-37, 0, 11, 26)} fill="var(--ouverture)" stroke="none" />
    </g>

    {/* Toits de la vieille ville et remparts */}
    <g className="bati">
      <path d={mur(-104, -84, -14, 16) + mur(-84, -66, -22, 16) + mur(94, 112, -18, 16) + mur(112, 132, -10, 16)} fill="var(--mur)" strokeWidth=".6" />
      <path d={toitDoux(-108, -80, -13, 9) + toitDoux(-88, -62, -21, 9) + toitDoux(90, 116, -17, 9) + toitDoux(108, 136, -9, 9)} fill="var(--toit)" strokeWidth=".6" />
      <path d="M-98 -6v3M-91 -6v3M-79 -14v3M-72 -14v3M99 -10v3M106 -10v3M118 -2v3M125 -2v3" strokeWidth="1.3" stroke="var(--ouverture)" />
      <path d={arrondi([[-114, 74], [-112, 3], [138, 3], [140, 74]], 7)} fill={PIERRE_OMBRE} />
      <path d={`M-110 8Q12 11 136 8${Array.from({ length: 8 }, (_, i) => `M${-94 + i * 28} 26V18a6 6 0 0 1 12 0V26`).join('')}`} fill="none" strokeWidth=".5" />
    </g>
  </g>
);

const ARCHES = Array.from({ length: 9 }, (_, i) => -132 + i * 33);

/** Pont-Vieux de Béziers au-dessus de l'Orb. */
export const PontVieux = ({ transform }: { transform: string }) => (
  <g transform={transform} stroke={ENCRE} strokeWidth=".8" strokeLinecap="round" strokeLinejoin="round">
    <g className="bati" style={rang(4)}>
    <path d="M-205 46C-130 12 130 10 235 40C140 62 -130 66 -205 46Z" fill="var(--eau)" stroke="none" />
    <path
      d={`M-164 34V-7Q-164 -11 -160 -11.2Q0 -20 160 -11.2Q164 -11 164 -7V34H148.5${[...ARCHES]
        .reverse()
        .map((x) => `H${x + 13}V14A13 14 0 0 0 ${x - 13} 14V34`)
        .join('')}H-164Z`}
      fill={PIERRE}
    />
    <path d="M-164 -7Q0 -16 164 -7" fill="none" strokeWidth=".5" />
    <path d={ARCHES.map((x) => `M${x - 15} 14A15 16 0 0 1 ${x + 15} 14`).join('')} fill="none" strokeWidth=".45" />
    <path d={ARCHES.slice(0, -1).map((x) => `M${x + 13.5} 34V8Q${x + 16.5} 3 ${x + 19.5} 8V34Z`).join('')} fill={PIERRE_OMBRE} strokeWidth=".5" />
    <path d="M-150 38h44M-90 42h60M-10 38h40M46 43h54M112 38h40M-130 47h30M10 48h36" fill="none" stroke="var(--trait-clair)" strokeWidth=".8" />
    </g>
  </g>
);

const FLAMME = 'M0 2C-7 -8 -7 -30 0 -58C7 -30 7 -8 0 2Z';

/** Cyprès élancé. */
export const Cypres = ({ transform }: { transform: string }) => (
  <g transform={transform} strokeLinecap="round" fill="none">
    <path d="M0 8V0" stroke={ENCRE} strokeWidth="1.2" />
    <path d={FLAMME} fill="var(--feuille)" stroke="var(--feuille-trait)" strokeWidth=".6" />
    <path d="M0 -4V-48M-2 -8Q-4 -22 -1 -38M2 -8Q4 -22 1 -38M-4 -10Q-5 -18 -3.5 -26M4 -10Q5 -18 3.5 -26" stroke="var(--feuille-trait)" strokeWidth=".45" />
  </g>
);

interface VignesProps {
  /** Hauteur du sol, en fonction de x. */
  sol: (x: number) => number;
  de: number;
  a: number;
  rangs?: number;
}

/** Rangs de vigne qui suivent la courbe d'une colline, plus grands vers l'avant. */
export const Vignes = ({ sol, de, a, rangs = 4 }: VignesProps) => (
  <g strokeLinecap="round" fill="none">
    {Array.from({ length: rangs }, (_, rang) => {
      const taille = 0.62 + rang * 0.16;
      const pas = 15 * taille;
      const bas = 9 + rang * (10 + rang * 1.8);
      const pieds = Array.from({ length: Math.floor((a - de) / pas) }, (_, i) => de + (i + (rang % 2) / 2) * pas);
      // Arrondi : ces tracés sont écrits dans le HTML de la page.
      const t = (n: number) => Number((n * taille).toFixed(2));
      const place = (x: number) => `${x.toFixed(1)} ${(sol(x) + bas).toFixed(1)}`;
      return (
        <g key={rang} className="rang-vigne" style={{ '--i': rang } as React.CSSProperties}>
          <path d={`M${pieds.map(place).join('L')}`} stroke="var(--trait)" strokeWidth=".5" />
          <path
            d={pieds.map((x) => `M${place(x)}q${t(1)} ${t(-3)} 0 ${t(-6)}`).join('')}
            stroke={ENCRE}
            strokeWidth={0.9 * taille + 0.2}
          />
          <path
            d={pieds
              .map((x) => `M${place(x)}m${t(-6.2)} ${t(-6.5)}c${t(-0.4)} ${t(-5.4)} ${t(3)} ${t(-6.6)} ${t(6.2)} ${t(-6.6)}s${t(6.6)} ${t(1.2)} ${t(6.2)} ${t(6.6)}c${t(-2)} ${t(2.4)} ${t(-10.4)} ${t(2.4)} ${t(-12.4)} 0`)
              .join('')}
            fill="var(--feuille)"
            stroke="var(--feuille-trait)"
            strokeWidth=".45"
          />
        </g>
      );
    })}
  </g>
);

const cadre = {
  className: 'aspect-[2/1] w-full md:aspect-[3/2] bg-[var(--ciel-cadre)]',
  viewBox: '0 0 480 320',
  preserveAspectRatio: 'xMidYMax slice',
  'aria-hidden': true,
  focusable: false,
} as const;

const Soleil = ({ x, y }: { x: number; y: number }) => (
  <>
    <circle cx={x} cy={y} r="46" fill="var(--soleil)" />
    <circle cx={x} cy={y} r="51" fill="none" stroke="var(--trait-soleil)" strokeWidth=".7" />
    <circle cx={x} cy={y} r="58" fill="none" stroke="var(--trait-soleil)" strokeWidth=".6" opacity=".5" />
  </>
);

const Platane = ({ transform }: { transform: string }) => (
  <g transform={transform} fill="none" stroke={ENCRE} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-4 0C-2 -20 -4 -34 -3 -52H3C4 -34 2 -20 4 0Z" fill="var(--pierre-ombre)" strokeWidth=".7" />
    <path d="M-34 -62C-44 -76 -32 -92 -20 -90C-16 -108 10 -112 18 -98C34 -100 44 -80 34 -66C28 -50 -26 -48 -34 -62Z" fill="var(--feuille)" stroke="var(--feuille-trait)" strokeWidth=".8" />
    <path d="M0 -50V-84M0 -58L-16 -74M0 -62L15 -78M-9 -67L-20 -66M8 -70L22 -66" strokeWidth=".7" />
    <path d="M-28 -72q4 -6 8 0M-14 -86q4 -6 8 0M4 -94q4 -6 8 0M16 -84q4 -6 8 0M-8 -76q4 -6 8 0M22 -70q4 -6 8 0" stroke="var(--feuille-trait)" strokeWidth=".6" />
  </g>
);

/** Canal du Midi et ses platanes, qui passe à Villeneuve-lès-Béziers. */
export const VueCanal = () => (
  <svg {...cadre}>
    <Soleil x={346} y={92} />
    <path d="M0 196C90 160 180 176 270 184S420 160 480 172V320H0Z" fill="var(--colline-2-bas)" />
    <path d="M0 196C90 160 180 176 270 184S420 160 480 172M0 203C90 167 180 183 270 191S420 167 480 179" fill="none" stroke="var(--trait)" strokeWidth=".7" />
    <Platane transform="translate(48 226) scale(1.05)" />
    <Platane transform="translate(116 218) scale(.86)" />
    <Platane transform="translate(436 226) scale(1.05)" />
    <Platane transform="translate(374 218) scale(.84)" />
    <path d="M0 222H480V320H0Z" fill="var(--colline-3)" />
    <path d="M150 222H338L420 320H60Z" fill="var(--eau)" stroke="var(--trait)" strokeWidth=".8" />
    <g stroke={ENCRE} strokeWidth=".9" strokeLinejoin="round" strokeLinecap="round">
      <path d="M132 232V210Q244 158 356 210V232H318Q306 184 244 184T170 232Z" fill={PIERRE} />
      <path d="M132 215Q244 164 356 215M165 232Q180 179 244 179T323 232" fill="none" strokeWidth=".5" />
      <path d="M196 191l-5 -7M212 185l-3 -8M228 181l-1 -8M244 180v-8M260 181l1 -8M276 185l3 -8M292 191l5 -7" fill="none" strokeWidth=".45" />
      <path d="M176 262H300Q312 262 316 254L308 278H186Q176 276 172 256Z" fill="var(--contour)" />
      <path d="M196 262V248H278V262Z" fill="var(--mur)" strokeWidth=".7" />
      <path d="M193 248Q238 244 282 248M208 252h8v6h-8zM226 252h8v6h-8zM244 252h8v6h-8zM262 252h8v6h-8zM178 268H311M298 262V242M298 243l12 4l-12 4" fill="none" strokeWidth=".6" />
    </g>
    <path d="M150 288h54M226 292h70M318 287h36M118 304h62M210 308h48M288 303h78" stroke="var(--trait)" strokeWidth=".7" strokeLinecap="round" />
  </svg>
);

const solVignes = (x: number) => 214 - 22 * Math.sin(x / 110 + 0.4);

/** Vignes et cyprès de la plaine biterroise. */
export const VueVignes = () => (
  <svg {...cadre}>
    <Soleil x={130} y={96} />
    <path d="M0 176C100 130 200 190 300 160S430 130 480 146V320H0Z" fill="var(--colline-1)" />
    <path d="M0 176C100 130 200 190 300 160S430 130 480 146M0 183C100 137 200 197 300 167S430 137 480 153" fill="none" stroke="var(--trait)" strokeWidth=".7" />
    <Cypres transform="translate(318 186) scale(1.15)" />
    <Cypres transform="translate(338 190) scale(.95)" />
    <Cypres transform="translate(414 212) scale(1.2)" />
    <g stroke={ENCRE} strokeWidth=".8" strokeLinejoin="round">
      <path d="M350 226V188H398V226Z" fill="var(--mur)" />
      <path d="M343 188Q353 186 357 174Q374 170 391 174Q395 186 405 188Q374 191 343 188Z" fill="var(--toit)" />
      <path d="M358 196h7v9h-7zM383 196h7v9h-7zM370 226V211Q374 206 378 211V226" fill="none" strokeWidth=".55" />
    </g>
    <path d={`M0 ${solVignes(0)}${Array.from({ length: 24 }, (_, i) => `L${(i + 1) * 20} ${solVignes((i + 1) * 20).toFixed(1)}`).join('')}V320H0Z`} fill="var(--colline-3)" />
    <Vignes sol={solVignes} de={-6} a={496} rangs={6} />
  </svg>
);
