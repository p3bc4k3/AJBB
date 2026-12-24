import React from 'react';
import PageDojo from '../components/dojo/PageDojo';
import CalendarComponent from '../components/Calendar';
import AppelInscription from '../components/AppelInscription';

const Calendrier = () => (
  <PageDojo>
    <CalendarComponent />
    <AppelInscription />
  </PageDojo>
);

export default Calendrier;
