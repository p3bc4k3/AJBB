import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import SeoManager from './components/SeoManager';
import RetourEnHaut from './components/RetourEnHaut';
import Rideau from './components/dojo/Rideau';
import { PAGES } from './routes';

// Le routeur est fourni par main.tsx dans le navigateur, par prerendu.tsx au build.
const App = () => (
  <div className="min-h-screen">
    {/* En premier : l'écran d'ouverture doit couvrir la page dès son arrivée. */}
    <Rideau />
    <SeoManager />
    <RetourEnHaut />
    <Suspense fallback={null}>
      <Routes>
        {PAGES.map(({ chemin, Page }) => (
          <Route key={chemin} path={chemin} element={<Page />} />
        ))}
      </Routes>
    </Suspense>
  </div>
);

export default App;
