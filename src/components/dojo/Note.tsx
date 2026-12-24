import React from 'react';
import Reveal from './Reveal';

/** Encadré d'information, à la forme douce. */
const Note = ({ icone, children, className = '' }: { icone: React.ReactNode; children: React.ReactNode; className?: string }) => (
  <Reveal className={className}>
    <div className="flex flex-col gap-5 rounded-[28px] bg-[var(--creme)] p-6 sm:flex-row sm:items-start sm:gap-7 sm:p-9 lg:rounded-[36px]">
      <span className="pastille shrink-0 !bg-surface">{icone}</span>
      <div className="min-w-0">{children}</div>
    </div>
  </Reveal>
);

export default Note;
