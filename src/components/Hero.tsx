import React from 'react';
import { Baby, Calendar, MapPin, Medal, Trophy } from 'lucide-react';
import Paysage from './dojo/Paysage';
import Vague from './dojo/Vague';
import Mots from './dojo/Mots';
import Reveal from './dojo/Reveal';

const retard = (secondes: number) => ({ '--retard': `${secondes}s` }) as React.CSSProperties;

const reperes = [
  { icone: <Baby size={22} aria-hidden="true" />, label: 'De 3 à 99 ans' },
  { icone: <Trophy size={22} aria-hidden="true" />, label: 'Compétitions' },
  { icone: <MapPin size={22} aria-hidden="true" />, label: 'Bassin Biterrois' },
];

const Hero = () => (
  <section id="accueil" data-hero className="scene overflow-hidden bg-gradient-to-b from-papier to-[var(--ciel-bas)] pt-[var(--hauteur-entete)]">
    <div className="relative h-[clamp(230px,36vh,300px)] md:h-[clamp(300px,48vh,480px)]">
      <Paysage className="absolute inset-0 h-full w-full overflow-visible" />
      <div className="judokas-defile absolute bottom-[14%] left-1/2 h-[80%] -translate-x-1/2">
        <img
          src="/img/main/judokas-928.webp"
          srcSet="/img/main/judokas-480.webp 480w, /img/main/judokas-928.webp 928w"
          sizes="(min-width: 768px) 360px, 220px"
          alt="Pratique du judo - AJBB"
          width={928}
          height={1006}
          {...{ fetchpriority: 'high' }}
          className="judokas h-full w-auto max-w-none"
        />
      </div>
    </div>

    <div className="relative bg-[var(--dune)] pb-28 text-center sm:pb-36 lg:pb-44">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 90C260 20 420 150 700 210S1200 190 1440 90V400H0Z" fill="var(--dune-ombre)" opacity=".28" />
        <path d="M0 260C300 170 520 330 820 310S1260 210 1440 250V400H0Z" fill="var(--dune-ombre)" opacity=".32" />
        <g fill="none" stroke="var(--trait-dune)" strokeWidth=".8">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} opacity={0.5 - i * 0.075} transform={`translate(0 ${i * 9})`}>
              <path d="M0 90C260 20 420 150 700 210S1200 190 1440 90" vectorEffect="non-scaling-stroke" />
              <path d="M0 260C300 170 520 330 820 310S1260 210 1440 250" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </g>
      </svg>
      <div className="hero-texte conteneur relative">
        <h1 className="titre-hero text-[clamp(1.9rem,9.6vw,5.5rem)] font-bold uppercase leading-[1.04] tracking-[-0.015em] text-encre">
          <Mots texte="Alliance Judo" /><br />
          <span><Mots texte="Bassin Biterrois" depuis={2} /></span>
        </h1>
        <p className="hero-entree mt-3 text-[19px] font-medium text-encre lg:mt-4 lg:text-2xl" style={retard(0.75)}>
          Le judo pour tous, dès 3 ans.
        </p>
        <div className="hero-entree mt-5 flex justify-center gap-2.5 sm:gap-4 lg:mt-7" style={retard(0.9)}>
          <a href="/planning" className="btn btn-encre px-5 sm:px-8">
            <Calendar size={20} aria-hidden="true" className="hidden min-[360px]:block" />
            Voir le planning
          </a>
          <a href="/inscription" className="btn btn-blanc px-5 sm:px-8">
            S'inscrire
          </a>
        </div>
        <a href="/le-club" className="hero-entree lien mt-2.5 max-[359px]:text-[14.5px] [--trait-lien:color-mix(in_srgb,var(--encre)_50%,transparent)] hover:!text-encre lg:mt-4" style={retard(1.05)}>
          → Découvrir nos valeurs et notre équipe
        </a>
      </div>
    </div>

    <div className="relative bg-surface pb-20 pt-6 sm:pb-28 lg:pb-40 lg:pt-8">
      <Vague className="text-surface" />
      <div className="conteneur">
        <Reveal>
        <ul className="suite mx-auto grid max-w-sm grid-cols-2 gap-x-4 gap-y-7 text-center text-base font-bold leading-tight text-encre sm:max-w-4xl sm:grid-cols-4">
          <li className="flex flex-col items-center gap-3">
            <span className="pastille">
              <img src="/img/logo-320.webp" alt="AJBB" width={749} height={410} className="h-6 w-auto" />
            </span>
            Club de Judo
          </li>
          {reperes.map(({ icone, label }) => (
            <li key={label} className="flex flex-col items-center gap-3">
              <span className="pastille">{icone}</span>
              {label}
            </li>
          ))}
        </ul>
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-3xl space-y-4 text-center lg:mt-14">
          <p className="text-xl font-medium leading-relaxed text-encre lg:text-2xl lg:leading-relaxed">
            Rejoignez l'Alliance Judo Bassin Biterrois ! Des cours de judo pour tous,
            dès 3 ans, dans une ambiance familiale et dynamique.
          </p>
          <p>
            <Medal size={20} aria-hidden="true" className="mr-2 inline align-[-4px] text-or-fonce" />
            Cours accessibles dès 3 ans jusqu'à l'âge adulte, en loisir ou en compétition
          </p>
          <p>
            <MapPin size={20} aria-hidden="true" className="mr-2 inline align-[-4px] text-or-fonce" />
            Villeneuve-lès-Béziers, Sauvian et Thézan-lès-Béziers, près de Béziers
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Hero;
