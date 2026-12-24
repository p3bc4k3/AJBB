import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { prechargerTout, ROUTES } from './routes';
import './index.css';

const racine = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const page = window.location.pathname in ROUTES ? window.location.pathname : '*';
if (racine.dataset.page === page) {
  // Le HTML de cette page a été écrit au build : React le reprend tel quel.
  hydrateRoot(racine, app);
} else {
  // Serveur de développement, ou hébergeur qui a servi le HTML d'une autre page.
  racine.textContent = '';
  createRoot(racine).render(app);
}

if (document.readyState === 'complete') prechargerTout();
else window.addEventListener('load', prechargerTout, { once: true });
