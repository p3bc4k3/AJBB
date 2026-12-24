import React, { useState } from 'react';
import { Sponsor, sponsors } from '../../data/sponsors';

const Logo = ({ sponsor, compact }: { sponsor: Sponsor; compact: boolean }) => {
  const [erreur, setErreur] = useState(false);
  const contenu = erreur ? (
    <span className="text-center text-sm font-bold text-nuit">{sponsor.name}</span>
  ) : (
    <img
      src={sponsor.logo}
      alt={sponsor.name}
      loading="lazy"
      onError={() => setErreur(true)}
      className={`max-w-full object-contain ${compact ? 'max-h-16' : 'max-h-28'}`}
    />
  );
  const classe = `carte !bg-white flex items-center justify-center ${compact ? 'h-24 !rounded-3xl p-3 sm:w-40' : 'h-32 p-4 sm:h-44 sm:p-6'}`;

  // Dans le pied de page, les logos restent sans lien, comme aujourd'hui.
  return sponsor.url && !compact ? (
    <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className={classe}>
      {contenu}
    </a>
  ) : (
    <div className={classe}>{contenu}</div>
  );
};

const LogosPartenaires = ({ compact = false }: { compact?: boolean }) => (
  <div className={compact ? 'grid grid-cols-2 gap-4 sm:flex sm:flex-wrap' : 'grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3'}>
    {sponsors.map((sponsor) => (
      <Logo key={sponsor.name} sponsor={sponsor} compact={compact} />
    ))}
  </div>
);

export default LogosPartenaires;
