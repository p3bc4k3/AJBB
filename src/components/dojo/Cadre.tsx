import React, { useState } from 'react';
import { useHydrate } from '../../utils/hydratation';

/** Contenu d'un autre site ; un soleil tourne tant qu'il n'est pas chargé. */
const Cadre = ({ children, src, ...reste }: React.IframeHTMLAttributes<HTMLIFrameElement>) => {
  const [charge, setCharge] = useState(false);
  // L'adresse attend React, qui sinon manquerait la fin du chargement.
  const pret = useHydrate();

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 flex h-[min(60vh,420px)] items-center justify-center transition-opacity duration-500 ${charge ? 'opacity-0' : ''}`}
      >
        <SoleilAttente />
      </span>
      <iframe {...reste} src={pret ? src : undefined} onLoad={() => pret && setCharge(true)}>
        {children}
      </iframe>
    </>
  );
};

export const SoleilAttente = () => (
  <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none" aria-hidden="true">
    <circle cx="40" cy="40" r="24" fill="var(--soleil)" />
    <circle className="soleil-attente" cx="40" cy="40" r="34" pathLength={1} stroke="var(--or-fonce)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default Cadre;
