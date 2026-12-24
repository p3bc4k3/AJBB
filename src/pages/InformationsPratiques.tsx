import React from 'react';
import { Baby, Clock, Droplets, Info, Lightbulb, Mail, MapPin, Phone, Smile, Trophy } from 'lucide-react';
import PageDojo from '../components/dojo/PageDojo';
import Banniere from '../components/dojo/Banniere';
import DroitImage from '../components/dojo/DroitImage';
import { IconeCeinture, IconeJudogi, IconeZori } from '../components/dojo/Icones';
import Note from '../components/dojo/Note';
import Reveal from '../components/dojo/Reveal';
import TitreSection from '../components/dojo/TitreSection';
import Vague from '../components/dojo/Vague';
import Sponsors from '../components/Sponsors';
import { enseignants } from '../data/club';

const MAILTO =
  'mailto:alliancejudobassinbiterrois@gmail.com?subject=Contact depuis le site AJBB - Informations pratiques&body=Bonjour,%0D%0A%0D%0AJe souhaite obtenir des informations pratiques sur le club de judo AJBB.%0D%0A%0D%0ACordialement';

const categories = [
  {
    nom: 'Baby',
    icone: <Baby size={28} aria-hidden="true" />,
    couleur: '#f59e0b',
    naissance: 'Nés en 2021-2022',
    precision: 'Nés en 2023 acceptés selon capacités, à partir de 3 ans',
    description: 'Éveil corporel et motricité',
    details: [['Durée', '45 minutes'], ['Objectif', 'Développement psychomoteur']],
    groupes: 'Baby Judo',
  },
  {
    nom: 'Enfants',
    icone: <Smile size={28} aria-hidden="true" />,
    couleur: '#10b981',
    naissance: 'Nés de 2015 à 2020',
    description: 'Apprentissage des techniques, confiance en soi et esprit sportif',
    details: [['Durée', '1 heure']],
    groupes: 'Mini-poussins · Pré-poussins · Poussins · Benjamins',
  },
  {
    nom: 'Ados & Adultes',
    icone: <Trophy size={28} aria-hidden="true" />,
    couleur: '#dc2626',
    naissance: 'Nés en 2014 et avant',
    description: 'Technique, loisirs et préparation aux compétitions pour les volontaires',
    details: [['Durée', '1h30']],
    groupes: 'Minimes · Cadets · Juniors · Séniors · Vétérans',
  },
];

const equipements = [
  {
    nom: 'Judogi (Kimono)',
    icone: <IconeJudogi />,
    description: 'Tenue officielle obligatoire',
    details: [['Couleur', 'Blanc uniquement']],
    mention: 'Disponible avec nos partenaires',
  },
  {
    nom: 'Ceinture',
    icone: <IconeCeinture />,
    description: "Ceinture blanche pour l'entraînement",
    details: [['Entraînement', 'Ceinture blanche obligatoire'], ['Manifestations', 'Ceinture de grade']],
  },
  {
    nom: 'Zori (Sandales)',
    icone: <IconeZori />,
    description: "Obligatoires pour l'hygiène",
    details: [['Usage', 'Hors tatami uniquement'], ['Hygiène', 'Obligatoires']],
    mention: 'Obligatoires',
  },
  {
    nom: "Bouteille d'eau",
    icone: <Droplets size={28} aria-hidden="true" />,
    description: "Indispensable pour l'hydratation",
    details: [['Usage', 'À chaque entraînement'], ['Conseil', "Marquée au nom de l'enfant"]],
    mention: 'Obligatoire',
  },
];

const conseils = [
  {
    titre: 'Pour les débutants :',
    points: [
      'Commencer avec un survêtement pour les premiers cours',
      "Attendre la fin des séances d'essais avant d'acheter le kimono",
      "Vérifier la motivation avant l'investissement",
    ],
  },
  {
    titre: 'Entretien du matériel :',
    points: [
      'Laver le judogi à 30° maximum après chaque utilisation',
      "Séchage à l'air libre (éviter le sèche-linge)",
      'Ranger proprement dans un sac de sport',
    ],
  },
];

const horaires = [
  {
    dojo: 'Villeneuve-lès-Béziers',
    creneaux: ['Mardi : 18h00 - 20h30', 'Jeudi : 18h00 - 20h30', 'Vendredi : 19h30 - 21h00', 'Samedi : 10h30 - 12h15'],
  },
  { dojo: 'Thézan-lès-Béziers', creneaux: ['Lundi : 17h30 - 18h30', 'Samedi : 09h00 - 09h45'] },
  { dojo: 'Sauvian', creneaux: ['Vendredi : 18h30 - 19h30'] },
];

const Details = ({ lignes }: { lignes: string[][] }) => (
  <div className="mt-3 space-y-1 text-base">
    {lignes.map(([cle, valeur]) => (
      <p key={cle}>
        <strong className="text-encre">{cle} :</strong> {valeur}
      </p>
    ))}
  </div>
);

