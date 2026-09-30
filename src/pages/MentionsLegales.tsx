import React from 'react';
import { Scale } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MentionsLegales = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-5 py-12 pt-32">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Scale className="w-10 h-10 text-yellow-600" />
            <h1 className="text-4xl font-black text-gray-900">Mentions légales & confidentialité</h1>
          </div>
          <p className="text-lg text-gray-600">
            Mentions légales, politique de confidentialité (RGPD) et conditions générales d'utilisation
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg space-y-10 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Mentions légales</h2>

            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2">Éditeur du site</h3>
            <p>
              Le site ajbb.sharejudo.com est édité par l'association <strong>Alliance Judo Bassin Biterrois</strong> (association loi 1901).
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>Siège social : 3bis ancien chemin de Pézenas, 34420 Villeneuve-lès-Béziers</li>
              <li>SIREN : 823 508 908</li>
              <li>SIRET (siège) : 823 508 908 00048</li>
              <li>Catégorie juridique : 9220 — Association déclarée</li>
              <li>N° RNA : W341007849</li>
              <li>
                Email :{' '}
                <a href="mailto:alliancejudobassinbiterrois@gmail.com" className="text-yellow-700 underline">
                  alliancejudobassinbiterrois@gmail.com
                </a>
              </li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2">Directeur de la publication</h3>
            <p>
              Jean Delonca — <a href="tel:0645880184" className="text-yellow-700 underline">06 45 88 01 84</a>
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2">Hébergement</h3>
            <p>
              Le site est hébergé par GitHub Pages — GitHub, Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, États-Unis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Politique de confidentialité (RGPD)</h2>

            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2">Données collectées directement par ce site</h3>
            <p>
              Ce site ne comporte ni compte utilisateur, ni formulaire hébergé directement sur ajbb.sharejudo.com. Il ne
              collecte donc, par lui-même, aucune donnée personnelle saisie par les visiteurs.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2">Formulaires d'inscription externes</h3>
            <p>
              Les inscriptions (passage de grade, événements, fête de fin d'année, etc.) redirigent vers des formulaires
              Google Forms, hébergés par Google Ireland Limited. Les informations que vous y saisissez sont soumises à la
              politique de confidentialité de Google, et non à celle de ce site.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2">Contenus et cookies tiers</h3>
            <p>
              La page Photos & Actualités intègre des publications provenant de TikTok, Instagram et Facebook. Dès leur
              affichage, ces plateformes tierces peuvent déposer leurs propres cookies (mesure d'audience, publicité),
              indépendamment de ce site. Nous vous invitons à consulter les politiques de confidentialité de TikTok, Meta
              (Instagram, Facebook) pour en savoir plus. Les liens vers nos réseaux sociaux en bas de page renvoient
              également vers ces plateformes tierces.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2">Vos droits</h3>
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de
              rectification et d'effacement des données vous concernant que l'association pourrait détenir (par exemple
              dans le cadre de votre adhésion, en dehors de ce site). Pour exercer ces droits, contactez l'association à{' '}
              <a href="mailto:alliancejudobassinbiterrois@gmail.com" className="text-yellow-700 underline">
                alliancejudobassinbiterrois@gmail.com
              </a>
              . L'association ne vend ni ne partage vos données avec des tiers à des fins commerciales.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Conditions générales d'utilisation</h2>
            <p>
              Ce site a pour objet de présenter l'Alliance Judo Bassin Biterrois : informations pratiques, planning,
              calendrier, photos et actualités du club. Les informations qui y figurent (horaires, tarifs, dates
              d'événements) sont données à titre indicatif et peuvent évoluer ; en cas de doute, contactez le club.
            </p>
            <p className="mt-3">
              Les contenus du site (textes, photos) sont la propriété de l'Alliance Judo Bassin Biterrois, sauf mention
              contraire, et ne peuvent être réutilisés sans autorisation. Ce site contient des liens vers des sites tiers
              (formulaires d'inscription, réseaux sociaux, fédération) dont le club n'est pas responsable du contenu.
            </p>
          </section>

          <p className="text-xs text-gray-400 pt-4 border-t border-gray-100">
            Dernière mise à jour : septembre 2026.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MentionsLegales;
