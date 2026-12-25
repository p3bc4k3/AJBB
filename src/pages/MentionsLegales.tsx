import React from 'react';
import PageDojo from '../components/dojo/PageDojo';
import Banniere from '../components/dojo/Banniere';
import Reveal from '../components/dojo/Reveal';
import Vague from '../components/dojo/Vague';

const MentionsLegales = () => (
  <PageDojo>
    <Banniere
      titre="Mentions légales & confidentialité"
      intro="Mentions légales, politique de confidentialité (RGPD) et conditions générales d'utilisation"
      decor="pins"
    />

    <section className="section">
      <Vague forme={1} className="text-papier" />
      <div className="conteneur">
        <div className="mx-auto max-w-3xl space-y-16">
        <Reveal>
          <h2 className="titre-section trait-titre mb-7 lg:!text-[2rem]">Mentions légales</h2>

          <h3 className="titre-carte mb-2 mt-8">Éditeur du site</h3>
          <p>
            Le site ajbb.sharejudo.com est édité par l'association <strong>Alliance Judo Bassin Biterrois</strong> (association loi 1901).
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-or">
            <li>Siège social : 3bis ancien chemin de Pézenas, 34420 Villeneuve-lès-Béziers</li>
            <li>SIREN : 823 508 908</li>
            <li>SIRET (siège) : 823 508 908 00048</li>
            <li>Catégorie juridique : 9220 — Association déclarée</li>
            <li>N° RNA : W341007849</li>
            <li>
              Email :{' '}
              <a href="mailto:alliancejudobassinbiterrois@gmail.com" className="font-medium text-encre underline decoration-or underline-offset-4 [overflow-wrap:anywhere] hover:text-or-fonce">
                alliancejudobassinbiterrois@gmail.com
              </a>
            </li>
          </ul>

          <h3 className="titre-carte mb-2 mt-8">Directeur de la publication</h3>
          <p>
            Jean Delonca — <a href="tel:0645880184" className="font-medium text-encre underline decoration-or underline-offset-4 [overflow-wrap:anywhere] hover:text-or-fonce">06 45 88 01 84</a>
          </p>

          <h3 className="titre-carte mb-2 mt-8">Hébergement</h3>
          <p>
            Le site est hébergé par GitHub Pages — GitHub, Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, États-Unis.
          </p>
        </Reveal>

        <Reveal>
          <h2 className="titre-section trait-titre mb-7 lg:!text-[2rem]">Politique de confidentialité (RGPD)</h2>

          <h3 className="titre-carte mb-2 mt-8">Données collectées directement par ce site</h3>
          <p>
            Ce site ne comporte ni compte utilisateur, ni formulaire hébergé directement sur ajbb.sharejudo.com. Il ne
            collecte donc, par lui-même, aucune donnée personnelle saisie par les visiteurs.
          </p>

          <h3 className="titre-carte mb-2 mt-8">Formulaires d'inscription externes</h3>
          <p>
            Les inscriptions (passage de grade, événements, fête de fin d'année, etc.) redirigent vers des formulaires
            Google Forms, hébergés par Google Ireland Limited. L'association Alliance Judo Bassin Biterrois est
            responsable des informations que vous y saisissez ; elles servent à gérer les inscriptions et la vie du club.
            Google les héberge pour l'association.
          </p>

          <h3 className="titre-carte mb-2 mt-8">Contenus et cookies tiers</h3>
          <p>
            La page Photos & Actualités propose des publications provenant de TikTok, Instagram et Facebook. Elles ne sont
            chargées que si vous cliquez sur « Afficher les vidéos ». Ces plateformes reçoivent alors votre adresse IP et
            peuvent déposer leurs propres cookies (mesure d'audience, publicité),
            indépendamment de ce site. Nous vous invitons à consulter les politiques de confidentialité de TikTok, Meta
            (Instagram, Facebook) pour en savoir plus. Les liens vers nos réseaux sociaux en bas de page renvoient
            également vers ces plateformes tierces.
          </p>

          <h3 className="titre-carte mb-2 mt-8">Vos droits</h3>
          <p>
            Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de
            rectification et d'effacement des données vous concernant que l'association pourrait détenir (par exemple
            dans le cadre de votre adhésion, en dehors de ce site). Pour exercer ces droits, contactez l'association à{' '}
            <a href="mailto:alliancejudobassinbiterrois@gmail.com" className="font-medium text-encre underline decoration-or underline-offset-4 [overflow-wrap:anywhere] hover:text-or-fonce">
              alliancejudobassinbiterrois@gmail.com
            </a>
            . L'association ne vend ni ne partage vos données avec des tiers à des fins commerciales. Vous pouvez aussi
            adresser une réclamation à la CNIL (cnil.fr).
          </p>

          <h3 className="titre-carte mb-2 mt-8">Photos</h3>
          <p>
            Vous apparaissez, ou votre enfant apparaît, sur une photo de ce site et vous souhaitez son retrait ? Écrivez à
            la même adresse en indiquant l'album et la photo.
          </p>
        </Reveal>

        <Reveal>
          <h2 className="titre-section trait-titre mb-7 lg:!text-[2rem]">Conditions générales d'utilisation</h2>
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
        </Reveal>

        <p className="text-base">
          Dernière mise à jour : décembre 2026.
        </p>
        </div>
      </div>
    </section>
  </PageDojo>
);

export default MentionsLegales;
