import React from 'react';
import PageDojo from '../components/dojo/PageDojo';
import PlanningComponent from '../components/Planning';
import AppelInscription from '../components/AppelInscription';

const Planning = () => (
  <PageDojo>
    <PlanningComponent />
    <AppelInscription fond="bg-papier" />
  </PageDojo>
);

export default Planning;
