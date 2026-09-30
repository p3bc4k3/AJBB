export interface Event {
  date: Date;
  endDate?: Date;
  title: string;
  description: string;
  type: 'competition' | 'training' | 'event';
  category?: string;
  // Tags de filtrage (indépendants du texte libre "category" ci-dessus,
  // conservé pour l'affichage humain existant).
  ageTags?: string[]; // catégories fédérales et/ou regroupements du site
  eventTags?: string[]; // type d'événement transverse (Stage, Grade, Jujitsu, Vie de club)
  registrationDeadline?: Date;
  registrationUrl?: string;
  location?: string;
  locationUrl?: string;
}

// Tags d'âge disponibles pour le filtre : les 9 catégories fédérales, plus
// deux regroupements ("Enfants", "Ados-Adultes") qui reprennent les mêmes
// tranches que la page Infos pratiques. Un seul tag d'âge peut être actif à
// la fois dans le filtre (les regroupements ne se combinent pas avec une
// catégorie fédérale précise).
export const AGE_TAGS = [
  'Baby',
  'Mini-poussins',
  'Poussins',
  'Benjamins',
  'Minimes',
  'Cadets',
  'Juniors',
  'Seniors',
  'Vétérans',
  'Enfants',
  'Ados-Adultes'
] as const;

// Tags "type d'événement", orthogonaux à l'âge.
export const EVENT_TAGS = ['Grade', 'Stage', 'Jujitsu', 'Vie de club'] as const;

// Catégories fédérales regroupées par chaque tag "regroupement", pour que le
// filtre "Enfants"/"Ados-Adultes" remonte automatiquement les événements tagués
// avec une catégorie fédérale précise, sans avoir à doublement taguer chaque
// événement.
const AGE_GROUP_MEMBERS: Record<string, string[]> = {
  'Enfants': ['Mini-poussins', 'Poussins', 'Benjamins'],
  'Ados-Adultes': ['Minimes', 'Cadets', 'Juniors', 'Seniors', 'Vétérans']
};

// Un événement correspond au tag d'âge sélectionné si son tableau ageTags
// contient soit ce tag exactement, soit une catégorie fédérale qui appartient
// au regroupement sélectionné (cas "Enfants"/"Ados-Adultes").
export const eventMatchesAgeTag = (event: Event, ageTag: string): boolean => {
  if (ageTag === 'all') return true;
  if (!event.ageTags || event.ageTags.length === 0) return false;
  if (event.ageTags.includes(ageTag)) return true;
  const members = AGE_GROUP_MEMBERS[ageTag];
  return members ? event.ageTags.some((tag) => members.includes(tag)) : false;
};

export const eventMatchesEventTag = (event: Event, eventTag: string): boolean => {
  if (eventTag === 'all') return true;
  return event.eventTags?.includes(eventTag) ?? false;
};

