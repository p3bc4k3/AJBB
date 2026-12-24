import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarDays, Clock, Dumbbell, Filter, MapPin, Users } from 'lucide-react';
import { trainingSchedule, Category, Session } from '../data/planning';
import Banniere from './dojo/Banniere';
import { Liste } from './dojo/Champ';
import Choix from './dojo/Choix';
import Note from './dojo/Note';
import Reveal from './dojo/Reveal';
import Vague from './dojo/Vague';

type Vue = 'all' | 'day' | 'location';
type SeanceComplete = Session & { category: string; color: string };

const VUES: { cle: Vue; label: string; icone: React.ReactNode }[] = [
  { cle: 'all', label: 'Vue par catégories', icone: <Users size={18} aria-hidden="true" /> },
  { cle: 'day', label: 'Vue par jours', icone: <CalendarDays size={18} aria-hidden="true" /> },
  { cle: 'location', label: 'Vue par dojos', icone: <MapPin size={18} aria-hidden="true" /> },
];

const Lieu = ({ nom }: { nom: string }) => (
  <div className="flex items-center gap-1.5 text-base">
    <MapPin size={16} aria-hidden="true" className="shrink-0" />
    {nom}
  </div>
);

const Tache = ({ couleur }: { couleur: string }) => (
  <span
    aria-hidden="true"
    className="galet absolute -right-10 -top-12 h-28 w-32 opacity-20 lg:-right-12 lg:-top-14 lg:h-40 lg:w-44"
    style={{ backgroundColor: couleur }}
  />
);

