export const SITE_URL = 'https://ajbb.sharejudo.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/img/main/judo.jpg`;

export interface SeoEntry {
  title: string;
  description: string;
  image?: string;
}

export const SEO_DEFAULT: SeoEntry = {
  title: 'Alliance Judo Bassin Biterrois (AJBB) - Club de judo à Villeneuve-lès-Béziers, Sauvian, Thézan',
  description:
    "Club de judo pour tous les âges (dès 3 ans) à Villeneuve-lès-Béziers, Sauvian et Thézan-lès-Béziers, près de Béziers. Cours loisirs et compétition, ambiance familiale, affilié à la FFJDA.",
};

export const SEO_INTROUVABLE: SeoEntry = {
  title: 'Page introuvable - AJBB',
  description: "Cette adresse n'existe pas ou n'existe plus.",
};

export const SEO_ROUTES: Record<string, SeoEntry> = {
  '/': SEO_DEFAULT,
  '/planning': {
    title: 'Planning, horaires de judo et préparation physique - AJBB',
    description:
      "Horaires des cours de judo à Villeneuve-lès-Béziers, Sauvian et Thézan-lès-Béziers pour tous les âges, et séance de préparation physique en circuit training le vendredi, ouverte à tous et aux parents des judokas.",
  },
  '/calendrier': {
    title: 'Calendrier du club - AJBB Judo',
    description:
      "Retrouvez le calendrier des entraînements et événements de l'Alliance Judo Bassin Biterrois.",
  },
  '/photos': {
    title: 'Photos & Actualités - Vie du club - AJBB Judo',
    description:
      "Albums photos et actualités (Facebook, TikTok, Instagram) des entraînements, stages et événements de l'Alliance Judo Bassin Biterrois.",
  },
  '/le-club': {
    title: 'Le Club - Histoire, valeurs et objectifs - AJBB Judo',
    description:
      "Club de judo à l'esprit familial sur Sauvian, Villeneuve-lès-Béziers et Thézan-lès-Béziers : valeurs, stages, déplacements et vie associative de l'Alliance Judo Bassin Biterrois.",
  },
  '/partenaires': {
    title: 'Nos partenaires - AJBB Judo',
    description:
      "Découvrez les entreprises et associations qui soutiennent l'Alliance Judo Bassin Biterrois.",
  },
  '/informations-pratiques': {
    title: "Informations pratiques - Catégories d'âge, tenue - AJBB Judo",
    description:
      "Catégories d'âge, tenue, contacts des enseignants et infos pratiques pour pratiquer le judo à l'Alliance Judo Bassin Biterrois.",
  },
  '/inscription': {
    title: 'Inscription - Rejoignez le club de judo AJBB',
    description:
      "Comment s'inscrire à l'Alliance Judo Bassin Biterrois : pièces à fournir et démarches d'inscription.",
  },
  '/mentions-legales': {
    title: 'Mentions légales & confidentialité - AJBB',
    description: "Mentions légales, politique de confidentialité (RGPD) et conditions générales d'utilisation du site de l'Alliance Judo Bassin Biterrois.",
  },
  '/quiz': {
    title: 'Quiz Judo - Testez vos connaissances - AJBB',
    description: "Un quiz ludique sur la culture judo proposé par l'Alliance Judo Bassin Biterrois.",
  },
};
