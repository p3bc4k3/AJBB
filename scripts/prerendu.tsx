/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from 'react';
import { PassThrough } from 'node:stream';
import { text } from 'node:stream/consumers';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from '../src/App.tsx';

export { ROUTES } from '../src/routes';
export { SEO_ROUTES, SEO_INTROUVABLE, SITE_URL, DEFAULT_OG_IMAGE } from '../src/config/seo';

/** HTML complet d'une route, écrit au build par scripts/prerendre.mjs. */
export const rendre = (url: string) =>
  new Promise<string>((resoudre, rejeter) => {
    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
      {
        // Tout le contenu à sa place dans le HTML, sans script de remplacement.
        progressiveChunkSize: Infinity,
        onAllReady: () => {
          text(pipe(new PassThrough())).then(resoudre, rejeter);
        },
        onError: rejeter,
      }
    );
  });
