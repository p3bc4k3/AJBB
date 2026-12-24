import React from 'react';
import { Check, CreditCard, Download, ExternalLink, FileText, Gift, HeartPulse, Lightbulb, MessageCircle, Phone, Users } from 'lucide-react';
import { useMouvement } from '../utils/mouvement';
import Banniere from '../components/dojo/Banniere';
import BoutonTheme from '../components/dojo/BoutonTheme';
import Cadre from '../components/dojo/Cadre';
import DroitImage from '../components/dojo/DroitImage';
import Note from '../components/dojo/Note';
import Reveal from '../components/dojo/Reveal';
import TitreSection from '../components/dojo/TitreSection';
import Vague from '../components/dojo/Vague';

const DEPOT_CERTIFICAT = 'https://forms.gle/CommXuNH1c7CRvg76';

const Etape = ({ numero, titre, icone, accroche, children }: {
  numero: number;
  titre: string;
  icone: React.ReactNode;
  accroche: string;
  children: React.ReactNode;
}) => (
  <Reveal rang={(numero - 1) * 1.5} effet="grandit">
    <div className="carte h-full p-7 lg:p-9">
      <div className="mb-6 flex items-center gap-5">
        <span className="pastille shrink-0 text-2xl font-bold">{numero}</span>
        <h3 className="titre-carte">{titre}</h3>
      </div>
      <p className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-[var(--creme)] px-4 py-1.5 font-bold text-encre">
        {icone}
        {accroche}
      </p>
      {children}
    </div>
  </Reveal>
);

const Point = ({ icone, children }: { icone: React.ReactNode; children: React.ReactNode }) => (
  <p className="flex items-start gap-3">
    <span className="mt-1 shrink-0 text-or-fonce">{icone}</span>
    {children}
  </p>
);

const classeDocument =
  'flex min-h-[46px] items-center gap-2.5 rounded-full bg-papier px-5 py-2 text-base font-bold leading-tight text-encre transition-colors duration-300 hover:bg-[var(--creme-vif)]';

