import React from 'react';
import Reveal from './Reveal';

interface TitreSectionProps {
  titre: string;
  intro?: string;
  children?: React.ReactNode;
}

const TitreSection = ({ titre, intro, children }: TitreSectionProps) => (
  <Reveal className="mb-9 flex flex-col gap-x-10 gap-y-3 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-2xl">
      <h2 className="titre-section">{titre}</h2>
      {intro && <p className="mt-3 lg:text-lg">{intro}</p>}
    </div>
    {children}
  </Reveal>
);

export default TitreSection;
