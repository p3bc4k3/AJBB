// Après le build : une page HTML complète par route (planning.html, le-club.html…),
// servie par GitHub Pages à l'adresse /planning, et 404.html pour les autres.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

// Version de production de React, à fixer avant de le charger.
process.env.NODE_ENV = 'production';

const { rendre, ROUTES, SEO_ROUTES, SEO_INTROUVABLE, SITE_URL, DEFAULT_OG_IMAGE } = await import(
  pathToFileURL(resolve('dist-ssr/prerendu.js')).href
);
const manifeste = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));

const echapper = (texte) => texte.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const remplacer = (html, motif, valeur) => {
  if (!motif.test(html)) throw new Error(`Absent de index.html : ${motif}`);
  return html.replace(motif, valeur);
};
const contenu = (html, motif, valeur) => remplacer(html, motif, (_tout, debut, fin) => debut + echapper(valeur) + fin);
const meta = (cle) => new RegExp(`(<meta (?:name|property)="${cle}" content=")[^"]*(")`);

// Styles dans la page : un aller-retour de moins avant le premier affichage.
let modele = await readFile('dist/index.html', 'utf8');
const [, feuille] = modele.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/) ?? [];
if (!feuille) throw new Error('Feuille de style introuvable dans index.html');
const styles = await readFile(`dist${feuille}`, 'utf8');
modele = remplacer(modele, /<link rel="stylesheet"[^>]*>/, () => `<style>${styles}</style>`);

const prechargements = (fichier) => {
  const vus = new Set();
  const suivre = (cle) => {
    const entree = manifeste[cle];
    if (!entree) throw new Error(`Absent du manifeste : ${cle}`);
    if (vus.has(entree.file) || entree.isEntry) return;
    vus.add(entree.file);
    entree.imports?.forEach(suivre);
  };
  suivre(fichier);
  return [...vus]
    .filter((js) => !modele.includes(`/${js}`))
    .map((js) => `<link rel="modulepreload" crossorigin href="/${js}">`)
    .join('');
};

for (const [route, { fichier }] of Object.entries(ROUTES)) {
  const introuvable = route === '*';
  const seo = introuvable ? SEO_INTROUVABLE : SEO_ROUTES[route];
  if (!seo) throw new Error(`Pas de SEO pour ${route}`);
  const { title, description, image = DEFAULT_OG_IMAGE } = seo;

  let html = contenu(modele, /(<title>)[^<]*(<\/title>)/, title);
  for (const cle of ['og:title', 'twitter:title']) html = contenu(html, meta(cle), title);
  for (const cle of ['description', 'og:description', 'twitter:description']) html = contenu(html, meta(cle), description);
  for (const cle of ['og:image', 'twitter:image']) html = contenu(html, meta(cle), image);
  if (introuvable) {
    html = remplacer(html, /<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />');
  } else {
    html = contenu(html, /(<link rel="canonical" href=")[^"]*(")/, SITE_URL + route);
    html = contenu(html, meta('og:url'), SITE_URL + route);
  }

  if (route === '/') {
    // Logo de l'écran d'ouverture et photo du hero, demandés avant la lecture du dessin qui l'entoure (mêmes tailles que Hero.tsx).
    html = remplacer(html, /<title>/, () =>
      '<link rel="preload" as="image" fetchpriority="high" href="/img/logo-320.webp"><link rel="preload" as="image" fetchpriority="high" imagesrcset="/img/main/judokas-480.webp 480w, /img/main/judokas-928.webp 928w" imagesizes="(min-width: 768px) 360px, 220px"><title>'
    );
  }
  html = remplacer(html, /<\/head>/, () => `${prechargements(fichier)}</head>`);
  const corps = await rendre(introuvable ? '/404' : route);
  if (!corps.includes('<main')) throw new Error(`Page vide : ${route}`);
  html = remplacer(html, /<div id="root"><\/div>/, () => `<div id="root" data-page="${route}">${corps}</div>`);

  const nom = route === '/' ? 'index' : introuvable ? '404' : route.slice(1);
  await writeFile(`dist/${nom}.html`, html);
}

await rm('dist/.vite', { recursive: true });
await rm('dist-ssr', { recursive: true });
console.log(`${Object.keys(ROUTES).length} pages écrites`);