const Planning = () => {
  const [activeFilter, setActiveFilter] = useState<Vue>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDay, setSelectedDay] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [selectedBirthYear, setSelectedBirthYear] = useState<string>('all');

  // Lien direct vers une catégorie, depuis les cartes de l'accueil.
  const [parametres] = useSearchParams();
  const demandee = parametres.get('categorie');
  useEffect(() => {
    if (trainingSchedule.some(({ category }) => category === demandee)) setSelectedCategory(demandee!);
  }, [demandee]);

  const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  const locations = ['Villeneuve-lès-Béziers', 'Thézan-lès-Béziers', 'Sauvian'];

  // Années explicites 2015→2023 (Baby + Enfants), puis une entrée groupée pour Ados & Adultes
  const explicitYears = Array.from(
    { length: trainingSchedule[0].birthYearMax - trainingSchedule[1].birthYearMin + 1 },
    (_, i) => trainingSchedule[0].birthYearMax - i
  );

  const categoryMatchesBirthYear = (category: Category) => {
    if (selectedBirthYear === 'all') return true;
    if (selectedBirthYear === 'lte-2014') return category.birthYearMax <= 2014;
    const y = parseInt(selectedBirthYear);
    return y >= category.birthYearMin && y <= category.birthYearMax;
  };

  const getFilteredData = () => {
    return trainingSchedule.map(category => ({
      ...category,
      sessions: category.sessions.filter(session => {
        if (!categoryMatchesBirthYear(category)) return false;
        if (selectedCategory !== 'all' && category.category !== selectedCategory) return false;
        if (selectedDay !== 'all' && session.day !== selectedDay) return false;
        if (selectedLocation !== 'all' && session.location !== selectedLocation) return false;
        return true;
      })
    })).filter(category => category.sessions.length > 0);
  };

  const getSessionsByFilter = () => {
    const allSessions = trainingSchedule.flatMap(category =>
      category.sessions.map(session => ({
        ...session,
        category: category.category,
        year: category.year,
        color: category.color,
        birthYearMin: category.birthYearMin,
        birthYearMax: category.birthYearMax,
      }))
    );

    let filtered = allSessions;

    if (selectedBirthYear !== 'all') {
      if (selectedBirthYear === 'lte-2014') {
        filtered = filtered.filter(s => s.birthYearMax <= 2014);
      } else {
        const y = parseInt(selectedBirthYear);
        filtered = filtered.filter(s => y >= s.birthYearMin && y <= s.birthYearMax);
      }
    }
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(session => session.category === selectedCategory);
    }
    if (selectedDay !== 'all') {
      filtered = filtered.filter(session => session.day === selectedDay);
    }
    if (selectedLocation !== 'all') {
      filtered = filtered.filter(session => session.location === selectedLocation);
    }

    if (activeFilter === 'day') {
      const grouped = days.reduce((acc, day) => {
        acc[day] = filtered.filter(session => session.day === day);
        return acc;
      }, {} as Record<string, typeof filtered>);
      return grouped;
    }

    if (activeFilter === 'location') {
      const grouped = locations.reduce((acc, location) => {
        acc[location] = filtered.filter(session => session.location === location);
        return acc;
      }, {} as Record<string, typeof filtered>);
      return grouped;
    }

    return filtered;
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedDay('all');
    setSelectedLocation('all');
    setSelectedBirthYear('all');
    setActiveFilter('all');
  };

  const hasActiveFilters = selectedCategory !== 'all' || selectedDay !== 'all' || selectedLocation !== 'all' || selectedBirthYear !== 'all';

  const choixDuFiltre = [activeFilter, selectedCategory, selectedDay, selectedLocation, selectedBirthYear].join('|');

  return (
    <div id="planning">
      <Banniere
        titre="Planning des entraînements"
        intro="Retrouvez tous nos cours organisés par catégorie d'âge, jour ou lieu"
        decor="pagode"
      />

      <section className="section">
        <Vague forme={1} className="text-papier" />
        <div className="conteneur">
          <Reveal className="mb-10 rounded-[28px] bg-surface p-6 shadow-[var(--ombre)] sm:p-9 lg:mb-14 lg:rounded-[36px]">
            <div className="mb-6 flex items-center gap-3">
              <Filter size={22} aria-hidden="true" className="text-or-fonce" />
              <h3 className="titre-carte">Filtrer le planning</h3>
            </div>

            <Choix options={VUES} valeur={activeFilter} onChange={setActiveFilter} className="mb-7" />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <Liste
                  label="Année de naissance"
                  valeur={selectedBirthYear}
                  onChange={(valeur) => {
                    setSelectedBirthYear(valeur);
                    setSelectedCategory('all');
                  }}
                >
                  <option value="all">Toutes les années</option>
                  {explicitYears.map((y) => (
                    <option key={y} value={String(y)}>{y === 2023 ? '2023 *' : y}</option>
                  ))}
                  <option value="lte-2014">2014 et avant</option>
                </Liste>
                <p className="mt-2 text-sm">* Nés en 2023 : sous réserve d'un essai concluant</p>
              </div>
              <Liste
                label="Catégorie"
                valeur={selectedCategory}
                onChange={(valeur) => {
                  setSelectedCategory(valeur);
                  setSelectedBirthYear('all');
                }}
              >
                <option value="all">Toutes les catégories</option>
                {trainingSchedule.map((category) => (
                  <option key={category.category} value={category.category}>{category.category}</option>
                ))}
              </Liste>
              <Liste label="Jour" valeur={selectedDay} onChange={setSelectedDay}>
                <option value="all">Tous les jours</option>
                {days.map((day) => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </Liste>
              <Liste label="Dojo" valeur={selectedLocation} onChange={setSelectedLocation}>
                <option value="all">Tous les dojos</option>
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </Liste>
            </div>

            {hasActiveFilters && (
              <button type="button" onClick={resetFilters} className="btn btn-doux hero-entree mt-6 min-h-[46px] px-6">
                Réinitialiser les filtres
              </button>
            )}
          </Reveal>

          {/* La clé rejoue l'arrivée des cartes à chaque changement de filtre. */}
          <div key={choixDuFiltre} aria-live="polite">
            {activeFilter === 'all' && (
              <div className="arrivee grid items-start gap-7 md:grid-cols-2">
                {getFilteredData().map((category) => (
                  <div key={category.category} className="carte overflow-hidden p-7 lg:p-10">
                    <Tache couleur={category.color} />
                    <div className="relative mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1 text-[15px] font-bold text-encre" style={{ backgroundColor: `${category.color}22` }}>
                      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: category.color }} />
                      {category.category}
                    </div>
                    <h3 className="titre-carte relative">{category.category}</h3>
                    <p className="relative mb-6 mt-1">Année de naissance : {category.year}</p>
                    <div className="space-y-2.5">
                      {category.sessions.map((session) => (
                        <div
                          key={session.day + session.time + session.location}
                          className="ligne grid grid-cols-[auto_1fr] items-center gap-x-4 sm:grid-cols-[auto_1fr_auto]"
                          style={{ backgroundColor: `${category.color}12` }}
                        >
                          <Clock size={20} aria-hidden="true" className="row-span-2 sm:row-span-1" style={{ color: category.color }} />
                          <div className="flex flex-wrap gap-x-4 font-bold text-encre">
                            <span className="min-w-[5.2rem]">{session.day}</span>
                            <span className="tabular-nums">{session.time}</span>
                          </div>
                          <Lieu nom={session.location} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {(activeFilter === 'day' || activeFilter === 'location') && (
              <div className="arrivee grid items-start gap-7 md:grid-cols-2 lg:grid-cols-3">
                {Object.entries(getSessionsByFilter() as Record<string, SeanceComplete[]>).map(([groupe, sessions]) => (
                  sessions.length > 0 && (
                    <div key={groupe} className="carte p-7 lg:p-8">
                      <div className="mb-5 flex items-center gap-3">
                        {activeFilter === 'location' && <MapPin size={22} aria-hidden="true" className="shrink-0 text-or-fonce" />}
                        <h3 className="titre-carte">{groupe}</h3>
                      </div>
                      <div className="space-y-2.5">
                        {sessions.map((session) => (
                          <div key={session.category + session.day + session.time + session.location} className="ligne" style={{ backgroundColor: `${session.color}16` }}>
                            <div className="flex items-center gap-2.5 font-bold text-encre">
                              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: session.color }} />
                              {session.category}
                            </div>
                            <div className="mt-0.5 tabular-nums text-encre">
                              {activeFilter === 'location' ? `${session.day} - ${session.time}` : session.time}
                            </div>
                            {activeFilter === 'day' && <Lieu nom={session.location} />}
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                ))}
              </div>
            )}

            {((activeFilter !== 'all' && Object.keys(getSessionsByFilter()).length === 0) ||
              (activeFilter === 'all' && getFilteredData().length === 0)) && (
              <div className="py-12 text-center">
                <p className="mb-6 text-lg">Aucun cours trouvé avec ces filtres</p>
                <button type="button" onClick={resetFilters} className="btn">
                  Voir tous les cours
                </button>
              </div>
            )}
          </div>

          <Note icone={<Dumbbell size={26} aria-hidden="true" />} className="mt-12 lg:mt-16">
            <h4 className="titre-carte mb-2">Nouveau : préparation physique en circuit training</h4>
            <p>
              Tous les vendredis à Villeneuve-lès-Béziers, le cours Ados & Adultes débute par une
              séance de préparation physique en circuit training de 19h30 à 20h30, suivie de judo
              de 20h30 à 21h00. Cette première heure est ouverte à tous les judokas minimes et
              plus (nés en 2014 et avant), <strong className="text-encre">et aussi aux parents des judokas</strong> qui
              souhaitent pratiquer une activité physique en famille — et il est tout à fait
              possible de venir uniquement pour la préparation physique, sans enchaîner sur le judo.
            </p>
          </Note>
        </div>
      </section>
    </div>
  );
};

export default Planning;