export const events: Event[] = [
  {
    date: new Date("2026-01-17"),
    title: "Coupe Occitanie kata",
    description: "Coupe Occitanie kata",
    type: "competition",
    category: "Minimes",
    ageTags: ["Minimes"],
    location: "Chem. Cassaing, 31500 Toulouse",
    locationUrl: "https://maps.app.goo.gl/YZSwbWm7g3esaqbu6"
  },
  {
    date: new Date("2026-01-18"),
    title: "Raclette, Photos Club et Tombola",
    description: "Raclette, Photos Club et Tombola - Villeneuve-lès-Béziers",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2026-01-24"),
    title: "Coupe de zone Minimes et Coupe de zone jeunes officiels Cadets",
    description: "Coupe de zone Minimes et Coupe de zone jeunes officiels Cadets",
    type: "competition",
    category: "Minimes et Arbitrage Cadets",
    ageTags: ["Minimes", "Cadets"],
    location: "Palais Des Sports Beziers Méditerranée",
    locationUrl: "https://maps.app.goo.gl/vW1CRsQ4YifQsczT6"
  },
  {
    date: new Date("2026-01-24"),
    endDate: new Date("2026-01-25"),
    title: "Tournoi qualificatif championnat de France Ju jitsu- Ne waza",
    description: "Tournoi qualificatif championnat de France Ju jitsu- Ne waza",
    type: "competition",
    category: "Ju Jitsu",
    eventTags: ["Jujitsu"],
    location: "Narbonne (à confirmer)",

  },
  {
    date: new Date("2026-01-24"),
    title: "Kagami Biraki",
    description: "Kagami Biraki",
    type: "event",
    category: "Autre",
    eventTags: ["Vie de club"],
    location: "Palais Des Sports Beziers Méditerranée",
    locationUrl: "https://maps.app.goo.gl/vW1CRsQ4YifQsczT6"
  },
  {
    date: new Date("2026-01-24"),
    title: " Critériums benjamins et coupe jeunes officiels minimes",
    description: "Zones Méditerranée benjamins et coupe jeunes officiels minimes - Mèze",
    type: "competition",
    category: "Minimes",
    ageTags: ["Benjamins", "Minimes"],
    location: "Palais Des Sports Beziers Méditerranée",
    locationUrl: "https://maps.app.goo.gl/vW1CRsQ4YifQsczT6"
  },
  {
    date: new Date("2026-02-07"),
    title: "Crêpe party",
    description: "séance groupé puis crêpe popour les courageux",
    type: "event",
    category: "Baby, Prépoussins, Poussins, Benjamins",
    ageTags: ["Baby", "Mini-poussins", "Poussins", "Benjamins"],
    eventTags: ["Vie de club"],
    location: "Rue Antoine de Saint-Exupéry, 34490 Thézan-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/43a6zSveVgwm777i9"
  },
  {
    date: new Date("2026-02-15"),
    title: "Coupe Occitanie minimes et Coupe Occitanie jeunes officiels cadets",
    description: "Coupe Occitanie minimes et Coupe Occitanie jeunes officiels cadets - Maison du judo Toulouse",
    type: "competition",
    category: "Minimes - Arbitrage Cadet",
    ageTags: ["Minimes", "Cadets"],
    location: "Chem. Cassaing, 31500 Toulouse",
    locationUrl: "https://maps.app.goo.gl/YZSwbWm7g3esaqbu6"
  },
  {
    title: "Stage Benjamins",
    date: new Date("2026-02-21"), // date ou date de début
    endDate: new Date("2026-02-23"), // date de fin si plusieurs jours
    // registrationDeadline: new Date("2025-08-12"), // date limite d'inscription
    description: "Stage départemental compétiteurs",
    type: "training", // compétitions, stages ou évènements général
    category: "Benjamins", // publics concernés
    ageTags: ["Benjamins"],
    eventTags: ["Stage"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6",
  },
  {
    title: "Stage Minimes Cadets Juniors",
    date: new Date("2026-02-23"), // date ou date de début
    endDate: new Date("2026-02-25"), // date de fin si plusieurs jours
    // registrationDeadline: new Date("2025-08-12"), // date limite d'inscription
    description: "Stage départemental compétiteurs",
    type: "training", // compétitions, stages ou évènements général
    category: "Minimes+", // publics concernés
    ageTags: ["Minimes", "Cadets", "Juniors"],
    eventTags: ["Stage"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6",
  },
    {
    title: "Stage Préparation de grade",
    date: new Date("2026-02-28"), // date ou date de début
    endDate: new Date("2026-03-01"), // date de fin si plusieurs jours
    // registrationDeadline: new Date("2025-08-12"), // date limite d'inscription
    description: "Stage afin de préparer les enfants au passage grade",
    type: "training", // compétitions, stages ou évènements général
    category: "Prépoussins, Poussins, Benjamins", // publics concernés
    ageTags: ["Mini-poussins", "Poussins", "Benjamins"],
    eventTags: ["Stage", "Grade"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8",
  },
      {
    title: "Judo Labs",
    date: new Date("2026-03-02"), // date ou date de début
    // registrationDeadline: new Date("2025-08-12"), // date limite d'inscription
    description: "Stage afin de préparer les enfants au passage grade",
    type: "training", // compétitions, stages ou évènements général
    category: "Prépoussins, Poussins, Benjamins", // publics concernés
    ageTags: ["Mini-poussins", "Poussins", "Benjamins"],
    eventTags: ["Stage"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8",
  },
      {
    title: "Coupe de l'Hérault Gignac",
    date: new Date("2026-03-08"), // date ou date de début
    // registrationDeadline: new Date("2025-08-12"), // date limite d'inscription
    description: "Tournoi amical",
    type: "event", // compétitions, stages ou évènements général
    category: "Prépoussins, Poussins, Benjamins, Minimes", // publics concernés
    ageTags: ["Mini-poussins", "Poussins", "Benjamins", "Minimes"],
    location: "Espaco Culturel et Sportif, 34150 Gignac",
    locationUrl: "https://maps.app.goo.gl/gUcL5zL2Zd9kPGEF9",
  },
  {
    date: new Date("2026-03-14"),
    title: "« Se défendre, se respecter, protéger les autres »",
    description: "Action de sensibilisation « Se défendre, se respecter, protéger les autres » - après-midi",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2026-03-15"),
    title: "Stage d'arbitrage",
    description: "Stage d'arbitrage de 10h à 16h - Benjamins et plus âgés",
    type: "training",
    category: "Benjamins et +",
    ageTags: ["Benjamins", "Minimes", "Cadets", "Juniors", "Seniors", "Vétérans"],
    eventTags: ["Stage"],
    location: "Rue Antoine de Saint-Exupéry, 34490 Thézan-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/43a6zSveVgwm777i9"
  },
  {
    date: new Date("2026-03-14"),
    title: "Championnnat de France seniors Jjitsu et Ne Waza",
    description: "Championnnat de France seniors Jjitsu et Ne Waza",
    type: "event",
    category: "Ju Jitsu",
    ageTags: ["Seniors"],
    eventTags: ["Jujitsu"],
    location: "Lormont (à préciser)"
  },
  {
    date: new Date("2026-03-22"),
    title: "UV3 1D au 3eme Dan - JONQUIERES SAINT VINCENT",
    description: "Shiai - CD30",
    type: "event",
    category: "Autre",
    location: "42 Rue de Bellegarde, 30300 Jonquières-Saint-Vincent",
    locationUrl: "https://maps.app.goo.gl/TAueLNBudSzBMBC38",
  },
  {
    date: new Date("2026-03-21"),
    endDate: new Date("2026-03-22"),
    title: "Coupe de France minimes",
    description: "Coupe de France minimes",
    type: "competition",
    category: "Minimes",
    ageTags: ["Minimes"],
    location: "Villebon-sur-Yvette",
    locationUrl: "https://maps.app.goo.gl/zMFWc7k84ghmWgjQ8"
  },
    {
    date: new Date("2026-03-21"),
    title: "Tournoi de l'étang de Thau",
    description: "Tournoi amical",
    type: "event", // compétitions, stages ou évènements général
    category: "Prépoussins, Poussins, Benjamins, Minimes", // publics concernés
    ageTags: ["Mini-poussins", "Poussins", "Benjamins", "Minimes"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6",
  },
  {
    date: new Date("2026-03-28"),
    title: "Zone Méditerranée Benjamins",
    description: "Zone benjamins et coupe de Zone jeunes officiels minimes",
    type: "competition",
    category: "Benjamins - Arbitrage Minimes",
    ageTags: ["Benjamins", "Minimes"],
    location: "Marvejols"
  },
  {
    date: new Date("2026-04-03"),
    title: "Séance Parents-Enfants",
    description: "Séance Parents-Enfants - Sauvian",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "26 Rue des Tulipes, 34410 Sauvian",
    locationUrl: "https://maps.app.goo.gl/3cPcEGXFb8XW63sVA"

  },
  {
    date: new Date("2026-04-04"),
    title: "Séance Parents-Enfants",
    description: "Séance Parents-Enfants - Villeneuve-Thezan",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"]
  },
  {
    date: new Date("2026-04-12"),
    title: "Open Kata",
    description: "Tournoi de Kata",
    type: "event",
    category: "Benjamins et +",
    ageTags: ["Benjamins", "Minimes", "Cadets", "Juniors", "Seniors", "Vétérans"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6",
  },
  {
    date: new Date("2026-04-18"),
    title: " Occitanie benjamins et coupe jeunes officiels minimes",
    description: "Région Occitanie benjamins et coupe jeunes officiels minimes - Mèze",
    type: "competition",
    category: "Minimes",
    ageTags: ["Benjamins", "Minimes"],
    location: "18B Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/RRADUKUoXfEDa7Ko9"
  },
  {
    date: new Date("2026-04-30"),
    title: "Cours de judo",
    description: "Cours de judo - 19h00 à 20h30",
    type: "training",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2026-05-01"),
    title: "Passage de Grade anticipé",
    description: "Passage de Grade anticipé - Villeneuve-lès-Béziers",
    type: "event",
    category: "Club",
    eventTags: ["Grade", "Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8",
    registrationDeadline: new Date("2026-04-22"),
    registrationUrl: "https://forms.gle/6BEwRAzCKSUUyxDL7"
  },
  {
    date: new Date("2026-05-02"),
    title: "Cours Baby Judo",
    description: "Cours Baby Judo - Thézan-lès-Béziers",
    type: "training",
    category: "Baby",
    ageTags: ["Baby"],
    location: "Rue Antoine de Saint-Exupéry, 34490 Thézan-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/43a6zSveVgwm777i9"
  },
  {
    date: new Date("2026-05-02"),
    title: "Cours groupé Judo",
    description: "Cours groupé de Baby à Poussins - Villeneuve-lès-Béziers - 10h30 à 11h30",
    type: "training",
    category: "Baby, Prépoussins, Poussins",
    ageTags: ["Baby", "Mini-poussins", "Poussins"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2026-05-08"),
    title: "Pas de cours",
    description: "Pas de cours - Victoire 1945 (jour férié)",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"]
  },
  {
    date: new Date("2026-05-09"),
    title: "Pas de cours",
    description: "Pas de cours",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"]
  },
  {
    date: new Date("2026-05-09"),
    endDate: new Date("2026-05-10"),
    title: "Coupe de France minimes par équipes de département",
    description: "Coupe de France minimes par équipes de département - A préciser",
    type: "competition",
    category: "Minimes",
    ageTags: ["Minimes"],
    location: "Villebon sur Yvette"
  },
  {
    date: new Date("2026-05-14"),
    title: "Pas de cours",
    description: "Pas de cours - Ascension (jour férié)",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"]
  },
  {
    date: new Date("2026-05-15"),
    title: "Pas de cours",
    description: "Pas de cours",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"]
  },
  {
    date: new Date("2026-05-16"),
    title: "Pas de cours",
    description: "Pas de cours",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"]
  },
  {
    date: new Date("2026-05-23"),
    title: "Grand Prix de Cahors",
    description: "Grand Prix de Cahors - Minimes et plus - Horaires à préciser",
    type: "competition",
    category: "Minimes et +",
    ageTags: ["Minimes", "Cadets", "Juniors", "Seniors", "Vétérans"]
  },
  {
    date: new Date("2026-05-30"),
    title: "Journée Plage Ados",
    description: "Journée Plage Ados - Valras",
    type: "event",
    category: "Club",
    ageTags: ["Ados-Adultes"],
    eventTags: ["Vie de club"],
    location: "2 Bd Jean Moulin, 34350 Valras-Plage",
    locationUrl: "https://maps.app.goo.gl/fb15FKAJu2sJUjwc6",
    registrationUrl: "https://forms.gle/gCCvsHEpjwvF7Kku8", // URL de l'inscription
    registrationDeadline: new Date("2026-05-16"), // date limite d'inscription
  },
  {
    date: new Date("2026-06-06"),
    title: "Passage de Grade",
    description: "Passage de Grade - Villeneuve-lès-Béziers - Le matin, horaires en fonction des inscriptions. Cours Baby habituel maintenu.",
    type: "event",
    category: "Club",
    eventTags: ["Grade", "Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8",
    registrationUrl: "https://forms.gle/W7iMMvLckgqyxCXm7",
    registrationDeadline: new Date("2026-05-23"),
  },
  {
    date: new Date("2026-06-07"),
    title: "Tournoi des 5 Continents",
    description: "Tournoi des 5 Continents - Fronton",
    type: "competition",
    category: "Club",
    location: "Halle des Sports - 3 Avenue du Stage, 31620 Fronton"
  },
  {
    date: new Date("2026-06-13"),
    title: "Fete de fin d'année",
    description: "Fete de fin d'année - Villeneuve-lès-Béziers",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8",
    registrationUrl: "https://forms.gle/hiydtkeMiqYYgWcq6", // URL de l'inscription
    registrationDeadline: new Date("2026-05-31"), // date limite d'inscription
  },
  {
    date: new Date("2026-06-14"),
    title: "UV3 1D, 2D, 3D & 4D et UV4 3D & 4D",
    description: "UV3 1D, 2D, 3D & 4D et UV4 3D & 4D - Maison du judo Toulouse",
    type: "event",
    category: "Autre",
    location: "Chem. Cassaing, 31500 Toulouse",
    locationUrl: "https://maps.app.goo.gl/YZSwbWm7g3esaqbu6"
  },
  // Événements d'août et septembre 2025
  {
    date: new Date(2025, 8, 8), // 8 septembre 2025
    endDate: new Date(2025, 8, 14), // 14 septembre 2025
    title: "Reprise des cours",
    description: "Reprise des entraînements pour toutes les catégories - Semaine du 8 au 14 septembre",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"]
  },

  // ==========================================
  // ===== SAISON 2026-2027 =====
  // ==========================================

  // ===== OCTOBRE 2026 =====
  {
    date: new Date("2026-10-10"),
    title: "Journée groupe sportif benjamins minimes",
    description: "Journée groupe sportif benjamins minimes - 10h00 à 16h00 - Prévoir le repas froid",
    type: "training",
    category: "Benjamins, Minimes",
    ageTags: ["Benjamins", "Minimes"],
    location: "Rue Antoine de Saint-Exupéry, 34490 Thézan-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/43a6zSveVgwm777i9"
  },
  {
    date: new Date("2026-10-11"),
    title: "Stage départemental arbitrage et commissaires sportifs",
    description: "Stage départemental arbitrage et commissaires sportifs - 9h30 à 16h00",
    type: "training",
    category: "Arbitrage",
    eventTags: ["Stage"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },
  {
    date: new Date("2026-10-11"),
    title: "Stage UV4 1er et 2ème Dan",
    description: "Stage UV4 1er et 2ème Dan - 13h30 à 16h00",
    type: "training",
    category: "Autre",
    eventTags: ["Stage"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },
  {
    date: new Date("2026-10-17"),
    title: "Entraînement Ju Jitsu / Ne Waza",
    description: "Entraînement Ju Jitsu / Ne Waza - 15h00 à 17h00 - Inscriptions extranet",
    type: "training",
    category: "Ju Jitsu",
    eventTags: ["Jujitsu"],
    location: "Clermont-l'Hérault"
  },
  {
    date: new Date("2026-10-19"),
    endDate: new Date("2026-10-21"),
    title: "Stage Minimes Cadets Juniors",
    description: "Stage minimes cadets juniors zone Méditerranée",
    type: "training",
    category: "Minimes+",
    ageTags: ["Minimes", "Cadets", "Juniors"],
    eventTags: ["Stage"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },
  {
    date: new Date("2026-10-22"),
    title: "Stage Benjamins",
    description: "Stage benjamins zone Méditerranée - 1 jour",
    type: "training",
    category: "Benjamins",
    ageTags: ["Benjamins"],
    eventTags: ["Stage"],
    location: "R1 Av. de la Naiade, 11100 Narbonne",
    locationUrl: "https://maps.app.goo.gl/VhC3ozm9KMM5nRrk9"
  },
  {
    date: new Date("2026-10-24"),
    title: "Stage de la Toussaint - Groupe enfants",
    description: "Stage des vacances de la Toussaint pour le groupe enfants - Horaires à préciser - Villeneuve-lès-Béziers",
    type: "training",
    category: "Prépoussins, Poussins, Benjamins",
    ageTags: ["Mini-poussins", "Poussins", "Benjamins"],
    eventTags: ["Stage"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2026-10-31"),
    title: "Stage départemental kata et Ju Jitsu",
    description: "Stage départemental kata et Ju Jitsu",
    type: "training",
    category: "Kata, Ju Jitsu",
    eventTags: ["Stage", "Jujitsu"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },

  // ===== NOVEMBRE 2026 =====
  {
    date: new Date("2026-11-08"),
    title: "Open Vétéran de l'Étang de l'Or",
    description: "Open Vétéran de l'Étang de l'Or",
    type: "competition",
    category: "Vétérans",
    ageTags: ["Vétérans"],
    location: "Mauguio"
  },
  {
    date: new Date("2026-11-14"),
    title: "Tournoi label régional Benjamins de l'Aude",
    description: "Tournoi label régional benjamins de l'Aude - Lieu et horaires à préciser",
    type: "competition",
    category: "Benjamins",
    ageTags: ["Benjamins"],
    location: "Aude (lieu à préciser)"
  },
  {
    date: new Date("2026-11-18"),
    title: "Entraînement Ju Jitsu",
    description: "Entraînement Ju Jitsu au Jita Kyoei - 20h00 à 21h30 - Inscriptions extranet",
    type: "training",
    category: "Ju Jitsu",
    eventTags: ["Jujitsu"],
    location: "Jita Kyoei, Montpellier"
  },
  {
    date: new Date("2026-11-20"),
    title: "Séance Parents-Enfants",
    description: "Séance Parents-Enfants - Sauvian",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "26 Rue des Tulipes, 34410 Sauvian",
    locationUrl: "https://maps.app.goo.gl/3cPcEGXFb8XW63sVA"
  },
  {
    date: new Date("2026-11-21"),
    title: "Séance Parents-Enfants",
    description: "Séance Parents-Enfants - Villeneuve-lès-Béziers",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2026-11-28"),
    title: "Tournoi régional Benjamins Hérault",
    description: "Tournoi régional Benjamins Hérault - Pesées : masculins -26 à -42 kg de 9h00 à 9h30, masculins -46 à +66 kg de 11h00 à 11h30, féminines de 14h00 à 14h30",
    type: "competition",
    category: "Benjamins",
    ageTags: ["Benjamins"],
    location: "18B Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/RRADUKUoXfEDa7Ko9"
  },
  {
    date: new Date("2026-11-29"),
    title: "Coupe de l'Hérault Minimes",
    description: "Coupe de l'Hérault minimes - Pesées : masculins de 9h00 à 9h30, féminines de 13h00 à 13h30",
    type: "competition",
    category: "Minimes",
    ageTags: ["Minimes"],
    location: "18B Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/RRADUKUoXfEDa7Ko9"
  },

  // ===== DÉCEMBRE 2026 =====
  {
    date: new Date("2026-12-05"),
    title: "Tournoi Label Excellence Cadets de Nîmes",
    description: "Tournoi Label Excellence cadets/cadettes de Nîmes - Date à confirmer (6 décembre lors de la saison 2025-2026) - Horaires à préciser",
    type: "competition",
    category: "Cadets",
    ageTags: ["Cadets"],
    location: "Nîmes (lieu à préciser)"
  },
  {
    date: new Date("2026-12-06"),
    title: "Tournoi Label A Minimes de Nîmes",
    description: "Tournoi Label A minimes de Nîmes - Horaires à préciser",
    type: "competition",
    category: "Minimes",
    ageTags: ["Minimes"],
    location: "Nîmes (lieu à préciser)"
  },
  {
    date: new Date("2026-12-12"),
    title: "Critérium 1er district Hérault Benjamins",
    description: "Critérium 1er district Hérault benjamins - Pesées : district B -30 à -46 kg de 9h00 à 9h30, benjamins -50 à +66 kg district A et B de 10h30 à 11h00, benjamines A et B de 12h30 à 13h00, district A -30 à -46 kg de 14h30 à 15h00",
    type: "competition",
    category: "Benjamins",
    ageTags: ["Benjamins"],
    location: "18B Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/RRADUKUoXfEDa7Ko9"
  },
  {
    date: new Date("2026-12-12"),
    title: "UV1 UV2 1er au 4ème Dan",
    description: "UV1 UV2 1er au 4ème Dan - Dojo de Mèze",
    type: "event",
    category: "Autre",
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },
  {
    date: new Date("2026-12-12"),
    title: "Championnat Occitanie Ju Jitsu Fighting",
    description: "Championnat Occitanie Ju Jitsu Fighting",
    type: "competition",
    category: "Ju Jitsu",
    eventTags: ["Jujitsu"],
    location: "R1 Av. de la Naiade, 11100 Narbonne",
    locationUrl: "https://maps.app.goo.gl/VhC3ozm9KMM5nRrk9"
  },
  {
    date: new Date("2026-12-13"),
    title: "UV3 1er au 4ème Dan",
    description: "UV3 1er au 4ème Dan",
    type: "event",
    category: "Autre",
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },
  {
    date: new Date("2026-12-13"),
    title: "Tournoi de Noël intraclub",
    description: "Tournoi de Noël intraclub - Villeneuve-lès-Béziers",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2026-12-19"),
    title: "Tournoi Label A Minimes de Toulouse",
    description: "Tournoi Label A minimes de Toulouse - Horaires à préciser",
    type: "competition",
    category: "Minimes",
    ageTags: ["Minimes"],
    location: "Toulouse (lieu à préciser)"
  },
  {
    date: new Date("2026-12-20"),
    title: "Tournoi Label A Espoirs de Toulouse",
    description: "Tournoi Label A espoirs (cadets 1ère année) de Toulouse - Horaires à préciser",
    type: "competition",
    category: "Cadets",
    ageTags: ["Cadets"],
    location: "Toulouse (lieu à préciser)"
  },

  // ===== JANVIER 2027 =====
  {
    date: new Date("2027-01-16"),
    title: "Critérium Hérault Benjamins",
    description: "Critérium Hérault benjamins - Pesées : benjamins de 9h00 à 9h30, benjamines de 13h30 à 14h00",
    type: "competition",
    category: "Benjamins",
    ageTags: ["Benjamins"],
    location: "18B Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/RRADUKUoXfEDa7Ko9"
  },
  {
    date: new Date("2027-01-16"),
    title: "Cérémonie des vœux départementale",
    description: "Cérémonie des vœux départementale - 17h00",
    type: "event",
    category: "Autre",
    eventTags: ["Vie de club"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },
  {
    date: new Date("2027-01-17"),
    title: "Zone Méditerranée Minimes",
    description: "Zone Méditerranée minimes - Pesées : minimes masculins de 9h30 à 10h00, minimes féminines de 13h30 à 14h00",
    type: "competition",
    category: "Minimes",
    ageTags: ["Minimes"],
    location: "18B Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/RRADUKUoXfEDa7Ko9"
  },
  {
    date: new Date("2027-01-20"),
    title: "Entraînement Ju Jitsu",
    description: "Entraînement Ju Jitsu à Saint-Jean-de-Védas - 20h00 à 21h30 - Inscriptions extranet",
    type: "training",
    category: "Ju Jitsu",
    eventTags: ["Jujitsu"],
    location: "Saint-Jean-de-Védas"
  },
  {
    date: new Date("2027-01-24"),
    title: "Raclette, Photos Club et Tombola",
    description: "Raclette, Photos Club et Tombola - Villeneuve-lès-Béziers",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2027-01-30"),
    title: "Championnat Occitanie Cadets 1ère division",
    description: "Championnat Occitanie cadets 1ère division",
    type: "competition",
    category: "Cadets",
    ageTags: ["Cadets"],
    location: "18B Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/RRADUKUoXfEDa7Ko9"
  },
  {
    date: new Date("2027-01-30"),
    title: "Entraînement Ju Jitsu / Ne Waza",
    description: "Entraînement Ju Jitsu / Ne Waza - Inscriptions extranet",
    type: "training",
    category: "Ju Jitsu",
    eventTags: ["Jujitsu"],
    location: "Vendres"
  },
  {
    date: new Date("2027-01-31"),
    title: "Coupe Occitanie minimes et Coupe Occitanie jeunes officiels cadets",
    description: "Coupe Occitanie minimes et Coupe jeunes officiels cadets",
    type: "competition",
    category: "Minimes - Arbitrage Cadets",
    ageTags: ["Minimes", "Cadets"],
    location: "18B Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/RRADUKUoXfEDa7Ko9"
  },

  // ===== FÉVRIER 2027 =====
  {
    date: new Date("2027-02-06"),
    title: "Crêpe party",
    description: "Séance groupée puis crêpes pour les courageux - Thézan-lès-Béziers",
    type: "event",
    category: "Baby, Prépoussins, Poussins, Benjamins",
    ageTags: ["Baby", "Mini-poussins", "Poussins", "Benjamins"],
    eventTags: ["Vie de club"],
    location: "Rue Antoine de Saint-Exupéry, 34490 Thézan-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/43a6zSveVgwm777i9"
  },
  {
    date: new Date("2027-02-08"),
    endDate: new Date("2027-02-10"),
    title: "Stage Minimes Cadets Juniors",
    description: "Stage minimes cadets juniors zone Méditerranée",
    type: "training",
    category: "Minimes+",
    ageTags: ["Minimes", "Cadets", "Juniors"],
    eventTags: ["Stage"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },
  {
    date: new Date("2027-02-11"),
    title: "Stage Benjamins",
    description: "Stage benjamins zone Méditerranée - 1 jour",
    type: "training",
    category: "Benjamins",
    ageTags: ["Benjamins"],
    eventTags: ["Stage"],
    location: "R1 Av. de la Naiade, 11100 Narbonne",
    locationUrl: "https://maps.app.goo.gl/VhC3ozm9KMM5nRrk9"
  },
  {
    date: new Date("2027-02-13"),
    title: "Stage Préparation de grade",
    description: "Stage afin de préparer les enfants au passage de grade - Villeneuve-lès-Béziers",
    type: "training",
    category: "Prépoussins, Poussins, Benjamins",
    ageTags: ["Mini-poussins", "Poussins", "Benjamins"],
    eventTags: ["Stage", "Grade"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2027-02-21"),
    title: "Championnat Occitanie équipes Cadets et Seniors",
    description: "Championnat Occitanie équipes cadets et équipes seniors (genrés) - Maison du judo Toulouse",
    type: "competition",
    category: "Cadets, Seniors",
    ageTags: ["Cadets", "Seniors"],
    location: "Chem. Cassaing, 31500 Toulouse",
    locationUrl: "https://maps.app.goo.gl/YZSwbWm7g3esaqbu6"
  },
  {
    date: new Date("2027-02-27"),
    title: "Stage départemental kata et Ju Jitsu",
    description: "Stage départemental kata et Ju Jitsu",
    type: "training",
    category: "Kata, Ju Jitsu",
    eventTags: ["Stage", "Jujitsu"],
    location: "Frontignan"
  },

  // ===== MARS 2027 =====
  {
    date: new Date("2027-03-07"),
    title: "Préparation 5ème et 6ème Dan",
    description: "Préparation 5ème et 6ème Dan",
    type: "training",
    category: "Autre",
    location: "R1 Av. de la Naiade, 11100 Narbonne",
    locationUrl: "https://maps.app.goo.gl/VhC3ozm9KMM5nRrk9"
  },
  {
    date: new Date("2027-03-13"),
    title: "Critérium de zone Benjamins et Coupe du jeune officiel Minimes",
    description: "Critérium de zone benjamins et coupe du jeune officiel minimes - Pesées : masculins de 10h00 à 10h30, féminines de 14h00 à 14h30",
    type: "competition",
    category: "Benjamins - Arbitrage Minimes",
    ageTags: ["Benjamins", "Minimes"],
    location: "Garons"
  },
  {
    date: new Date("2027-03-13"),
    title: "Entraînement Ju Jitsu / Ne Waza",
    description: "Entraînement Ju Jitsu / Ne Waza - Inscriptions extranet",
    type: "training",
    category: "Ju Jitsu",
    eventTags: ["Jujitsu"],
    location: "Montady"
  },
  {
    date: new Date("2027-03-14"),
    title: "Zone Méditerranée Cadets 2ème / 3ème division et Espoirs",
    description: "Zone Méditerranée cadets 2ème / 3ème division et espoirs - Pesées (horaires à confirmer) : 2ème et 3ème div cadets de 9h30 à 10h00, espoirs masculins de 11h30 à 12h00, espoirs féminines et 2ème et 3ème div cadettes de 14h00 à 14h30",
    type: "competition",
    category: "Cadets, Espoirs",
    ageTags: ["Cadets"],
    location: "R1 Av. de la Naiade, 11100 Narbonne",
    locationUrl: "https://maps.app.goo.gl/VhC3ozm9KMM5nRrk9"
  },
  {
    date: new Date("2027-03-20"),
    title: "UV1 UV2 1er au 4ème Dan",
    description: "UV1 UV2 1er au 4ème Dan - Lieu à confirmer (Bouillargues ou Mèze)",
    type: "event",
    category: "Autre",
    location: "Bouillargues (à confirmer)"
  },
  {
    date: new Date("2027-03-21"),
    title: "UV3 1er au 3ème Dan",
    description: "UV3 1er au 3ème Dan",
    type: "event",
    category: "Autre",
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },

  // ===== AVRIL 2027 =====
  {
    date: new Date("2027-04-03"),
    title: "Stage départemental kata",
    description: "Stage départemental kata",
    type: "training",
    category: "Kata",
    eventTags: ["Stage"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },
  {
    date: new Date("2027-04-03"),
    title: "Open Kata",
    description: "Open kata départemental",
    type: "event",
    category: "Benjamins et +",
    ageTags: ["Benjamins", "Minimes", "Cadets", "Juniors", "Seniors", "Vétérans"],
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },
  {
    date: new Date("2027-04-04"),
    title: "Zone Méditerranée 3ème division Seniors",
    description: "Zone Méditerranée 3ème division seniors - Pesées : masculins de 9h00 à 9h30, féminines de 13h00 à 13h30",
    type: "competition",
    category: "Seniors",
    ageTags: ["Seniors"],
    location: "R1 Av. de la Naiade, 11100 Narbonne",
    locationUrl: "https://maps.app.goo.gl/VhC3ozm9KMM5nRrk9"
  },
  {
    date: new Date("2027-04-10"),
    title: "Passage de Grade anticipé",
    description: "Passage de Grade anticipé - Villeneuve-lès-Béziers",
    type: "event",
    category: "Club",
    eventTags: ["Grade", "Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2027-04-12"),
    endDate: new Date("2027-04-14"),
    title: "Stage Minimes Cadets Juniors",
    description: "Stage minimes cadets juniors - Sur sélection",
    type: "training",
    category: "Minimes+",
    ageTags: ["Minimes", "Cadets", "Juniors"],
    eventTags: ["Stage"],
    location: "Montrodat"
  },
  {
    date: new Date("2027-04-24"),
    title: "Critérium Occitanie Benjamins et Coupe jeunes officiels Minimes",
    description: "Critérium Occitanie benjamins et coupe jeunes officiels minimes - Maison du judo Toulouse",
    type: "competition",
    category: "Benjamins - Arbitrage Minimes",
    ageTags: ["Benjamins", "Minimes"],
    location: "Chem. Cassaing, 31500 Toulouse",
    locationUrl: "https://maps.app.goo.gl/YZSwbWm7g3esaqbu6"
  },
  {
    date: new Date("2027-04-25"),
    title: "Championnat Occitanie Seniors 2ème et 3ème division",
    description: "Championnat Occitanie seniors 2ème et 3ème division - Maison du judo Toulouse",
    type: "competition",
    category: "Seniors",
    ageTags: ["Seniors"],
    location: "Chem. Cassaing, 31500 Toulouse",
    locationUrl: "https://maps.app.goo.gl/YZSwbWm7g3esaqbu6"
  },

  // ===== MAI 2027 =====
  {
    date: new Date("2027-05-22"),
    title: "UV1 UV2 1er au 4ème Dan",
    description: "UV1 UV2 1er au 4ème Dan",
    type: "event",
    category: "Autre",
    location: "Marvejols"
  },
  {
    date: new Date("2027-05-23"),
    title: "UV3 1er au 3ème Dan",
    description: "UV3 1er au 3ème Dan",
    type: "event",
    category: "Autre",
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6"
  },

  // ===== JUIN 2027 =====
  {
    date: new Date("2027-06-05"),
    title: "Passage de Grade",
    description: "Passage de Grade - Le matin, horaires en fonction des inscriptions. Cours Baby habituel maintenu. - Villeneuve-lès-Béziers",
    type: "event",
    category: "Club",
    eventTags: ["Grade", "Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },
  {
    date: new Date("2027-06-12"),
    title: "Fête de fin d'année",
    description: "Fête de fin d'année - Villeneuve-lès-Béziers",
    type: "event",
    category: "Club",
    eventTags: ["Vie de club"],
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"
  },

/*
  {
    title: "Vital Sports",
    date: new Date("2026-01-24"), // date ou date de début
    endDate: new Date("2026-01-25"), // date de fin si plusieurs jours
    registrationDeadline: new Date("2025-08-12"), // date limite d'inscription
    description: "Vital Sports - Villeneuve-lès-Béziers",
    type: "event", // compétitions, stages ou évènements général
    category: "Club", // publics concernés
    registrationUrl: "https://forms.gle/9YLWAFgPpC72NYP29", // URL de l'inscription
    location: "Rue Antoine de Saint-Exupéry, 34490 Thézan-lès-Béziers", // adresse indiqué sur le site web
    locationUrl: "https://maps.app.goo.gl/43a6zSveVgwm777i9" //URL du point google maps
  },
*/
];

/*

Mèze adresse
    location: "18B Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/RRADUKUoXfEDa7Ko9"

Mèze Dojo Taurus
    location: "9 Rue de la Méditerranée, 34140 Mèze",
    locationUrl: "https://maps.app.goo.gl/zWyY26x6sba5BWqK6",

Narbonne Adresse
    location: "R1 Av. de la Naiade, 11100 Narbonne",
    locationUrl: "https://maps.app.goo.gl/VhC3ozm9KMM5nRrk9" //URL du point google maps

Villeneuve adresse
    location: "Chem. Saint-Michel, 34420 Villeneuve-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/P5oGn9KirN87yKZW8"

Sauvian adresse
    location: "26 Rue des Tulipes, 34410 Sauvian",
    locationUrl: "https://maps.app.goo.gl/3cPcEGXFb8XW63sVA"

Thezan adresse
    location: "Rue Antoine de Saint-Exupéry, 34490 Thézan-lès-Béziers",
    locationUrl: "https://maps.app.goo.gl/43a6zSveVgwm777i9"

Toulouse adresse
    location: "Chem. Cassaing, 31500 Toulouse",
    locationUrl: "https://maps.app.goo.gl/YZSwbWm7g3esaqbu6"

Villebon-sur-Yvette
    location: "Le Grand Dôme, Villebon-sur-Yvette",
    locationUrl: "https://maps.app.goo.gl/zMFWc7k84ghmWgjQ8
*/
