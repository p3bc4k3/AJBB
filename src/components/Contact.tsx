import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import TitreSection from './dojo/TitreSection';
import Reveal from './dojo/Reveal';

const enseignants = [
  { nom: 'Jean', role: 'Enseignant', tel: '0645880184', affichage: '06 45 88 01 84' },
  { nom: 'Lucie', role: 'Enseignante', tel: '0699550104', affichage: '06 99 55 01 04' },
];

const MAILTO =
  'mailto:alliancejudobassinbiterrois@gmail.com?subject=Contact depuis le site AJBB&body=Bonjour,%0D%0A%0D%0AJe souhaite obtenir des informations sur le club de judo AJBB.%0D%0A%0D%0ACordialement';

const Contact = () => (
  <section id="contact" className="section">
    <div className="conteneur">
      <TitreSection titre="Contact" intro="Nous sommes là pour répondre à vos questions" />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {enseignants.map(({ nom, role, tel, affichage }, index) => (
          <Reveal key={nom} rang={index}>
            <div className="carte flex h-full flex-col items-start p-7">
              <h3 className="titre-carte">{nom}</h3>
              <p className="mb-6">{role}</p>
              <a href={`tel:${tel}`} className="btn mt-auto">
                <Phone size={18} aria-hidden="true" />
                {affichage}
              </a>
            </div>
          </Reveal>
        ))}
        <Reveal rang={2} className="md:col-span-2 lg:col-span-1">
          <div className="carte flex h-full flex-col items-start p-7">
            <h3 className="titre-carte">Email</h3>
            <p className="mb-6 [overflow-wrap:anywhere] text-base">alliancejudobassinbiterrois@gmail.com</p>
            <button
              type="button"
              onClick={() => {
                window.location.href = MAILTO;
              }}
              className="btn mt-auto"
            >
              <Mail size={18} aria-hidden="true" />
              Écrire un email
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-10 flex max-w-3xl gap-4 border-l-4 border-or pl-5">
        <MapPin size={22} aria-hidden="true" className="mt-1 shrink-0 text-or-fonce" />
        <div>
          <h4 className="font-bold text-encre">Venez nous rencontrer</h4>
          <p>
            Le plus simple est de venir directement sur les lieux d'entraînement.{' '}
            Nos enseignants seront ravis de vous accueillir et de répondre à toutes vos questions !
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Contact;
