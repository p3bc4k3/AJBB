import React from 'react';

/** Texte découpé en mots qui montent l'un après l'autre (classes `mot`). Le contenu reste identique. */
const Mots = ({ texte, depuis = 0 }: { texte: string; depuis?: number }) => (
  <>
    {texte.split(' ').map((mot, i) => (
      <React.Fragment key={i}>
        {i > 0 && ' '}
        <span className="mot">
          <span style={{ '--i': i + depuis } as React.CSSProperties}>{mot}</span>
        </span>
      </React.Fragment>
    ))}
  </>
);

export default Mots;