const InformationsPratiques = () => (
  <PageDojo>
    <Banniere
      titre="Informations pratiques"
      intro="Tout ce qu'il faut savoir pour pratiquer le judo à l'AJBB"
      decor="pont"
    />

    <section className="section">
      <Vague forme={1} className="text-papier" />
      <div className="conteneur">
        <TitreSection titre="Catégories d'âge" />
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ nom, icone, couleur, naissance, precision, description, details, groupes }, index) => (
            <Reveal key={nom} rang={index * 1.5} effet="grandit">
              <div className="carte flex h-full flex-col overflow-hidden p-8">
                <span
                  aria-hidden="true"
                  className="galet absolute -right-10 -top-12 h-32 w-36 opacity-20"
                  style={{ backgroundColor: couleur }}
                />
                <span className="pastille mb-5">{icone}</span>
                <h3 className="titre-carte">{nom}</h3>
                <p className="font-bold text-encre">{naissance}</p>
                {precision && <p className="text-base">{precision}</p>}
                <p className="mt-3">{description}</p>
                <Details lignes={details} />
                <div className="mt-auto pt-6 text-base">
                  <p className="font-bold text-encre">Groupes fédéraux :</p>
                  <p>{groupes}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section bg-surface">
      <Vague className="text-surface" />
      <div className="conteneur">
        <TitreSection titre="Équipements nécessaires" />
        <Reveal className="suite grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {equipements.map(({ nom, icone, description, details, mention }) => (
            <div key={nom} className="flex flex-col items-start">
              <span className="pastille mb-5 lg:h-20 lg:w-20">{icone}</span>
              <h3 className="titre-carte">{nom}</h3>
              <p>{description}</p>
              <Details lignes={details} />
              {mention && (
                <p className="mt-4 flex items-center gap-2 rounded-full bg-[var(--creme)] px-4 py-1.5 text-[15px] font-medium text-encre">
                  <Info size={16} aria-hidden="true" className="shrink-0" />
                  {mention}
                </p>
              )}
            </div>
          ))}
        </Reveal>

        <Note icone={<Lightbulb size={26} aria-hidden="true" />} className="mt-14 lg:mt-20">
          <h4 className="titre-carte mb-4">Conseils pour débuter</h4>
          <div className="grid gap-7 md:grid-cols-2 md:gap-12">
            {conseils.map(({ titre, points }) => (
              <div key={titre}>
                <p className="mb-2 font-bold text-encre">{titre}</p>
                <ul className="list-disc space-y-1.5 pl-5 marker:text-or">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Note>
        <div className="mt-8">
          <DroitImage />
        </div>
      </div>
    </section>

    <section className="section">
      <Vague forme={1} className="text-papier" />
      <div className="conteneur grid items-start gap-7 lg:grid-cols-2">
        <Reveal effet="gauche">
          <div className="carte p-7 sm:p-10">
            <div className="mb-7 flex items-center gap-5">
              <span className="pastille shrink-0">
                <Clock size={26} aria-hidden="true" />
              </span>
              <h3 className="titre-carte">Horaires des dojos</h3>
            </div>
            <div className="space-y-6">
              {horaires.map(({ dojo, creneaux }) => (
                <div key={dojo}>
                  <h4 className="mb-2 text-lg font-bold text-encre">{dojo}</h4>
                  <div className="space-y-1.5">
                    {creneaux.map((creneau) => (
                      <p key={creneau} className="ligne bg-papier !py-2.5 tabular-nums text-encre">{creneau}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal effet="droite">
          <div className="carte p-7 sm:p-10">
            <div className="mb-7 flex items-center gap-5">
              <span className="pastille shrink-0">
                <Phone size={26} aria-hidden="true" />
              </span>
              <h3 className="titre-carte">Nous contacter</h3>
            </div>
            <div className="space-y-7">
              {enseignants.map(({ nom, role, tel, affichage }) => (
                <div key={nom} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
                  <div>
                    <h4 className="text-lg font-bold text-encre">{nom}</h4>
                    <p>{role}</p>
                  </div>
                  <a href={`tel:${tel}`} className="btn min-h-[46px] px-6">{affichage}</a>
                </div>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
                <div className="min-w-0">
                  <h4 className="text-lg font-bold text-encre">Email</h4>
                  <p className="text-base [overflow-wrap:anywhere]">alliancejudobassinbiterrois@gmail.com</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    window.location.href = MAILTO;
                  }}
                  className="btn min-h-[46px] px-6"
                >
                  <Mail size={18} aria-hidden="true" />
                  Écrire
                </button>
              </div>
            </div>
            <p className="mt-8 flex items-start gap-3 rounded-3xl bg-[var(--creme)] p-5">
              <MapPin size={20} aria-hidden="true" className="mt-1 shrink-0 text-or-fonce" />
              <span>
                <strong className="text-encre">Rendez-vous :</strong> Venez nous rencontrer directement sur les lieux d'entraînement
                pour découvrir notre club et poser vos questions !
              </span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>

    <Sponsors />
  </PageDojo>
);

export default InformationsPratiques;
