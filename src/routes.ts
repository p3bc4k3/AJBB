import { ComponentType, lazy } from 'react';

type Module = { default: ComponentType };

interface RoutePage {
  /** Chemin du module, pour retrouver son fichier après le build (voir scripts/prerendre.mjs). */
  fichier: string;
  charger: () => Promise<Module>;
}

/** Une page HTML est écrite au build pour chaque route ; `*` devient 404.html. */
export const ROUTES: Record<string, RoutePage> = {
  '/': { fichier: 'src/pages/Home.tsx', charger: () => import('./pages/Home') },
  '/inscription': { fichier: 'src/pages/Inscription.tsx', charger: () => import('./pages/Inscription') },
  '/informations-pratiques': {
    fichier: 'src/pages/InformationsPratiques.tsx',
    charger: () => import('./pages/InformationsPratiques'),
  },
  '/planning': { fichier: 'src/pages/Planning.tsx', charger: () => import('./pages/Planning') },
  '/calendrier': { fichier: 'src/pages/Calendrier.tsx', charger: () => import('./pages/Calendrier') },
  '/photos': { fichier: 'src/pages/Photos.tsx', charger: () => import('./pages/Photos') },
  '/quiz': { fichier: 'src/pages/Quiz.tsx', charger: () => import('./pages/Quiz') },
  '/le-club': { fichier: 'src/pages/LeClub.tsx', charger: () => import('./pages/LeClub') },
  '/partenaires': { fichier: 'src/pages/Partenaires.tsx', charger: () => import('./pages/Partenaires') },
  '/mentions-legales': { fichier: 'src/pages/MentionsLegales.tsx', charger: () => import('./pages/MentionsLegales') },
  '*': { fichier: 'src/pages/Introuvable.tsx', charger: () => import('./pages/Introuvable') },
};

const CLE = 'ajbb-rechargement';

// Après une mise en ligne, un onglet resté ouvert demande des fichiers qui
// n'existent plus : la page est rechargée, une seule fois par minute.
const rechargerSiPerime = (erreur: unknown): never => {
  try {
    if (Date.now() - Number(sessionStorage.getItem(CLE)) > 60_000) {
      sessionStorage.setItem(CLE, String(Date.now()));
      window.location.reload();
    }
  } catch {
    // Stockage refusé : pas de rechargement, pour ne pas boucler.
  }
  throw erreur;
};

export const PAGES = Object.entries(ROUTES).map(([chemin, { charger }]) => ({
  chemin,
  Page: lazy(() => charger().catch(rechargerSiPerime)),
}));

/** Charge le code d'une page avant de l'afficher ; échoue si le réseau manque. */
export const prechargerPage = (chemin: string) => (ROUTES[chemin] ?? ROUTES['*']).charger();

/** Une fois la page affichée, prépare les autres pour des changements immédiats. */
export const prechargerTout = () => {
  const connexion = (navigator as { connection?: { saveData?: boolean } }).connection;
  if (connexion?.saveData) return;
  const lancer = () => Object.values(ROUTES).forEach(({ charger }) => charger().catch(() => undefined));
  if ('requestIdleCallback' in window) window.requestIdleCallback(lancer);
  else setTimeout(lancer, 1500);
};
