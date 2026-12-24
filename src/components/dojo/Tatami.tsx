import React from 'react';

// Disposition traditionnelle des tatamis, pour les dojos sans photo.
const NATTES = [
  [0, 0, 50, 100], [50, 0, 100, 50], [150, 0, 100, 50], [250, 0, 50, 100],
  [50, 50, 50, 100], [100, 50, 100, 50], [100, 100, 100, 50], [200, 50, 50, 100],
  [0, 100, 50, 100], [50, 150, 100, 50], [150, 150, 100, 50], [250, 100, 50, 100],
];

const Tatami = () => (
  <svg className="block aspect-[3/2] w-full" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="300" height="200" fill="var(--encre)" />
    {NATTES.map(([x, y, largeur, hauteur], index) => {
      const horizontale = largeur > hauteur;
      return (
        <g key={index}>
          <rect x={x + 0.75} y={y + 0.75} width={largeur - 1.5} height={hauteur - 1.5} fill={horizontale ? 'var(--plan-1)' : 'var(--plan-2)'} />
          {/* Lisière de tissu sur les grands côtés */}
          <rect x={x + 0.75} y={y + 0.75} width={horizontale ? largeur - 1.5 : 4} height={horizontale ? 4 : hauteur - 1.5} fill="var(--or-fonce)" />
          <rect
            x={horizontale ? x + 0.75 : x + largeur - 4.75}
            y={horizontale ? y + hauteur - 4.75 : y + 0.75}
            width={horizontale ? largeur - 1.5 : 4}
            height={horizontale ? 4 : hauteur - 1.5}
            fill="var(--or-fonce)"
          />
        </g>
      );
    })}
  </svg>
);

export default Tatami;
