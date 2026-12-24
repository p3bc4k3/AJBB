import React from 'react';
import { Calendar } from 'lucide-react';
import { objectifs } from '../data/club';
import { trainingSchedule } from '../data/planning';
import TitreSection from './dojo/TitreSection';
import Reveal from './dojo/Reveal';

// Horaires lus dans les données du planning, descriptions dans celles du club.
// La catégorie du planning (« Baby ») est le début du titre (« Baby judo (dès 3 ans) »).
const pratiques = trainingSchedule.map((cours) => {
  const objectif = objectifs.find(({ title }) => title.startsWith(cours.category));
  return { ...cours, titre: objectif?.title ?? cours.category, description: objectif?.description };
});

const Cours = () => (
  <section className="section">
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

      <div className="grid gap-5 md:grid-cols-2">
        {pratiques.map(({ category, titre, description, year, sessions, color }, index) => (
          <Reveal key={category} rang={index % 2}>
            <div className="carte h-full border-t-[6px] p-6 lg:p-8" style={{ borderTopColor: color }}>
              <h3 className="titre-carte">{titre}</h3>
              <p className="mt-1 font-medium text-encre">Année de naissance : {year}</p>
              {description && <p className="mt-3">{description}</p>}
              <ul className="mt-5 border-t border-bordure">
                {sessions.map(({ day, time, location }) => (
                  <li
                    key={day + time + location}
                    className="grid grid-cols-[5.5rem_1fr] gap-x-3 border-b border-bordure py-2.5 leading-snug sm:grid-cols-[5.5rem_7.5rem_1fr]"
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
