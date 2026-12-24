import React from 'react';
import { presentation, values } from '../data/club';
import TitreSection from './dojo/TitreSection';
import Reveal from './dojo/Reveal';

// Textes repris à l'identique de la page Le Club.
const Presentation = () => (
  <section className="section">
    <div className="conteneur">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal>
          <h2 className="titre-section">Qui sommes-nous ?</h2>
          <p className="mb-4 mt-5 font-bold text-encre lg:text-lg">Bienvenue à l'Alliance Judo Bassin Biterrois</p>
          <div className="space-y-4">
            <p>{presentation[0]}</p>
            <p>{presentation[2]}</p>
          </div>
          <a href="/le-club" className="lien mt-5">
            Le Club
          </a>
        </Reveal>
        <Reveal rang={1} className="border-[6px] border-encre bg-encre lg:border-[10px]">
          <img
            src="/img/main/stage-toussaint-2025-1200.webp"
            srcSet="/img/main/stage-toussaint-2025-640.webp 640w, /img/main/stage-toussaint-2025-1200.webp 1200w"
            sizes="(min-width: 1024px) 600px, 100vw"
            alt="Judokas à l'entraînement sur le tatami pendant le stage de la Toussaint 2025"
            width={1200}
            height={800}
            loading="lazy"
            className="block h-auto w-full"
          />
        </Reveal>
      </div>

      <div className="mt-16 lg:mt-28">
        <TitreSection titre="Nos valeurs" intro="Les fondamentaux du judo que nous transmettons sur le tatami" />
        {/* Quadrillage de porte shoji */}
        <Reveal className="grid gap-[3px] border-[3px] border-encre bg-encre sm:grid-cols-6 lg:grid-cols-5">
          {values.map(({ icon: Icone, title, description }, index) => (
            <div key={title} className={`bg-surface p-6 lg:col-span-1 lg:py-10 ${index < 3 ? 'sm:col-span-2' : 'sm:col-span-3'}`}>
              <div className="flex items-center gap-3 lg:block">
                <Icone size={26} aria-hidden="true" className="shrink-0 text-or-fonce lg:mb-6" />
                <h3 className="titre-carte">{title}</h3>
              </div>
              <p className="mt-2 text-base leading-relaxed">{description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  </section>
);

export default Presentation;
