import React from 'react';
import Glisseur from './Glisseur';

interface ChoixProps<T extends string> {
  options: { cle: T; label: string; icone: React.ReactNode }[];
  valeur: T;
  onChange: (cle: T) => void;
  className?: string;
}

/** Sélecteur dont le fond glisse jusqu'à l'option choisie. */
const Choix = <T extends string>({ options, valeur, onChange, className = '' }: ChoixProps<T>) => (
  <div className={`relative flex gap-1 bg-[var(--creme)] p-1.5 ${
      options.length > 2 ? 'flex-col rounded-[30px] sm:w-fit sm:flex-row sm:rounded-full' : 'w-fit rounded-full'
    } ${className}`}>
    <Glisseur cible={valeur} className="!bg-or-fonce" />
    {options.map(({ cle, label, icone }) => (
      <button
        key={cle}
        type="button"
        data-glisse={cle}
        aria-pressed={valeur === cle}
        onClick={() => onChange(cle)}
        className={`relative flex min-h-[46px] items-center justify-center gap-2.5 rounded-full px-5 text-base font-bold transition-colors duration-300 ${
          valeur === cle ? 'text-sur-or' : 'text-encre hover:text-or-fonce'
        }`}
      >
        {icone}
        {label}
      </button>
    ))}
  </div>
);

export default Choix;
