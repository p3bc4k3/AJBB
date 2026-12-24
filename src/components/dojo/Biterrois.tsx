import React from 'react';

const ENCRE = '#4a2b0f';
const PIERRE = '#fbe8bd';
const PIERRE_OMBRE = '#f0d197';

// Créneaux de gauche à droite, en partant du point courant.
const creneaux = (nombre: number, largeur: number, hauteur = 3) => {
  const pas = largeur / (nombre * 2 - 1);
  return Array.from({ length: nombre }, (_, i) => `v${-hauteur}h${pas}v${hauteur}${i < nombre - 1 ? `h${pas}` : ''}`).join('');
};

const ogive = (x: number, bas: number, largeur: number, hauteur: number) => {
  const d = largeur / 2;
  return `M${x - d} ${bas}V${bas - hauteur + largeur * 0.8}Q${x - d} ${bas - hauteur + 1} ${x} ${bas - hauteur}Q${x + d} ${bas - hauteur + 1} ${x + d} ${bas - hauteur + largeur * 0.8}V${bas}Z`;
};

const RAYONS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * Math.PI) / 6;
  return `M${(-37 + Math.cos(angle) * 3).toFixed(1)} ${(-60 + Math.sin(angle) * 3).toFixed(1)}L${(-37 + Math.cos(angle) * 10).toFixed(1)} ${(-60 + Math.sin(angle) * 10).toFixed(1)}`;
}).join('');

/** Cathédrale Saint-Nazaire de Béziers, stylisée au trait fin, sur ses remparts. */
export const Cathedrale = ({ transform }: { transform: string }) => (
  <g transform={transform} fill={PIERRE} stroke={ENCRE} strokeWidth=".8" strokeLinecap="round" strokeLinejoin="round">
    {/* Clocher et son campanile de fer */}
    <path d="M-7 0V-122H19V0Z" />
    <path d={`M-9 -122${creneaux(5, 30, 3)}V-119H-9Z`} />
    <path d="M-7 -84H19M-7 -46H19" strokeWidth=".5" />
    <path d={ogive(1, -90, 6, 24) + ogive(11, -90, 6, 24) + ogive(6, -54, 5, 18)} fill="#8a5a2a" strokeWidth=".5" />
    <path d="M-1 -125V-133Q6 -146 13 -133V-125M6 -140V-152M3.4 -148.500H8.600M2 -125V-134M10 -125V-134" fill="none" strokeWidth=".6" />
    <path d="M4 -129Q4 -134 6 -134T8 -129Z" fill="#c98f33" strokeWidth=".4" />

    {/* Nef, contreforts et chevet */}
    <path d="M19 0V-66H74V0Z" />
    <path d="M17 -66L22 -76H72L77 -66Z" fill="#d99a55" />
    <path d="M27 -75L24 -67M34 -75L32 -67M41 -75L40 -67M48 -75V-67M55 -75L56 -67M62 -75L64 -67M69 -75L72 -67" fill="none" strokeWidth=".4" />
    <path d={ogive(29, -14, 6, 42) + ogive(46.5, -14, 6, 42) + ogive(64, -14, 6, 42)} fill="#d9a95c" strokeWidth=".5" />
    <path d="M29 -14V-54M46.5 -14V-54M64 -14V-54" strokeWidth=".35" />
    <path d="M36 0V-58L38 -63L40 -58V0ZM53.5 0V-58L55.5 -63L57.5 -58V0ZM72 0V-58L74 -63L76 -58V0Z" fill={PIERRE_OMBRE} strokeWidth=".6" />
    <path d="M76 0V-50H86L94 -44V0Z" />
    <path d="M75 -50L80 -58H84L96 -44Z" fill="#d99a55" />
    <path d={ogive(82, -12, 5, 30) + ogive(90, -12, 4, 26)} fill="#d9a95c" strokeWidth=".5" />

    {/* Façade fortifiée et grande rose */}
    <path d={`M-56 0V-86${creneaux(6, 38, 4)}V0Z`} />
    <path d={`M-66 0V-96${creneaux(3, 12, 4)}V0ZM-20 0V-96${creneaux(3, 12, 4)}V0Z`} fill={PIERRE_OMBRE} />
    <path d="M-66 -88H-54M-20 -88H-8M-60 -76V-70M-14 -76V-70M-60 -48V-42M-14 -48V-42M-54 -40H-20M-54 -80H-20" fill="none" strokeWidth=".5" />
    <circle cx="-37" cy="-60" r="13" />
    <circle cx="-37" cy="-60" r="10.5" fill="#f3c566" strokeWidth=".5" />
    <path d={RAYONS} fill="none" strokeWidth=".45" />
    <circle cx="-37" cy="-60" r="3" strokeWidth=".5" />
    <path d={ogive(-37, 0, 16, 32) + ogive(-37, 0, 11, 26)} fill="#8a5a2a" strokeWidth=".6" />

    {/* Toits de la vieille ville et remparts */}
    <path d="M-104 16V-14H-84V16ZM-84 16V-22H-66V16ZM94 16V-18H112V16ZM112 16V-10H132V16Z" fill="#fff3d6" strokeWidth=".6" />
    <path d="M-107 -13L-100 -21H-88L-82 -13ZM-87 -21L-81 -29H-69L-64 -21ZM92 -17L97 -25H109L114 -17ZM110 -9L116 -17H128L135 -9Z" fill="#d99a55" strokeWidth=".6" />
    <path d="M-98 -7v5M-91 -7v5M-79 -15v5M-72 -15v5M99 -11v5M106 -11v5M118 -3v5M125 -3v5" strokeWidth="1" stroke="#8a5a2a" />
    <path d="M-112 70V2H138V70Z" fill={PIERRE_OMBRE} />
    <path d="M-112 6H138M-96 24V14Q-90 7 -84 14V24M-68 24V14Q-62 7 -56 14V24M-40 24V14Q-34 7 -28 14V24M-12 24V14Q-6 7 0 14V24M16 24V14Q22 7 28 14V24M44 24V14Q50 7 56 14V24M72 24V14Q78 7 84 14V24M100 24V14Q106 7 112 14V24" fill="none" strokeWidth=".5" />
  </g>
);

