export interface Session {
  day: string;
  time: string;
  location: string;
}

export interface Category {
  category: string;
  year: string;
  birthYearMin: number;
  birthYearMax: number;
  sessions: Session[];
  color: string;
}

// Horaires partagés entre la page Planning et l'accueil.
export const trainingSchedule: Category[] = [
  {
    category: "Baby",
    year: "2021-2022 (2023 sur essai)",
    birthYearMin: 2021,
    birthYearMax: 2023,
    sessions: [
      { day: "Samedi", time: "09h00-09h45", location: "Thézan-lès-Béziers" },
      { day: "Samedi", time: "10h30-11h15", location: "Villeneuve-lès-Béziers" }
    ],
    color: "#f59e0b"
  },
  {
    category: "Enfants",
    year: "2015 à 2020",
    birthYearMin: 2015,
    birthYearMax: 2020,
    sessions: [
      { day: "Lundi", time: "17h30-18h30", location: "Thézan-lès-Béziers" },
      { day: "Mardi", time: "18h00-19h00", location: "Villeneuve-lès-Béziers" },
      { day: "Jeudi", time: "18h00-19h00", location: "Villeneuve-lès-Béziers" },
      { day: "Vendredi", time: "18h30-19h30", location: "Sauvian" },
      { day: "Samedi", time: "11h15-12h15", location: "Villeneuve-lès-Béziers" }
    ],
    color: "#10b981"
  },
  {
    category: "Ados & Adultes",
    year: "2014 et avant",
    birthYearMin: 1990,
    birthYearMax: 2014,
    sessions: [
      { day: "Mardi", time: "19h00-20h30", location: "Villeneuve-lès-Béziers" },
      { day: "Jeudi", time: "19h00-20h30", location: "Villeneuve-lès-Béziers" },
      { day: "Vendredi", time: "19h30-21h00", location: "Villeneuve-lès-Béziers" }
    ],
    color: "#dc2626"
  },
  {
    category: "Préparation physique",
    year: "Minimes et + (2014 et avant) — ouvert à tous et aux parents !",
    birthYearMin: 1950,
    birthYearMax: 2014,
    sessions: [
      { day: "Vendredi", time: "19h30-20h30", location: "Villeneuve-lès-Béziers" }
    ],
    color: "#2563eb"
  }
];
