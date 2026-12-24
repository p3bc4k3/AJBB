import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SeoManager from './components/SeoManager';
import RetourEnHaut from './components/RetourEnHaut';
import Rideau from './components/dojo/Rideau';
import Inscription from './pages/Inscription';
import InformationsPratiques from './pages/InformationsPratiques';
import Planning from './pages/Planning';
import Calendrier from './pages/Calendrier';
import Photos from './pages/Photos';
import Quiz from './pages/Quiz';
import LeClub from './pages/LeClub';
import Partenaires from './pages/Partenaires';
import Home from './pages/Home';
import MentionsLegales from './pages/MentionsLegales';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <SeoManager />
        <RetourEnHaut />
        <Routes>
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/informations-pratiques" element={<InformationsPratiques />} />
          <Route path="/planning" element={<Planning />} />
          <Route path="/calendrier" element={<Calendrier />} />
          <Route path="/photos" element={<Photos />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/le-club" element={<LeClub />} />
          <Route path="/partenaires" element={<Partenaires />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/" element={<Home />} />
        </Routes>
        <Rideau />
      </div>
    </Router>
  );
}

export default App;