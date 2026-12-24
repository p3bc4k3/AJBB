import React from 'react';
import Cadre from '../components/dojo/Cadre';
import EnTete from '../components/dojo/EnTete';

const Quiz = () => (
  <div className="theme-dojo">
    <EnTete />
    <main className="fixed inset-x-0 bottom-0 top-[var(--hauteur-entete)]">
      <Cadre
        src="https://quizz.sharejudo.com"
        title="Quiz Culture Judo"
        allow="clipboard-write"
        className="relative block h-full w-full border-0"
      />
    </main>
  </div>
);

export default Quiz;
