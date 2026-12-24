import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../utils/theme';

const BoutonTheme = () => {
  const { theme, basculer } = useTheme();
  const sombre = theme === 'sombre';
  const libelle = sombre ? 'Passer au thème clair' : 'Passer au thème sombre';

  return (
    <button
      type="button"
      aria-label={libelle}
      title={libelle}
      onClick={(event) => basculer(event.currentTarget)}
      className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full text-encre transition-colors duration-300 hover:bg-[var(--creme-vif)]"
    >
      <Sun size={22} aria-hidden="true" className={`astre ${sombre ? 'astre-couche' : ''}`} />
      <Moon size={22} aria-hidden="true" className={`astre ${sombre ? '' : 'astre-couche'}`} />
    </button>
  );
};

export default BoutonTheme;
