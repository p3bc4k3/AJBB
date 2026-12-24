import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { Pagode, Pin } from './dojo/Pagode';
import Reveal from './dojo/Reveal';

const AppelInscription = () => (
  <section className="relative -mt-16 overflow-hidden lg:-mt-32">
    <svg className="block h-56 w-full bg-surface sm:h-72 lg:h-[400px]" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <circle cx="800" cy="210" r="120" fill="#fbd98b" />
      <path d="M0 250C240 150 420 180 640 232S1100 280 1600 170V401H0Z" fill="#fbe5b0" />
      <Pagode transform="translate(800 279) scale(.8)" />
      <Pin transform="translate(694 292) scale(.8)" />
      <Pin transform="translate(908 296) scale(.95)" />
      <path d="M0 300C260 330 460 262 760 280S1280 340 1600 252V401H0Z" fill="#f4ca78" />
      <path d="M0 340C340 280 560 360 860 356S1340 290 1600 334V401H0Z" fill="var(--dune)" />
    </svg>
    <div className="-mt-px bg-[var(--dune)]">
      <Reveal className="conteneur pb-28 pt-4 text-center text-encre sm:pb-36 lg:pb-52">
        <h2 className="text-[2.25rem] font-black leading-[1.08] tracking-[-0.015em] lg:text-[3.75rem]">
          Envie de nous rejoindre ?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg font-medium lg:text-xl">
          Venez découvrir le judo à l'AJBB, quel que soit votre âge ou votre niveau.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="/inscription" className="btn btn-encre min-h-[58px] px-9">
            <Calendar size={20} aria-hidden="true" />
            S'inscrire
          </a>
          <a href="tel:0645880184" className="btn btn-blanc min-h-[58px] px-9">
            <Phone size={20} aria-hidden="true" />
            Nous contacter
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default AppelInscription;
