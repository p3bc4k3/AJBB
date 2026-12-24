import React, { useEffect, useRef } from 'react';

// Ordre des ceintures de judo ; la blanche se confondrait avec le fond.
const COULEURS = ['#facc15', '#f97316', '#16a34a', '#2563eb', '#7c3f12', 'var(--encre)'];

/** Progression de lecture : une ceinture qui change de couleur en descendant la page. */
const Ceinture = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let image = 0;
    const actualiser = () => {
      image = 0;
      const course = document.documentElement.scrollHeight - window.innerHeight;
      const avancee = course > 0 ? Math.min(1, Math.max(0, window.scrollY / course)) : 0;
      const style = ref.current?.style;
      style?.setProperty('--avancee', avancee.toFixed(4));
      style?.setProperty('color', COULEURS[Math.min(COULEURS.length - 1, Math.floor(avancee * COULEURS.length))]);
    };
    const demander = () => {
      if (!image) image = requestAnimationFrame(actualiser);
    };
    actualiser();
    window.addEventListener('scroll', demander, { passive: true });
    window.addEventListener('resize', demander);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener('scroll', demander);
      window.removeEventListener('resize', demander);
    };
  }, []);

  return (
    <div ref={ref} className="ceinture" aria-hidden="true">
      <span />
      <svg viewBox="0 0 34 26" fill="currentColor">
        <path d="M12 9C8 13 5 18 3 24L8 25.5C10 19 13 15 17 11ZM22 9C26 13 29 18 31 24L26 25.5C24 19 21 15 17 11Z" />
        <rect x="10" y="1" width="14" height="12" rx="4.5" stroke="var(--papier)" strokeWidth="1" />
      </svg>
    </div>
  );
};

export default Ceinture;
