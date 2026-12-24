import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { Pagode, Pin } from './dojo/Pagode';
import { Cathedrale, Cypres } from './dojo/Biterrois';
import Mots from './dojo/Mots';
import Reveal from './dojo/Reveal';

interface AppelInscriptionProps {
  titre?: string;
  description?: string;
  /** Couleur de la section qui précède. */
  fond?: string;
  /** Boutons, par défaut inscription et téléphone. */
  children?: React.ReactNode;
}

const AppelInscription = ({
  titre = 'Envie de nous rejoindre ?',
  description = "Venez découvrir le judo à l'AJBB, quel que soit votre âge ou votre niveau.",
  fond = 'bg-surface',
  children,
}: AppelInscriptionProps) => (
  <section className="relative -mt-16 overflow-hidden lg:-mt-32">
    <svg data-defile className={`block h-56 w-full sm:h-72 lg:h-[400px] ${fond}`} viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <g className="emerge" style={{ '--haut': 220 } as React.CSSProperties}>
      <circle cx="800" cy="200" r="116" fill="var(--soleil)" />
      <g fill="none" stroke="var(--trait-soleil)" strokeWidth=".9">
        <circle cx="800" cy="200" r="123" />
        <circle cx="800" cy="200" r="132" opacity=".5" />
      </g>
      </g>
      <path d="M0 250C240 150 420 180 640 232S1100 280 1600 170V401H0Z" fill="var(--colline-1)" />
      <g className="emerge" style={{ '--haut': 380 } as React.CSSProperties}>
      <Cathedrale transform="translate(712 262) scale(.86)" />
      <Cypres transform="translate(604 284) scale(.9)" />
      <Pagode transform="translate(904 280) scale(.72)" />
      <Pin transform="translate(984 292) scale(.8)" />
      </g>
      <path d="M0 300C260 330 460 262 760 280S1280 340 1600 252V401H0Z" fill="var(--colline-3-bas)" />
      <path d="M0 340C340 280 560 360 860 356S1340 290 1600 334V401H0Z" fill="var(--dune)" />
      <g fill="none" stroke="var(--trait-dune)" strokeWidth=".9">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} opacity={0.55 - i * 0.1} transform={`translate(0 ${i * 7})`}>
            <path d="M0 340C340 280 560 360 860 356S1340 290 1600 334" />
          </g>
        ))}
      </g>
    </svg>
    <div className="-mt-px bg-[var(--dune)]">
      <Reveal className="conteneur pb-28 pt-4 text-center text-encre sm:pb-36 lg:pb-52">
        <h2 className="text-[2.25rem] font-bold leading-[1.08] tracking-[-0.015em] lg:text-[3.75rem]">
          <Mots texte={titre} />
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg font-medium lg:text-xl">
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {children ?? (
            <>
              <a href="/inscription" className="btn btn-encre min-h-[58px] px-9">
                <Calendar size={20} aria-hidden="true" />
                S'inscrire
              </a>
              <a href="tel:0645880184" className="btn btn-blanc min-h-[58px] px-9">
                <Phone size={20} aria-hidden="true" />
                Nous contacter
              </a>
            </>
          )}
        </div>
      </Reveal>
    </div>
  </section>
);

export default AppelInscription;
