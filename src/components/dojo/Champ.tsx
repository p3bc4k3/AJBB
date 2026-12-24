import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';

interface ListeProps {
  label: string;
  valeur: string;
  onChange: (valeur: string) => void;
  children: React.ReactNode;
}

/** Liste déroulante native, avec son libellé. */
export const Liste = ({ label, valeur, onChange, children }: ListeProps) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-bold text-encre">{label}</label>
      <div className="relative">
        <select id={id} value={valeur} onChange={(e) => onChange(e.target.value)} className="champ appearance-none pr-11">
          {children}
        </select>
        <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-or-fonce" />
      </div>
    </div>
  );
};

export const ChampDate = ({ label, valeur, onChange }: Omit<ListeProps, 'children'>) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-bold text-encre">{label}</label>
      <input id={id} type="date" value={valeur} onChange={(e) => onChange(e.target.value)} className="champ" />
    </div>
  );
};
