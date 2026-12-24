import React, { useLayoutEffect, useRef, useState } from 'react';

interface Cadre {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Fond arrondi qui glisse jusqu'à l'élément `data-glisse={cible}` du même
 * parent (en `relative`). Sans cible, il s'efface sur place. Placer en premier
 * enfant, pour rester sous les libellés.
 */
const Glisseur = ({ cible, className = '' }: { cible: string | null; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [cadre, setCadre] = useState<Cadre | null>(null);
  const [pret, setPret] = useState(false);

  useLayoutEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent || !cible) {
      // La prochaine apparition se fera directement sur la nouvelle cible.
      setPret(false);
      return;
    }
    const mesurer = () => {
      const element = parent.querySelector<HTMLElement>(`[data-glisse="${cible}"]`);
      if (!element) return;
      // offset* ignore les transformations en cours, contrairement au rectangle affiché.
      let left = 0;
      let top = 0;
      for (let e: HTMLElement | null = element; e && e !== parent; e = e.offsetParent as HTMLElement | null) {
        left += e.offsetLeft;
        top += e.offsetTop;
      }
      setCadre({ left, top, width: element.offsetWidth, height: element.offsetHeight });
    };
    mesurer();
    const image = requestAnimationFrame(() => setPret(true));
    const observateur = new ResizeObserver(mesurer);
    observateur.observe(parent);
    return () => {
      cancelAnimationFrame(image);
      observateur.disconnect();
    };
  }, [cible]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`glisseur ${pret ? 'glisseur-pret' : ''} ${className}`}
      style={{ ...cadre, opacity: cible && cadre ? 1 : 0 }}
    />
  );
};

export default Glisseur;
