import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { LisiereMontagnes } from './dojo/Paysage';
import Reveal from './dojo/Reveal';

const AppelInscription = () => (
  <section className="overflow-hidden bg-or">
    <LisiereMontagnes className="block h-32 w-full bg-surface lg:h-[200px]" />
    <div className="conteneur pb-16 pt-12 lg:pb-28 lg:pt-20">
      <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-2xl text-encre">
          <h2 className="text-[2.25rem] font-black leading-[1.08] tracking-[-0.015em] lg:text-[3.5rem]">
            Envie de nous rejoindre ?
          </h2>
          <p className="mt-4 text-lg font-medium lg:text-xl">
            Venez découvrir le judo à l'AJBB, quel que soit votre âge ou votre niveau.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="/inscription" className="btn btn-encre min-h-[56px] px-8">
            <Calendar size={20} aria-hidden="true" />
            S'inscrire
          </a>
          <a href="tel:0645880184" className="btn btn-contour min-h-[56px] px-8">
            <Phone size={20} aria-hidden="true" />
            Nous contacter
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default AppelInscription;
