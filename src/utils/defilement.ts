export const mouvementReduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Fait défiler jusqu'à une section ; la hauteur de l'en-tête est prise en
// compte par `scroll-margin-top` dans index.css.
export const allerASection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: mouvementReduit() ? 'auto' : 'smooth' });
};
