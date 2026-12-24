import React from 'react';
import { Baby, Calendar, MapPin, Medal, Trophy } from 'lucide-react';
import Paysage from './dojo/Paysage';
import Dojo from './dojo/Dojo';

const retard = (secondes: number) => ({ '--retard': `${secondes}s` }) as React.CSSProperties;

const reperes = [
  { icone: <Baby size={20} aria-hidden="true" />, label: 'De 3 à 99 ans' },
  { icone: <Trophy size={20} aria-hidden="true" />, label: 'Compétitions' },
  { icone: <MapPin size={20} aria-hidden="true" />, label: 'Bassin Biterrois' },
];

const Hero = () => (
  <section id="accueil" className="pt-[var(--hauteur-entete)]">
    <div className="relative overflow-hidden lg:h-[clamp(620px,calc(100vh-80px),760px)]">
      <Paysage className="absolute inset-x-0 bottom-0 h-[340px] w-full sm:h-[460px] lg:h-full" />

      <div className="conteneur relative h-full pb-6 lg:pb-0">
        <h1 className="hero-entree pt-6 text-[clamp(1.9rem,10vw,4.75rem)] font-black uppercase leading-[1.06] tracking-[-0.015em] text-encre lg:pt-16">
          Alliance Judo<br />
          <span>Bassin Biterrois</span>
        </h1>
        <p className="hero-entree mb-5 mt-3 text-[19px] font-medium text-encre lg:mb-8 lg:mt-5 lg:text-2xl" style={retard(0.1)}>
          Le judo pour tous, dès 3 ans.
        </p>

        <div className="hero-entree grid grid-cols-2 gap-2.5 sm:flex sm:gap-3.5" style={retard(0.2)}>
          <a href="/planning" className="btn px-2 sm:px-6">
            <Calendar size={20} aria-hidden="true" className="hidden min-[360px]:block" />
            Voir le planning
          </a>
          <a href="/inscription" className="btn btn-contour px-2 sm:px-6">
            S'inscrire
          </a>
        </div>
        <a href="/le-club" className="hero-entree lien mt-2.5 lg:mt-4" style={retard(0.3)}>
          → Découvrir nos valeurs et notre équipe
        </a>

        <Dojo className="-mx-1.5 mt-5 sm:mx-auto sm:max-w-[560px] lg:absolute lg:right-3 xl:-right-2 lg:bottom-8 lg:mt-0 lg:w-[min(640px,50vw)] lg:max-w-none">
          <img
            src="/img/main/judo.jpg"
            srcSet="/img/main/judo-480.webp 480w, /img/main/judo-960.webp 960w"
            sizes="(min-width: 640px) 360px, 55vw"
            alt="Pratique du judo - AJBB"
            width={2048}
            height={1366}
            className="h-full w-full object-cover"
          />
        </Dojo>
      </div>
    </div>

    <div className="bg-surface py-10 lg:py-14">
      <div className="conteneur">
        <ul className="mb-7 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] font-bold leading-tight text-encre sm:flex sm:flex-wrap sm:gap-x-10">
          <li className="flex items-center gap-2.5">
            <img src="/img/Logo.png" alt="AJBB" width={749} height={410} className="h-5 w-auto" />
            Club de Judo
          </li>
          {reperes.map(({ icone, label }) => (
            <li key={label} className="flex items-center gap-2.5 [&>svg]:shrink-0 [&>svg]:text-or-fonce">
              {icone}
              {label}
            </li>
          ))}
        </ul>
        <div className="grid gap-4 md:grid-cols-[1.3fr_1fr_1fr] md:gap-10 [&_svg]:mt-1 [&_svg]:shrink-0 [&_svg]:text-or-fonce">
          <p>
            Rejoignez l'Alliance Judo Bassin Biterrois ! Des cours de judo pour tous,
            dès 3 ans, dans une ambiance familiale et dynamique.
          </p>
          <p className="flex gap-3">
            <Medal size={20} aria-hidden="true" />
            Cours accessibles dès 3 ans jusqu'à l'âge adulte, en loisir ou en compétition
          </p>
          <p className="flex gap-3">
            <MapPin size={20} aria-hidden="true" />
            Villeneuve-lès-Béziers, Sauvian et Thézan-lès-Béziers, près de Béziers
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
