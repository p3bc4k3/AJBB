import React from 'react';
import { Camera, Download, ExternalLink } from 'lucide-react';
import Note from './Note';

/** Rappel commun aux pages Infos pratiques et Inscription. */
const DroitImage = () => (
  <Note icone={<Camera size={26} aria-hidden="true" />}>
    <h2 className="titre-carte lg:!text-[1.75rem]">
      Autorisation droit à l'image <span className="text-lg font-medium text-texte">(spécifique réseaux sociaux)</span>
    </h2>
    <p className="mb-7 mt-3 max-w-3xl">
      Dans le cadre de nos publications sur les réseaux sociaux, merci de compléter et de nous retourner l'autorisation droit à l'image.
    </p>
    <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
      <a href="https://drive.google.com/file/d/1XU1zho_r0yfQkuUz74zt6IRtTpMQiec7/view" target="_blank" rel="noopener noreferrer" className="btn">
        <Download size={20} aria-hidden="true" className="shrink-0" />
        Télécharger l'autorisation (PDF)
      </a>
      <a href="https://forms.gle/K9BencjPaYP1KWf77" target="_blank" rel="noopener noreferrer" className="btn btn-blanc">
        <ExternalLink size={20} aria-hidden="true" className="shrink-0" />
        Déposer le formulaire signé
      </a>
    </div>
  </Note>
);

export default DroitImage;
