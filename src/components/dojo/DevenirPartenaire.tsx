import React from 'react';

const MAILTO =
  "mailto:alliancejudobassinbiterrois@gmail.com?subject=Demande de partenariat AJBB&body=Bonjour,%0D%0A%0D%0AJe souhaite obtenir des informations sur les possibilités de partenariat avec l'Alliance Judo Bassin Biterrois.%0D%0A%0D%0ACordialement";

const DevenirPartenaire = ({ className = '', classeBouton = 'text-encre' }: { className?: string; classeBouton?: string }) => (
  <p className={className}>
    Vous souhaitez devenir partenaire ?{' '}
    <button
      type="button"
      onClick={() => {
        window.location.href = MAILTO;
      }}
      className={`min-h-[44px] font-bold underline decoration-or decoration-2 underline-offset-4 ${classeBouton}`}
    >
      Contactez-nous
    </button>
  </p>
);

export default DevenirPartenaire;
