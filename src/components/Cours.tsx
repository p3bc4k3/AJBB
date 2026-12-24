import React from 'react';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { objectifs } from '../data/club';
import { trainingSchedule } from '../data/planning';
import TitreSection from './dojo/TitreSection';
import Vague from './dojo/Vague';
import Reveal from './dojo/Reveal';

// La catégorie du planning (« Baby ») est le début du titre du club (« Baby judo (dès 3 ans) »).
const pratiques = trainingSchedule.map(({ category, color }) => ({
  lien: `/planning?categorie=${encodeURIComponent(category)}`,
  titre: objectifs.find(({ title }) => title.startsWith(category))?.title ?? category,
  color,
}));

/** Court aperçu : les horaires sont sur la page Planning. */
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

      <Reveal className="suite flex flex-wrap gap-3 lg:gap-4">
        {pratiques.map(({ lien, titre, color }) => (
          <Link key={titre} to={lien} className="btn btn-blanc px-6 lg:min-h-[60px] lg:px-8">
            <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: color }} />
            {titre}
          </Link>
        ))}
      </Reveal>
    </div>
  </section>
);

export default Cours;
