import React from 'react';

const TRACES = [
  ['M0 62C220 8 430 6 690 44S1190 104 1440 34V120H0Z', 'M0 84C240 34 470 40 720 72S1210 112 1440 66V120H0Z'],
  ['M0 30C260 96 470 92 740 48S1220 6 1440 58V120H0Z', 'M0 66C250 112 500 104 760 74S1230 40 1440 84V120H0Z'],
];

/**
 * Bord ondulé doublé de fines lignes, posé au-dessus d'une section, dans sa couleur (`text-…`).
 * `lisere` colore la vague arrière.
 * La section doit être en `relative`.
 */
const Vague = ({ className, forme = 0, lisere }: { className: string; forme?: 0 | 1; lisere?: string }) => (
  <svg
    data-defile
    className={`vague pointer-events-none absolute inset-x-0 bottom-full -mb-px h-10 w-full sm:h-16 lg:h-24 ${className}`}
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d={TRACES[forme][0]} fill={lisere} opacity={lisere ? 1 : 0.3} />
    <path d={TRACES[forme][1]} />
    <g fill="none" stroke="var(--trait)" strokeWidth="1">
      {[-7, -14, -21].map((ecart, i) => (
        <path
          key={ecart}
          d={TRACES[forme][1].replace('V120H0Z', '')}
          transform={`translate(0 ${ecart})`}
          opacity={0.6 - i * 0.18}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </g>
  </svg>
);

export default Vague;
