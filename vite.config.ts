import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { SEO_ROUTES, SITE_URL, DEFAULT_OG_IMAGE } from './src/config/seo';

const echapper = (texte: string) => texte.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * Une page HTML par route (planning.html, le-club.html…). GitHub Pages la sert
 * à l'adresse /planning avec un code 200, au lieu de passer par 404.html.
 */
const pagesParRoute = (): Plugin => ({
  name: 'pages-par-route',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const index = bundle['index.html'];
    if (index?.type !== 'asset') throw new Error('index.html introuvable dans le build');
    const modele = String(index.source);

    for (const [route, { title, description, image = DEFAULT_OG_IMAGE }] of Object.entries(SEO_ROUTES)) {
      if (route === '/') continue;
      const remplacer = (html: string, motif: RegExp, valeur: string) => {
        if (!motif.test(html)) throw new Error(`Balise absente de index.html : ${motif}`);
        return html.replace(motif, (_tout, debut: string, fin: string) => debut + echapper(valeur) + fin);
      };
      const meta = (cle: string) => new RegExp(`(<meta (?:name|property)="${cle}" content=")[^"]*(")`);

      let html = remplacer(modele, /(<title>)[^<]*(<\/title>)/, title);
      html = remplacer(html, /(<link rel="canonical" href=")[^"]*(")/, SITE_URL + route);
      html = remplacer(html, meta('og:url'), SITE_URL + route);
      for (const cle of ['og:title', 'twitter:title']) html = remplacer(html, meta(cle), title);
      for (const cle of ['description', 'og:description', 'twitter:description']) html = remplacer(html, meta(cle), description);
      for (const cle of ['og:image', 'twitter:image']) html = remplacer(html, meta(cle), image);
      this.emitFile({ type: 'asset', fileName: `${route.slice(1)}.html`, source: html });
    }
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), pagesParRoute()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
