import React from 'react';
import { ExternalLink, Handshake, Mail } from 'lucide-react';
import PageDojo from '../components/dojo/PageDojo';
import Banniere from '../components/dojo/Banniere';
import Note from '../components/dojo/Note';
import Reveal from '../components/dojo/Reveal';
import Vague from '../components/dojo/Vague';
import { sponsors } from '../data/sponsors';

const MAILTO =
  "mailto:alliancejudobassinbiterrois@gmail.com?subject=Demande de partenariat AJBB&body=Bonjour,%0D%0A%0D%0AJe souhaite obtenir des informations sur les possibilit%C3%A9s de partenariat avec l'Alliance Judo Bassin Biterrois.%0D%0A%0D%0ACordialement";

const Partenaires = () => (
  <PageDojo>
    <Banniere titre="Nos partenaires" intro="Ils soutiennent l'Alliance Judo Bassin Biterrois" decor="vignes" />

    <section className="section">
      <Vague forme={1} className="text-papier" />
      <div className="conteneur">
        <div className="mb-14 flex flex-wrap justify-center gap-7 lg:mb-20 lg:gap-10">
          {sponsors.map((sponsor, index) => (
            <Reveal key={sponsor.name} rang={index * 1.5} effet="grandit" className="w-full max-w-md md:w-[calc(50%-1.25rem)]">
              <div className="carte flex h-full flex-col items-center p-8 text-center lg:p-10">
                <div className="mb-7 flex h-44 w-full items-center justify-center rounded-3xl bg-white p-3">
                  <img src={sponsor.logo} alt={sponsor.name} className="max-h-40 max-w-full object-contain" />
                </div>
                <h3 className="titre-carte">{sponsor.name}</h3>
                {sponsor.description && <p className="mt-2">{sponsor.description}</p>}
                {sponsor.url && (
                  <div className="mt-auto pt-6">
                    <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className="btn">
                      <ExternalLink size={18} aria-hidden="true" />
                      Voir la page
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Note icone={<Handshake size={28} aria-hidden="true" />} className="mx-auto max-w-4xl">
          <h2 className="titre-carte lg:!text-[1.75rem]">Vous souhaitez devenir partenaire ?</h2>
          <p className="mb-7 mt-3">
            Soutenez le club et gagnez en visibilité auprès de nos adhérents et de leurs familles.
          </p>
          <button
            type="button"
            onClick={() => {
              window.location.href = MAILTO;
            }}
            className="btn"
          >
            <Mail size={20} aria-hidden="true" />
            Nous contacter
          </button>
        </Note>
      </div>
    </section>
  </PageDojo>
);

export default Partenaires;
