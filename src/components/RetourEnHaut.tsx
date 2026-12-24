import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Un lien interne ouvre la page en haut ; le bouton Précédent du navigateur
// et les ancres gardent leur comportement.
const RetourEnHaut = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== 'POP' && !window.location.hash) window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
};

export default RetourEnHaut;
