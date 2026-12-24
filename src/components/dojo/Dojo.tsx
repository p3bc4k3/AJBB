import React from 'react';

const COLONNES = [67, 498];

const Panneau = ({ x, largeur }: { x: number; largeur: number }) => {
  const pas = largeur / Math.round(largeur / 25);
  const verticales = Array.from({ length: Math.round(largeur / pas) - 1 }, (_, i) => x + pas * (i + 1));
  const horizontales = [150, 188, 226, 264, 302, 340];
  return (
    <>
      <rect x={x} y="150" width={largeur} height="232" fill="#fffef6" />
      <path
        d={
          verticales.map((v) => `M${v} 150V340`).join('') +
          horizontales.map((h) => `M${x} ${h}h${largeur}`).join('')
        }
        stroke="#1f2937"
        strokeWidth="2"
      />
      <rect x={x} y="341" width={largeur} height="41" fill="#e7c981" />
    </>
  );
};

/** Dojo dont les portes coulissent au chargement et découvrent la photo. */
const Dojo = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative aspect-[640/424] ${className}`}>
    <div className="absolute left-[23.4%] top-[35.3%] h-[55%] w-[53.2%] overflow-hidden bg-encre">{children}</div>
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 640 424" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="ouverture-dojo">
          <rect x="150" y="150" width="340" height="232" />
        </clipPath>
      </defs>
      <g clipPath="url(#ouverture-dojo)">
        <g className="porte-gauche">
          <Panneau x={150} largeur={170} />
          <rect x="314" y="150" width="6" height="232" fill="#1f2937" />
        </g>
        <g className="porte-droite">
          <Panneau x={320} largeur={170} />
          <rect x="320" y="150" width="6" height="232" fill="#1f2937" />
        </g>
      </g>
      {COLONNES.map((x) => (
        <Panneau key={x} x={x} largeur={75} />
      ))}
      <g fill="#1f2937">
        <rect x="58" y="126" width="524" height="25" />
        <rect x="58" y="136" width="9" height="250" />
        <rect x="573" y="136" width="9" height="250" />
        <rect x="142" y="150" width="9" height="236" />
        <rect x="489" y="150" width="9" height="236" />
        <rect x="60" y="395" width="12" height="29" />
        <rect x="230" y="395" width="12" height="29" />
        <rect x="398" y="395" width="12" height="29" />
        <rect x="568" y="395" width="12" height="29" />
      </g>
      <path d="M24 137Q320 118 616 137" stroke="var(--or)" strokeWidth="3" fill="none" />
      <g fill="var(--encre)">
        <rect x="138" y="24" width="364" height="13" rx="3" />
        <path d="M150 34H490L519 71 518 80H122L121 71Z" />
        <path d="M0 128Q78 116 122 70H518Q562 116 640 128L636 142Q320 122 4 142Z" />
        <rect x="30" y="382" width="580" height="13" />
      </g>
      <rect x="246" y="405" width="148" height="19" fill="var(--or-fonce)" />
    </svg>
  </div>
);

export default Dojo;
