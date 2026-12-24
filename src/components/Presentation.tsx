import React from 'react';
import { presentation, values } from '../data/club';
import TitreSection from './dojo/TitreSection';
import Vague from './dojo/Vague';
import Mots from './dojo/Mots';
import Photo from './dojo/Photo';
import Reveal from './dojo/Reveal';

// Textes repris à l'identique de la page Le Club.
const Presentation = () => (
  <section className="section">
    <Vague forme={1} className="text-papier" />
    <div className="conteneur">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal effet="gauche">
          <h2 className="titre-section trait-titre">
            <Mots texte="Qui sommes-nous ?" />
          </h2>
          <p className="mb-4 mt-7 font-bold text-encre lg:text-lg">Bienvenue à l'Alliance Judo Bassin Biterrois</p>
          <div className="space-y-4">
            <p>{presentation[0]}</p>
            <p>{presentation[2]}</p>
          </div>
          <a href="/le-club" className="lien mt-5">
            Le Club
          </a>
        </Reveal>
        <Reveal rang={1} effet="droite" className="mx-auto w-full max-w-[620px]">
          <div data-defile className="relative">
          <span aria-hidden="true" className="anneau galet absolute -inset-2 border border-or lg:-inset-3" />
          <span aria-hidden="true" className="anneau anneau-lent galet absolute -inset-3 border border-[#e6c27a] lg:-inset-6" />
          <div className="galet relative aspect-[6/5] overflow-hidden">
          <Photo
            src="/img/main/stage-toussaint-2025-1200.webp"
            srcSet="/img/main/stage-toussaint-2025-640.webp 640w, /img/main/stage-toussaint-2025-1200.webp 1200w"
            sizes="(min-width: 1024px) 600px, 100vw"
            alt="Judokas à l'entraînement sur le tatami pendant le stage de la Toussaint 2025"
            width={1200}
            height={800}
            loading="lazy"
            className="photo-defile block h-full w-full object-cover"
          />
          </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-16 lg:mt-28">
        <TitreSection titre="Nos valeurs" intro="Les fondamentaux du judo que nous transmettons sur le tatami" />
        <Reveal className="suite grid gap-x-8 gap-y-10 sm:grid-cols-6 lg:grid-cols-5">
          {values.map(({ icon: Icone, title, description }, index) => (
            <div key={title} className={`flex gap-5 sm:block sm:text-center lg:col-span-1 ${index < 3 ? 'sm:col-span-2' : 'sm:col-span-3'}`}>
              <span className="pastille shrink-0 sm:mx-auto sm:mb-5 lg:h-20 lg:w-20">
                <Icone size={28} aria-hidden="true" />
              </span>
              <div>
                <h3 className="titre-carte">{title}</h3>
                <p className="mt-1.5 text-base leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  </section>
);

export default Presentation;