const Inscription = () => {
  useMouvement();

  return (
    <div className="theme-dojo">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="conteneur flex h-[var(--hauteur-entete)] items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xl font-black text-or-fonce">
            <img src="/img/Logo.png" alt="AJBB Logo" width={749} height={410} className="h-8 w-auto lg:h-10" />
            <span className="max-[399px]:sr-only">AJBB</span>
          </div>
          <div className="flex items-center gap-4">
            <BoutonTheme />
            <a href="/" className="lien">← Retour au site</a>
          </div>
        </nav>
      </header>

      <main>
        <Banniere
          titre="Inscription"
          intro="Rejoignez l'Alliance Judo Bassin Biterrois en quelques étapes simples"
          decor="rencontre"
        />

        <section className="section">
          <Vague forme={1} className="text-papier" />
          <div className="conteneur">
            <TitreSection titre="Comment s'inscrire ?" />

            <div className="grid gap-7 lg:grid-cols-3">
              <Etape numero={1} titre="Cours d'essai" icone={<Gift size={20} aria-hidden="true" />} accroche="GRATUIT">
                <p>
                  <strong className="text-encre">1 à 2 cours d'essai offerts</strong> pour découvrir notre club et nos méthodes d'enseignement.
                </p>
                <div className="mt-4 space-y-2">
                  <Point icone={<Check size={20} aria-hidden="true" />}>Aucun engagement</Point>
                  <Point icone={<Check size={20} aria-hidden="true" />}>Matériel prêté</Point>
                  <Point icone={<Check size={20} aria-hidden="true" />}>Encadrement professionnel</Point>
                </div>
                <div className="mt-6 rounded-3xl bg-papier p-5">
                  <Point icone={<Lightbulb size={20} aria-hidden="true" />}>
                    <span>
                      <strong className="text-encre">Conseil :</strong> Venez avec une tenue de sport confortable
                    </span>
                  </Point>
                </div>
              </Etape>

              <Etape numero={2} titre="Documents" icone={<FileText size={20} aria-hidden="true" />} accroche="À FOURNIR">
                <p className="font-bold text-encre">Formulaire d'inscription</p>
                <p>à remplir ci-dessous</p>
                <p className="mt-5 font-bold text-encre">Certificat médical ou attestation de santé</p>
                <p>Certificat médical obligatoire pour la 1ere année</p>
                <div className="mt-4 space-y-2.5">
                  <a href="/pdf/certificat_medical_judo_vierge.pdf" download="certificat_medical_judo_vierge.pdf" className={classeDocument}>
                    <Download size={18} aria-hidden="true" className="shrink-0 text-or-fonce" />
                    Certificat médical vierge
                  </a>
                  <a href="/pdf/Attestation_QS.pdf" download="Attestation_QS.pdf" className={classeDocument}>
                    <Download size={18} aria-hidden="true" className="shrink-0 text-or-fonce" />
                    Attestation QS
                  </a>
                  <a href={DEPOT_CERTIFICAT} target="_blank" rel="noopener noreferrer" className={classeDocument}>
                    <ExternalLink size={18} aria-hidden="true" className="shrink-0 text-or-fonce" />
                    Déposer mon certificat
                  </a>
                </div>
              </Etape>

              <Etape numero={3} titre="Tarifs" icone={<Users size={20} aria-hidden="true" />} accroche="NOUS RENCONTRER">
                <p>
                  Pour connaître les <strong className="text-encre">tarifs selon l'âge</strong> et les{' '}
                  <strong className="text-encre">modalités de paiement</strong>
                </p>
                <div className="mt-4 space-y-2">
                  <Point icone={<MessageCircle size={20} aria-hidden="true" />}>Venez nous voir sur les dojos</Point>
                  <Point icone={<Phone size={20} aria-hidden="true" />}>Contactez-nous par téléphone</Point>
                  <Point icone={<CreditCard size={20} aria-hidden="true" />}>Paiement possible en plusieurs fois</Point>
                </div>
              </Etape>
            </div>
          </div>
        </section>

        <section className="section bg-surface">
          <Vague className="text-surface" />
          <div className="conteneur">
            <Note icone={<HeartPulse size={28} aria-hidden="true" />} className="mb-14 lg:mb-20">
              <p className="titre-carte">Dépôt du certificat médical</p>
              <p className="mb-6 mt-2">
                Certificat déjà signé par votre médecin ? Déposez-le en ligne avant de remplir le formulaire.
              </p>
              <a href={DEPOT_CERTIFICAT} target="_blank" rel="noopener noreferrer" className="btn">
                <ExternalLink size={20} aria-hidden="true" />
                Déposer mon certificat
              </a>
            </Note>

            <TitreSection titre="Formulaire d'inscription" intro="Le formulaire d'inscription se trouve ci-dessous" />
            <div className="relative -mx-3 mb-14 overflow-hidden rounded-[28px] bg-papier p-2 shadow-[var(--ombre)] sm:mx-0 sm:p-4 lg:mb-20 lg:rounded-[40px]">
              <Cadre
                src="https://docs.google.com/forms/d/e/1FAIpQLSe3ejz0FISN1J5opwlvy9gJX8VSNuc-sAB6Vock195AmvTpQQ/viewform?embedded=true"
                width="100%"
                height="2791"
                className="relative w-full rounded-[20px] border-0 lg:rounded-[28px]"
                title="Formulaire d'inscription AJBB"
              >
                Chargement du formulaire...
              </Cadre>
            </div>

            <DroitImage />
          </div>
        </section>
      </main>

      <footer className="sur-encre relative bg-nuit text-center text-gray-300">
        <Vague forme={1} className="text-nuit" lisere="var(--dune)" />
        <div className="conteneur pb-12 pt-4">
          <div className="flex items-center justify-center gap-3 text-xl font-black text-white">
            <img src="/img/Logo.png" alt="AJBB Logo" width={749} height={410} className="h-10 w-auto" />
            <span>AJBB</span>
          </div>
          <a href="/#contact" className="my-3 inline-flex min-h-[44px] items-center px-3 text-white underline decoration-or underline-offset-4">
            Contact
          </a>
          <p className="text-base">&copy; 2025 Alliance Judo Bassin Biterrois. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default Inscription;
