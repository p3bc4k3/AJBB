import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import EnTete from '../components/dojo/EnTete';
import PiedDePage from '../components/dojo/PiedDePage';
import Hero from '../components/Hero';
import Presentation from '../components/Presentation';
import Locations from '../components/Locations';
import Cours from '../components/Cours';
import AlbumsRecents from '../components/AlbumsRecents';
import AppelInscription from '../components/AppelInscription';
import Sponsors from '../components/Sponsors';
import Contact from '../components/Contact';
import { allerASection } from '../utils/defilement';
import { useMouvement } from '../utils/mouvement';

const Home = () => {
  useMouvement();

  const { hash } = useLocation();

  useEffect(() => {
    if (hash) allerASection(hash.slice(1));
  }, [hash]);

  return (
    <div className="theme-dojo">
      <EnTete />
      <main>
        <Hero />
        <Presentation />
        <Locations />
        <Cours />
        <AlbumsRecents />
        <AppelInscription />
        <Sponsors />
        <Contact />
      </main>
      <PiedDePage />
    </div>
  );
};

export default Home;
