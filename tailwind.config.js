/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Les valeurs sont définies une seule fois, dans src/index.css.
      colors: {
        papier: 'var(--papier)',
        surface: 'var(--surface)',
        encre: 'var(--encre)',
        texte: 'var(--texte)',
        or: 'var(--or)',
        'or-fonce': 'var(--or-fonce)',
        bordure: 'var(--bordure)',
        nuit: 'var(--nuit)',
        'sur-or': 'var(--sur-or)',
        'sur-encre': 'var(--sur-encre)',
      },
      fontFamily: {
        zen: ['"Zen Kaku Gothic New"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
