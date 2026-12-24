import React from 'react';
import { Calendar, GraduationCap, Phone } from 'lucide-react';
import PageDojo from '../components/dojo/PageDojo';
import Banniere from '../components/dojo/Banniere';
import { VueVignes } from '../components/dojo/Biterrois';
import Reveal from '../components/dojo/Reveal';
import TitreSection from '../components/dojo/TitreSection';
import Vague from '../components/dojo/Vague';
import AppelInscription from '../components/AppelInscription';
import { enseignants, objectifs, presentation, values } from '../data/club';

const LeClub = () => (
  <PageDojo>
    <Banniere titre="Le Club" intro="Notre histoire, nos valeurs et nos objectifs" decor="rencontre" />

    <section className="section">
      <Vague forme={1} className="text-papier" />
      <div className="conteneur grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <TitreSection titre="Qui sommes-nous ?" />
          <Reveal className="suite space-y-5">
            <p className="font-bold text-encre lg:text-lg">Bienvenue à l'Alliance Judo Bassin Biterrois</p>
            {presentation.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
        <Reveal effet="droite" className="mx-auto w-full max-w-[520px] self-center px-4">
          <div data-defile className="relative">
            <span aria-hidden="true" className="anneau galet absolute -inset-3 border border-or" />
            <span aria-hidden="true" className="anneau anneau-lent galet absolute -inset-5 border border-[var(--filet)]" />
            <div className="galet relative overflow-hidden">
              <VueVignes />
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="section bg-surface">
      <Vague className="text-surface" />
      <div className="conteneur">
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
    </section>

    <section className="section">
      <Vague forme={1} className="text-papier" />
      <div className="conteneur">
        <TitreSection titre="Nos objectifs" />
        <div className="grid gap-7 md:grid-cols-3">
          {objectifs.map(({ title, description }, index) => (
            <Reveal key={title} rang={index * 1.5} effet="grandit">
              <div className="carte h-full p-8 lg:p-10">
                <h3 className="titre-carte">{title}</h3>
                <p className="mt-3">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section bg-surface">
      <Vague className="text-surface" />
      <div className="conteneur">
        <TitreSection
          titre="Notre équipe"
          intro="Un encadrement de qualité par des enseignants diplômés et passionnés"
        />
        <div className="grid gap-7 md:max-w-4xl md:grid-cols-2">
          {enseignants.map(({ nom, role, tel, affichage }, index) => (
            <Reveal key={nom} effet={index ? 'droite' : 'gauche'}>
              <div className="carte flex h-full flex-col items-start gap-6 !bg-papier p-8 lg:p-10">
                <span className="pastille !bg-surface">
                  <GraduationCap size={28} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="titre-carte">{nom}</h3>
                  <p>{role}</p>
                </div>
                <a href={`tel:${tel}`} className="btn">
                  <Phone size={18} aria-hidden="true" />
                  {affichage}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <AppelInscription>
      <a href="/planning" className="btn btn-encre min-h-[58px] px-9">
        <Calendar size={20} aria-hidden="true" />
        Voir le planning
      </a>
      <a href="/inscription" className="btn btn-blanc min-h-[58px] px-9">
        <Phone size={20} aria-hidden="true" />
        S'inscrire
      </a>
    </AppelInscription>
  </PageDojo>
);

export default LeClub;
