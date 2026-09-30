export interface Holiday {
  name: string;
  startDate: Date;
  endDate: Date;
  zone: string;
  type: 'vacation' | 'break';
}

// Vacances scolaires 2025-2026 et 2026-2027 - Zone C (Académie de Montpellier - Béziers)
// Sources : arrêté du calendrier scolaire (education.gouv.fr / Légifrance), vérifiées le 2026-09-30.
export const holidays: Holiday[] = [
  // Vacances de la Toussaint 2025
  {
    name: "Vacances de la Toussaint",
    startDate: new Date("2025-10-18"),
    endDate: new Date("2025-11-03"),
    zone: "C",
    type: "vacation"
  },

  // Vacances de Noël 2025-2026
  {
    name: "Vacances de Noël",
    startDate: new Date("2025-12-20"),
    endDate: new Date("2026-01-05"),
    zone: "C",
    type: "vacation"
  },

  // Vacances d'hiver 2026
  {
    name: "Vacances d'hiver",
    startDate: new Date("2026-02-21"),
    endDate: new Date("2026-03-09"),
    zone: "C",
    type: "vacation"
  },

  // Vacances de printemps 2026
  {
    name: "Vacances de printemps",
    startDate: new Date("2026-04-18"),
    endDate: new Date("2026-05-04"),
    zone: "C",
    type: "vacation"
  },

  // Vacances d'été 2026
  {
    name: "Vacances d'été",
    startDate: new Date("2026-07-04"),
    endDate: new Date("2026-09-01"),
    zone: "C",
    type: "vacation"
  },

  // Vacances de la Toussaint 2026
  {
    name: "Vacances de la Toussaint",
    startDate: new Date("2026-10-17"),
    endDate: new Date("2026-11-02"),
    zone: "C",
    type: "vacation"
  },

  // Vacances de Noël 2026-2027
  {
    name: "Vacances de Noël",
    startDate: new Date("2026-12-19"),
    endDate: new Date("2027-01-04"),
    zone: "C",
    type: "vacation"
  },

  // Vacances d'hiver 2027
  {
    name: "Vacances d'hiver",
    startDate: new Date("2027-02-06"),
    endDate: new Date("2027-02-22"),
    zone: "C",
    type: "vacation"
  },

  // Vacances de printemps 2027
  {
    name: "Vacances de printemps",
    startDate: new Date("2027-04-03"),
    endDate: new Date("2027-04-19"),
    zone: "C",
    type: "vacation"
  },

  // Vacances d'été 2027 (jusqu'à la rentrée du 2 septembre 2027)
  {
    name: "Vacances d'été",
    startDate: new Date("2027-07-03"),
    endDate: new Date("2027-09-02"),
    zone: "C",
    type: "vacation"
  }
];

// Fonction utilitaire pour vérifier si une date est en vacances
export const isHoliday = (date: Date): Holiday | null => {
  const targetDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  
  for (const holiday of holidays) {
    const startDate = new Date(holiday.startDate.getFullYear(), holiday.startDate.getMonth(), holiday.startDate.getDate());
    const endDate = new Date(holiday.endDate.getFullYear(), holiday.endDate.getMonth(), holiday.endDate.getDate());
    
    if (targetDate >= startDate && targetDate <= endDate) {
      return holiday;
    }
  }
  
  return null;
};

// Fonction pour obtenir les vacances d'une période donnée
export const getHolidaysInRange = (startDate: Date, endDate: Date): Holiday[] => {
  return holidays.filter(holiday => {
    return (holiday.startDate <= endDate && holiday.endDate >= startDate);
  });
};