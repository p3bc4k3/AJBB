import React from 'react';
import { useMouvement } from '../../utils/mouvement';
import EnTete from './EnTete';
import PiedDePage from './PiedDePage';

/** Enveloppe des pages internes : en-tête, contenu, pied de page et mouvements. */
const PageDojo = ({ children }: { children: React.ReactNode }) => {
  useMouvement();

  return (
    <div className="theme-dojo">
      <EnTete />
      <main>{children}</main>
      <PiedDePage />
    </div>
  );
};

export default PageDojo;