const ARCHES = Array.from({ length: 9 }, (_, i) => -132 + i * 33);

/** Pont-Vieux de Béziers au-dessus de l'Orb. */
export const PontVieux = ({ transform }: { transform: string }) => (
  <g transform={transform} stroke={ENCRE} strokeWidth=".8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-205 46C-130 12 130 10 235 40C140 62 -130 66 -205 46Z" fill="#fff4d2" stroke="none" />
    <path
      d={`M-164 34V-11Q0 -20 164 -11V34H148.5${[...ARCHES]
        .reverse()
        .map((x) => `H${x + 13}V14A13 14 0 0 0 ${x - 13} 14V34`)
        .join('')}H-164Z`}
      fill={PIERRE}
    />
    <path d="M-164 -7Q0 -16 164 -7" fill="none" strokeWidth=".5" />
    <path d={ARCHES.map((x) => `M${x - 15} 14A15 16 0 0 1 ${x + 15} 14`).join('')} fill="none" strokeWidth=".45" />
    <path d={ARCHES.slice(0, -1).map((x) => `M${x + 13.5} 34V8L${x + 16.5} 4L${x + 19.5} 8V34Z`).join('')} fill={PIERRE_OMBRE} strokeWidth=".5" />
    <path d="M-150 38h44M-90 42h60M-10 38h40M46 43h54M112 38h40M-130 47h30M10 48h36" fill="none" stroke="#c8913a" strokeWidth=".7" />
  </g>
);

const FLAMME = 'M0 2C-7 -8 -7 -30 0 -58C7 -30 7 -8 0 2Z';

/** Cyprès élancé. */
export const Cypres = ({ transform }: { transform: string }) => (
  <g transform={transform} strokeLinecap="round" fill="none">
    <path d="M0 8V0" stroke={ENCRE} strokeWidth="1.2" />
    <path d={FLAMME} fill="#8f8a3e" stroke="#5f5a22" strokeWidth=".6" />
    <path d="M0 -4V-48M-2 -8Q-4 -22 -1 -38M2 -8Q4 -22 1 -38M-4 -10Q-5 -18 -3.5 -26M4 -10Q5 -18 3.5 -26" stroke="#5f5a22" strokeWidth=".45" />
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
      const place = (x: number) => `${x.toFixed(1)} ${(sol(x) + bas).toFixed(1)}`;
      return (
        <g key={rang}>
          <path d={`M${pieds.map(place).join('L')}`} stroke="#a86f1c" strokeWidth=".5" />
          <path
            d={pieds.map((x) => `M${place(x)}q${taille} ${-3 * taille} 0 ${-6 * taille}`).join('')}
            stroke={ENCRE}
            strokeWidth={0.9 * taille + 0.2}
          />
          <path
            d={pieds
              .map((x) => `M${place(x)}m${-6 * taille} ${-6 * taille}q${taille} ${-6 * taille} ${6 * taille} ${-5 * taille}q${6 * taille} ${-taille} ${6 * taille} ${5 * taille}q${-6 * taille} ${3 * taille} ${-12 * taille} 0`)
              .join('')}
            fill="#a59c48"
            stroke="#5f5a22"
            strokeWidth=".45"
          />
        </g>
      );
    })}
  </g>
);

const cadre = {
  className: 'aspect-[3/2] w-full bg-[#fdf3d6]',
  viewBox: '0 0 480 320',
  preserveAspectRatio: 'xMidYMax slice',
  'aria-hidden': true,
  focusable: false,
} as const;

const Soleil = ({ x, y }: { x: number; y: number }) => (
  <>
    <circle cx={x} cy={y} r="46" fill="#fbd98b" />
    <circle cx={x} cy={y} r="51" fill="none" stroke="#dca544" strokeWidth=".7" />
    <circle cx={x} cy={y} r="58" fill="none" stroke="#dca544" strokeWidth=".6" opacity=".5" />
  </>
);

