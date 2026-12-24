import React from 'react';
import { Calendar } from 'lucide-react';
import { objectifs } from '../data/club';
import { trainingSchedule } from '../data/planning';
import TitreSection from './dojo/TitreSection';
import Vague from './dojo/Vague';
import Reveal from './dojo/Reveal';

// Horaires lus dans les données du planning, descriptions dans celles du club.
// La catégorie du planning (« Baby ») est le début du titre (« Baby judo (dès 3 ans) »).
const pratiques = trainingSchedule.map((cours) => {
  const objectif = objectifs.find(({ title }) => title.startsWith(cours.category));
  return { ...cours, titre: objectif?.title ?? cours.category, description: objectif?.description };
});

const Cours = () => (
  <section className="section">
    <Vague forme={1} className="text-papier" />
    <div className="conteneur">
      <TitreSection
        titre="Planning des entraînements"
        intro="Retrouvez tous nos cours organisés par catégorie d'âge, jour ou lieu"
      >
        <a href="/planning" className="btn self-start lg:self-auto">
          <Calendar size={20} aria-hidden="true" />
          Voir le planning
        </a>
      </TitreSection>

      <div className="grid gap-7 md:grid-cols-2">
        {pratiques.map(({ category, titre, description, year, sessions, color }, index) => (
          <Reveal key={category} rang={index % 2} effet={index % 2 ? 'droite' : 'gauche'}>
            <div className="carte relative h-full overflow-hidden p-7 lg:p-10">
              <span
                aria-hidden="true"
                className="galet absolute -right-10 -top-12 h-28 w-32 lg:-right-12 lg:-top-14 lg:h-40 lg:w-44 opacity-20"
                style={{ backgroundColor: color }}
              />
              <h3 className="titre-carte relative pr-16">{titre}</h3>
              <p className="relative mt-1 pr-16 font-medium text-encre">Année de naissance : {year}</p>
              {description && <p className="mt-3">{description}</p>}
              <ul className="suite mt-5 space-y-1">
                {sessions.map(({ day, time, location }) => (
                  <li
                    key={day + time + location}
                    className="grid grid-cols-[5.5rem_1fr] gap-x-3 py-1.5 leading-snug sm:grid-cols-[5.5rem_7.5rem_1fr]"
                  >
                    <span className="font-bold text-encre">{day}</span>
                    <span className="font-bold tabular-nums text-encre">{time}</span>
                    <span className="col-start-2 text-base sm:col-start-3">{location}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Cours;
