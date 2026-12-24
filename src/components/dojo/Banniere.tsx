import React from 'react';
import { Pagode, Pin } from './Pagode';
import { Cathedrale, Cypres, PontVieux, Vignes } from './Biterrois';
import Mots from './Mots';

export type Decor = 'pagode' | 'cathedrale' | 'pont' | 'vignes' | 'rencontre' | 'pins';

const CRETES = [
  'M0 214C220 150 420 236 700 196S1150 120 1440 176',
  'M0 262C260 300 480 214 760 236S1200 282 1440 218',
  'M0 316C300 262 560 336 860 318S1260 262 1440 300',
];

// Hauteur approchée de la deuxième crête sous les vignes.
const solVignes = (x: number) => 240 + 20 * Math.sin((x - 640) / 250);

const plan = (course: number, retard = 0) =>
  ({ '--course': course, '--retard': `${retard}s` }) as React.CSSProperties;

const DECORS: Record<Decor, React.ReactNode> = {
  pagode: (
    <>
      <Pin transform="translate(924 262) scale(.86)" />
      <Pagode transform="translate(1046 258) scale(.7)" />
      <Pin transform="translate(1158 264) scale(.7)" />
    </>
  ),
  cathedrale: (
    <>
      <Cypres transform="translate(870 268) scale(1.05)" />
      <Cypres transform="translate(892 270) scale(.8)" />
      <Cathedrale transform="translate(1046 222) scale(1.08)" />
      <Cypres transform="translate(1222 274) scale(.95)" />
    </>
  ),
  pont: (
    <>
      <Cathedrale transform="translate(1176 184) scale(.62)" />
      <PontVieux transform="translate(1010 256) scale(1.02)" />
      <Cypres transform="translate(808 262) scale(.95)" />
    </>
  ),
  vignes: (
    <>
      <Cypres transform="translate(918 214) scale(.95)" />
      <Cypres transform="translate(1168 236) scale(1.1)" />
      <Vignes sol={solVignes} de={640} a={1440} rangs={5} />
    </>
  ),
  rencontre: (
    <>
      <Cathedrale transform="translate(930 226) scale(.88)" />
      <Pagode transform="translate(1136 264) scale(.62)" />
      <Pin transform="translate(1214 270) scale(.72)" />
    </>
  ),
  pins: (
    <>
      <Pin transform="translate(948 260) scale(1.1)" />
      <Pin transform="translate(1066 264) scale(1.5)" />
      <Cypres transform="translate(1166 270) scale(1.2)" />
    </>
  ),
};

const Crete = ({ trace, fond, trait, lignes }: { trace: string; fond: string; trait: string; lignes: number }) => (
  <>
    <path d={`${trace}V401H0Z`} fill={fond} />
    <g fill="none" stroke={trait} strokeWidth=".8">
      {Array.from({ length: lignes }, (_, i) => (
        <path key={i} d={trace} transform={`translate(0 ${i * (6 + i)})`} opacity={0.65 * (1 - i / lignes)} />
      ))}
    </g>
  </>
);

/** Haut des pages internes : titre et paysage, sur un seul écran. */
const Banniere = ({ titre, intro, decor }: { titre: string; intro: string; decor: Decor }) => (
  <section
    data-hero
    className="scene relative overflow-hidden bg-gradient-to-b from-papier to-[var(--ciel-bas)] pt-[var(--hauteur-entete)] lg:min-h-[max(500px,30vw)]"
  >
    <div className="conteneur relative z-10 pt-8 text-center lg:pt-20 lg:text-left">
      <h1 className="titre-hero mx-auto max-w-2xl text-[clamp(1.85rem,8.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.015em] text-encre [text-wrap:balance] lg:mx-0 lg:max-w-[min(560px,44vw)] lg:text-[3.5rem]">
        <Mots texte={titre} />
      </h1>
      <p className="hero-entree mx-auto mt-4 max-w-xl text-lg font-medium text-encre lg:mx-0 lg:max-w-[min(480px,38vw)]" style={plan(0, 0.5)}>
        {intro}
      </p>
    </div>
    <svg
      className="relative mt-2 block h-52 w-full sm:h-64 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[max(420px,28vw)]"
      viewBox="0 0 1440 400"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <g className="plan" style={plan(60)}>
        <g className="soleil-leve">
          <circle cx="1046" cy="172" r="112" fill="var(--soleil)" />
          <g fill="none" stroke="var(--trait-soleil)" strokeWidth=".8">
            <circle cx="1046" cy="172" r="119" />
            <circle cx="1046" cy="172" r="128" opacity=".55" />
            <circle cx="1046" cy="172" r="140" opacity=".3" />
          </g>
        </g>
      </g>
      <g className="plan" style={plan(36)}>
        <g className="colline">
          <Crete trace={CRETES[0]} fond="var(--colline-1)" trait="var(--trait-clair)" lignes={6} />
        </g>
      </g>
      <g className="plan" style={plan(18)}>
        <g className="colline" style={plan(0, 0.1)}>
          <Crete trace={CRETES[1]} fond="var(--colline-2)" trait="var(--trait)" lignes={6} />
          {DECORS[decor]}
        </g>
      </g>
      <g className="colline" style={plan(0, 0.2)}>
        <Crete trace={CRETES[2]} fond="var(--colline-3)" trait="var(--trait)" lignes={5} />
      </g>
    </svg>
  </section>
);

export default Banniere;