const Platane = ({ transform }: { transform: string }) => (
  <g transform={transform} fill="none" stroke={ENCRE} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-4 0C-2 -20 -4 -34 -3 -52H3C4 -34 2 -20 4 0Z" fill="#e9cf9d" strokeWidth=".7" />
    <path d="M-34 -62C-44 -76 -32 -92 -20 -90C-16 -108 10 -112 18 -98C34 -100 44 -80 34 -66C28 -50 -26 -48 -34 -62Z" fill="#aaa250" stroke="#5f5a22" strokeWidth=".8" />
    <path d="M0 -50V-84M0 -58L-16 -74M0 -62L15 -78M-9 -67L-20 -66M8 -70L22 -66" strokeWidth=".7" />
    <path d="M-28 -72q4 -6 8 0M-14 -86q4 -6 8 0M4 -94q4 -6 8 0M16 -84q4 -6 8 0M-8 -76q4 -6 8 0M22 -70q4 -6 8 0" stroke="#5f5a22" strokeWidth=".6" />
  </g>
);

/** Canal du Midi et ses platanes, qui passe à Villeneuve-lès-Béziers. */
export const VueCanal = () => (
  <svg {...cadre}>
    <Soleil x={346} y={92} />
    <path d="M0 196C90 160 180 176 270 184S420 160 480 172V320H0Z" fill="#f9e2ab" />
    <path d="M0 196C90 160 180 176 270 184S420 160 480 172M0 203C90 167 180 183 270 191S420 167 480 179" fill="none" stroke="#d0a050" strokeWidth=".7" />
    <Platane transform="translate(48 226) scale(1.05)" />
    <Platane transform="translate(116 218) scale(.86)" />
    <Platane transform="translate(436 226) scale(1.05)" />
    <Platane transform="translate(374 218) scale(.84)" />
    <path d="M0 222H480V320H0Z" fill="#eec677" />
    <path d="M150 222H338L420 320H60Z" fill="#fff6dc" stroke="#c8913a" strokeWidth=".8" />
    <g stroke={ENCRE} strokeWidth=".9" strokeLinejoin="round" strokeLinecap="round">
      <path d="M132 232V210Q244 158 356 210V232H318Q306 184 244 184T170 232Z" fill={PIERRE} />
      <path d="M132 215Q244 164 356 215M165 232Q180 179 244 179T323 232" fill="none" strokeWidth=".5" />
      <path d="M196 191l-5 -7M212 185l-3 -8M228 181l-1 -8M244 180v-8M260 181l1 -8M276 185l3 -8M292 191l5 -7" fill="none" strokeWidth=".45" />
      <path d="M176 262H300Q312 262 316 254L308 278H186Q176 276 172 256Z" fill="#8a4f1d" />
      <path d="M196 262V248H278V262Z" fill="#fff3d6" strokeWidth=".7" />
      <path d="M193 248H282M208 252h8v6h-8zM226 252h8v6h-8zM244 252h8v6h-8zM262 252h8v6h-8zM178 268H311M298 262V242M298 243l12 4l-12 4" fill="none" strokeWidth=".6" />
    </g>
    <path d="M150 288h54M226 292h70M318 287h36M118 304h62M210 308h48M288 303h78" stroke="#c8913a" strokeWidth=".7" strokeLinecap="round" />
  </svg>
);

const solVignes = (x: number) => 214 - 22 * Math.sin(x / 110 + 0.4);

/** Vignes et cyprès de la plaine biterroise. */
export const VueVignes = () => (
  <svg {...cadre}>
    <Soleil x={130} y={96} />
    <path d="M0 176C100 130 200 190 300 160S430 130 480 146V320H0Z" fill="#fae6b4" />
    <path d="M0 176C100 130 200 190 300 160S430 130 480 146M0 183C100 137 200 197 300 167S430 137 480 153" fill="none" stroke="#d0a050" strokeWidth=".7" />
    <Cypres transform="translate(318 186) scale(1.15)" />
    <Cypres transform="translate(338 190) scale(.95)" />
    <Cypres transform="translate(414 212) scale(1.2)" />
    <g stroke={ENCRE} strokeWidth=".8" strokeLinejoin="round">
      <path d="M350 226V186H398V226Z" fill="#fff3d6" />
      <path d="M345 187L356 172H392L403 187Z" fill="#d99a55" />
      <path d="M362 174L354 186M372 173L367 186M381 173L382 186M389 174L396 186M358 196h7v9h-7zM383 196h7v9h-7zM370 226V211Q374 206 378 211V226" fill="none" strokeWidth=".55" />
    </g>
    <path d={`M0 ${solVignes(0)}${Array.from({ length: 24 }, (_, i) => `L${(i + 1) * 20} ${solVignes((i + 1) * 20).toFixed(1)}`).join('')}V320H0Z`} fill="#eec06a" />
    <Vignes sol={solVignes} de={-6} a={496} rangs={6} />
  </svg>
);
