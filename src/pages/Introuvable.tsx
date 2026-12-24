import PageDojo from '../components/dojo/PageDojo';
import Banniere from '../components/dojo/Banniere';
import AppelInscription from '../components/AppelInscription';

const Introuvable = () => (
  <PageDojo>
    <Banniere titre="Page introuvable" intro="Cette adresse n'existe pas ou n'existe plus." decor="pins" />
    <AppelInscription
      fond="bg-[var(--colline-3)]"
      titre="Retrouvez votre chemin"
      description="Le menu mène à toutes les pages du site."
    >
      <a href="/" className="btn btn-encre min-h-[58px] px-9">
        Accueil
      </a>
      <a href="/planning" className="btn btn-blanc min-h-[58px] px-9">
        Voir le planning
      </a>
    </AppelInscription>
  </PageDojo>
);

export default Introuvable;
