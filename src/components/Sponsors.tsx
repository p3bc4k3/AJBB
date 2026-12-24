import React from 'react';
import TitreSection from './dojo/TitreSection';
import LogosPartenaires from './dojo/LogosPartenaires';
import DevenirPartenaire from './dojo/DevenirPartenaire';
import Reveal from './dojo/Reveal';

const Sponsors = () => (
  <section className="section bg-surface">
    <div className="conteneur">
      <TitreSection titre="Nos partenaires" intro="Ils nous soutiennent dans notre mission" />
      <Reveal>
        <LogosPartenaires />
        <DevenirPartenaire className="mt-8" />
      </Reveal>
    </div>
  </section>
);

export default Sponsors;
