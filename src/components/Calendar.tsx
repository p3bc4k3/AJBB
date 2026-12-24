import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Clock, AlertCircle, Calendar as CalendarIcon, MapPin, Filter, Users } from 'lucide-react';
import { events, Event, AGE_TAGS, EVENT_TAGS, eventMatchesAgeTag, eventMatchesEventTag } from '../../events';
import { holidays, isHoliday } from '../../holidays';
import Banniere from './dojo/Banniere';
import { ChampDate, Liste } from './dojo/Champ';
import Glisseur from './dojo/Glisseur';
import Reveal from './dojo/Reveal';
import Vague from './dojo/Vague';

type TypeEvenement = Event['type'] | 'holiday';
type Evenement = Omit<Event, 'type'> & { type: TypeEvenement };

// `couleur` pour les repères, `fond` et `texte` pour les étiquettes.
const TYPES: Record<TypeEvenement, { label: string; couleur: string; fond: string; texte: string }> = {
  holiday: { label: 'Vacances', couleur: '#f97316', fond: 'var(--vacances-fond)', texte: 'var(--vacances)' },
  competition: { label: 'Compétition', couleur: '#ef4444', fond: 'var(--competition-fond)', texte: 'var(--competition)' },
  training: { label: 'Stage', couleur: '#3b82f6', fond: 'var(--stage-fond)', texte: 'var(--stage)' },
  event: { label: 'Événement', couleur: '#ca8a04', fond: 'var(--creme)', texte: 'var(--evenement)' },
};

const LEGENDE: { type: TypeEvenement; label: string }[] = [
  { type: 'holiday', label: 'Vacances scolaires' },
  { type: 'competition', label: 'Compétitions' },
  { type: 'training', label: 'Stages' },
  { type: 'event', label: 'Événements' },
];

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [sens, setSens] = useState<'prev' | 'next' | null>(null);
  const [selectedAgeTag, setSelectedAgeTag] = useState<string>('all');
  const [selectedEventTag, setSelectedEventTag] = useState<string>('all');

  // Format YYYY-MM-DD attendu par <input type="date">.
  const formatDateInput = (date: Date) => date.toISOString().slice(0, 10);

  // L'affichage natif de <input type="date"> suit la langue du navigateur/OS
  // de la personne (pas notre code) : sur un poste en anglais, il peut montrer
  // Mois/Jour/Année. On affiche donc toujours la date choisie au format
  // français Jour/Mois/Année en dessous, pour lever toute ambiguïté.
  const formatDateFr = (isoDate: string) => {
    if (!isoDate) return '';
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
  };
  const defaultFilterStart = formatDateInput(new Date());
  const defaultFilterEnd = formatDateInput(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));

  const [filterStartDate, setFilterStartDate] = useState<string>(defaultFilterStart);
  const [filterEndDate, setFilterEndDate] = useState<string>(defaultFilterEnd);

  const monthNames = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];

  const dayHeaders = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = (firstDay.getDay() + 6) % 7; // Monday = 0

    const days = [];
    
    // Empty cells for previous month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Days of current month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const hasEvent = (day: number) => {
    if (!day) return false;
    const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const hasEventOnDay = events.some(event => 
      event.date.toDateString() === dayDate.toDateString()
    );
    const isHolidayDay = isHoliday(dayDate) !== null;
    const isInHolidayPeriod = isInHolidayRange(dayDate);
    return hasEventOnDay || isHolidayDay || isInHolidayPeriod;
  };

  const isInHolidayRange = (date: Date) => {
    return holidays.some(holiday => {
      const startDate = new Date(holiday.startDate.getFullYear(), holiday.startDate.getMonth(), holiday.startDate.getDate());
      const endDate = new Date(holiday.endDate.getFullYear(), holiday.endDate.getMonth(), holiday.endDate.getDate());
      const checkDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      return checkDate >= startDate && checkDate <= endDate;
    });
  };

  const getHolidayForDay = (day: number) => {
    if (!day) return null;
    const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return holidays.find(holiday => {
      const startDate = new Date(holiday.startDate.getFullYear(), holiday.startDate.getMonth(), holiday.startDate.getDate());
      const endDate = new Date(holiday.endDate.getFullYear(), holiday.endDate.getMonth(), holiday.endDate.getDate());
      const checkDate = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());
      return checkDate >= startDate && checkDate <= endDate;
    });
  };

  const getEventPosition = (day: number, event: Event) => {
    if (!day) return null;
    const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    
    // Pour les événements multi-jours avec endDate
    if (!event.endDate) return null;
    
    const startDate = new Date(event.date.getFullYear(), event.date.getMonth(), event.date.getDate());
    const endDate = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
    const checkDate = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());
    
    // Vérifier si le jour actuel est dans la période de l'événement
    if (checkDate < startDate || checkDate > endDate) return null;
    
    const isStart = checkDate.getTime() === startDate.getTime();
    const isEnd = checkDate.getTime() === endDate.getTime();
    const isMiddle = checkDate > startDate && checkDate < endDate;
    
    return { isStart, isEnd, isMiddle, hasMultipleDays: true };
  };

  const getMultiDayEventsForDay = (day: number) => {
    if (!day) return [];
    const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    
    return events.filter(event => {
      if (!event.endDate) return false;
      
      const startDate = new Date(event.date.getFullYear(), event.date.getMonth(), event.date.getDate());
      const endDate = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
      const checkDate = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());
      
      // Retourner true si le jour actuel est dans la période de l'événement
      return checkDate >= startDate && checkDate <= endDate;
    });
  };

  const getEventTypeForDay = (day: number) => {
    if (!day) return null;
    const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    
    // Vérifier d'abord les vacances
    const holiday = getHolidayForDay(day);
    if (holiday) return 'holiday';
    
    // Puis les événements
    const dayEvents = events.filter(event => 
      event.date.toDateString() === dayDate.toDateString()
    );
    if (dayEvents.length === 0) return null;
    return dayEvents[0].type;
  };

  const isToday = (day: number) => {
    if (!day) return false;
    const today = new Date();
    const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return dayDate.toDateString() === today.toDateString();
  };

  const getUpcomingEvents = () => {
    // Un <input type="date"> peut émettre une valeur incomplète pendant la
    // saisie (ex. juste le mois changé) ; new Date(...) sur une chaîne
    // invalide donne un "Invalid Date" dont toute comparaison <=/>= renvoie
    // systématiquement false, ce qui viderait silencieusement toute la liste.
    // On retombe donc sur la valeur par défaut dès que la date est invalide.
    const parsedStart = filterStartDate ? new Date(filterStartDate + 'T00:00:00') : null;
    const now = parsedStart && !isNaN(parsedStart.getTime()) ? parsedStart : new Date();

    const parsedEnd = filterEndDate ? new Date(filterEndDate + 'T23:59:59') : null;
    const thirtyDaysFromNow = parsedEnd && !isNaN(parsedEnd.getTime())
      ? parsedEnd
      : new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000));

    return events.filter(event => {
      // Pour les événements multi-jours, utiliser la date de fin pour la comparaison
      const eventEndDate = event.endDate || event.date;
      const eventStartDate = event.date;

      // L'événement est dans la période filtrée s'il commence avant la date de fin et se termine après la date de début
      const isUpcoming = eventStartDate <= thirtyDaysFromNow && eventEndDate >= now;
      return isUpcoming
        && eventMatchesAgeTag(event, selectedAgeTag)
        && eventMatchesEventTag(event, selectedEventTag);
    }).sort((a, b) => a.date.getTime() - b.date.getTime());
  };

  const hasActiveTagFilters = selectedAgeTag !== 'all' || selectedEventTag !== 'all'
    || filterStartDate !== defaultFilterStart || filterEndDate !== defaultFilterEnd;

  const getEventsForDate = (date: Date) => {
    const dayEvents = events.filter(event => {
      // Événements d'un seul jour
      if (!event.endDate) {
        return event.date.toDateString() === date.toDateString();
      }
      
      // Événements multi-jours : vérifier si la date est dans la période
      const startDate = new Date(event.date.getFullYear(), event.date.getMonth(), event.date.getDate());
      const endDate = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
      const checkDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      
      return checkDate >= startDate && checkDate <= endDate;
    });
    
    // Ajouter les vacances comme "événements" pour l'affichage
    const holiday = isHoliday(date);
    const holidayEvents = holiday ? [{
      date: date,
      title: holiday.name,
      description: `Vacances scolaires - Zone ${holiday.zone}`,
      type: 'holiday' as const,
      category: 'Vacances scolaires'
    }] : [];
    
    return [...dayEvents, ...holidayEvents];
  };

  const getTodayEvents = () => {
    const today = new Date();
    return events.filter(event => {
      // Événements d'un seul jour
      if (!event.endDate) {
        return event.date.toDateString() === today.toDateString();
      }
      
      // Événements multi-jours : vérifier si aujourd'hui est dans la période
      const startDate = new Date(event.date.getFullYear(), event.date.getMonth(), event.date.getDate());
      const endDate = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
      const checkDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      
      return checkDate >= startDate && checkDate <= endDate;
    });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const handleDayClick = (day: number) => {
    if (!day) return;
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(clickedDate);
  };

  const getRegistrationStatus = (event: Event) => {
    if (!event.registrationDeadline) return false;
    const now = new Date();
    // Normaliser les dates à minuit pour une comparaison précise
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const deadline = new Date(event.registrationDeadline.getFullYear(), event.registrationDeadline.getMonth(), event.registrationDeadline.getDate());
    
    if (today > deadline) return 'closed';
    if (today.getTime() === deadline.getTime()) return 'lastDay';
    return 'open';
  };

  const getEventStatus = (event: Event) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const eventDate = new Date(event.date.getFullYear(), event.date.getMonth(), event.date.getDate());
    
    if (eventDate < today) return 'past';
    if (eventDate.getTime() === today.getTime()) return 'today';
    return 'future';
  };

  const handleRegistration = (event: Event) => {
    if (event.registrationUrl) {
      window.open(event.registrationUrl, '_blank');
    }
  };

  const renderRegistrationButton = (event: Event) => {
    if (!event.registrationDeadline || !event.registrationUrl) return null;

    const eventStatus = getEventStatus(event);

    // Masquer les inscriptions pour les événements d'aujourd'hui ou passés
    if (eventStatus === 'today' || eventStatus === 'past') return null;

    const status = getRegistrationStatus(event);

    if (status === 'closed') {
      return (
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--competition-fond)] px-4 py-2 text-base font-bold text-[var(--competition)]">
          <AlertCircle size={18} aria-hidden="true" />
          Inscriptions fermées
        </p>
      );
    }

    return (
      <>
        {status === 'lastDay' && (
          <p className="mt-3 flex w-fit items-center gap-2 rounded-full bg-[var(--vacances-fond)] px-4 py-2 text-base font-bold text-[var(--vacances)]">
            <AlertCircle size={18} aria-hidden="true" />
            Dernier jour pour s'inscrire !
          </p>
        )}
        <button type="button" onClick={() => handleRegistration(event)} className="btn mt-3 min-h-[46px] px-6">
          <ExternalLink size={18} aria-hidden="true" />
          S'inscrire
        </button>
      </>
    );
  };

  const renderInscription = (event: Event) => (
    <div className="mt-3">
      {getEventStatus(event) === 'future' && event.registrationDeadline && (
        <>
          <p className="flex items-center gap-2 text-base">
            <Clock size={16} aria-hidden="true" className="shrink-0" />
            Inscription avant le {event.registrationDeadline.toLocaleDateString('fr-FR')}
          </p>
          {renderRegistrationButton(event)}
        </>
      )}
      {getEventStatus(event) === 'past' && (
        <p className="flex items-center gap-2 text-base font-bold">
          <Clock size={16} aria-hidden="true" />
          Événement terminé
        </p>
      )}
    </div>
  );

  const renderEvenement = (event: Evenement, index: number, avecDate = false, categorie = 'Catégorie: ') => {
    const { label, couleur, fond, texte } = TYPES[event.type];
    return (
      <div key={index} className="flex gap-4 rounded-[28px] bg-papier p-5 sm:gap-5 sm:p-6">
        {avecDate ? (
          <div className="galet flex h-16 w-16 shrink-0 flex-col items-center justify-center leading-none [animation:none]" style={{ backgroundColor: fond, color: texte }}>
            <div className="text-2xl font-bold">{event.date.getDate()}</div>
            <div className="mt-0.5 text-xs font-bold uppercase">{monthNames[event.date.getMonth()].slice(0, 3)}</div>
          </div>
        ) : (
          <span aria-hidden="true" className="mt-2 h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: couleur }} />
        )}
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <h4 className="text-lg font-bold leading-snug text-encre">{event.title}</h4>
            <span className="rounded-full px-3 py-0.5 text-sm font-bold" style={{ backgroundColor: fond, color: texte }}>
              {label}
            </span>
          </div>
          <p className="text-base">{event.description}</p>
          {event.category && (
            <p className="mt-1 flex items-start gap-2 text-base">
              {!categorie && <Users size={16} aria-hidden="true" className="mt-1 shrink-0" />}
              <span>{categorie}{event.category}</span>
            </p>
          )}
          {event.location && event.locationUrl && (
            <a
              href={event.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-fit items-center gap-2 text-base font-medium text-encre underline decoration-or underline-offset-4 transition-colors hover:text-or-fonce"
            >
              <MapPin size={16} aria-hidden="true" className="shrink-0" />
              {event.location}
            </a>
          )}
          {event.location && !event.locationUrl && (
            <p className="flex min-h-[44px] w-fit items-center gap-2 text-base font-medium text-encre">
              <MapPin size={16} aria-hidden="true" className="shrink-0" />
              {event.location}
            </p>
          )}
          {event.type !== 'holiday' && event.registrationDeadline && renderInscription(event as Event)}
        </div>
      </div>
    );
  };

  const changerDeMois = (direction: 'prev' | 'next') => {
    setSens(direction);
    navigateMonth(direction);
  };

  const choisi =
    selectedDate?.getMonth() === currentDate.getMonth() && selectedDate?.getFullYear() === currentDate.getFullYear()
      ? selectedDate.getDate()
      : null;

  const renderJour = (day: number | null, index: number) => {
    if (!day) return <span key={index} />;

    const vacances = getHolidayForDay(day);
    const colonne = index % 7;
    const debut = colonne === 0 || !getHolidayForDay(day - 1);
    const fin = colonne === 6 || !getHolidayForDay(day + 1);
    const jour = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const evenementsMultiples = getMultiDayEventsForDay(day);
    const pointVisible = vacances
      ? events.some((event) => !evenementsMultiples.includes(event) && event.date.toDateString() === jour.toDateString())
      : hasEvent(day);
    const typeDuJour = getEventTypeForDay(day);

    return (
      <button
        key={index}
        type="button"
        aria-pressed={choisi === day}
        aria-label={jour.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        onClick={() => handleDayClick(day)}
        className="group relative flex h-14 items-center justify-center rounded-2xl sm:h-16"
      >
        {vacances && (
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 inset-y-1.5 -z-20 bg-[var(--vacances-fond)] ${debut ? 'rounded-l-full' : ''} ${fin ? 'rounded-r-full' : ''}`}
          />
        )}
        <span
          data-glisse={`jour-${day}`}
          className={`flex h-10 w-10 items-center justify-center rounded-full text-base tabular-nums transition-[color,box-shadow] duration-300 group-hover:shadow-[inset_0_0_0_1.5px_var(--or)] ${
            choisi === day ? 'font-bold text-sur-encre' : isToday(day) ? 'bg-[var(--dune)] font-bold text-encre' : 'text-encre'
          }`}
        >
          {day}
        </span>

        {/* Lignes pour événements multi-jours */}
        {evenementsMultiples.map((event, rang) => {
          const position = getEventPosition(day, event);
          if (!position) return null;
          return (
            <span
              key={rang}
              aria-hidden="true"
              className={`pointer-events-none absolute h-1 ${position.isStart ? 'rounded-l-full' : ''} ${position.isEnd ? 'rounded-r-full' : ''}`}
              style={{
                backgroundColor: TYPES[event.type].couleur,
                left: position.isStart ? '30%' : 0,
                right: position.isEnd ? '30%' : 0,
                top: `${1 + rang * 6}px`,
              }}
            />
          );
        })}

        {pointVisible && (
          <span
            aria-hidden="true"
            className="absolute bottom-0 h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-150"
            style={{ backgroundColor: TYPES[typeDuJour && typeDuJour !== 'holiday' ? typeDuJour : 'event'].couleur }}
          />
        )}
      </button>
    );
  };

  const aVenir = getUpcomingEvents();

  return (
    <div id="calendrier">
      <Banniere titre="Calendrier" intro="Événements à venir et dates importantes" decor="cathedrale" />

      <section className="section bg-surface">
        <Vague className="text-surface" />
        <div className="conteneur">
          <p className="mx-auto mb-10 max-w-3xl rounded-[28px] bg-[var(--creme)] px-6 py-5 text-center text-base text-encre lg:mb-14">
            Les dates de ce calendrier sont <strong>prévisionnelles</strong> et peuvent évoluer. Les grands
            événements du club sont annoncés officiellement sur notre communauté WhatsApp.
          </p>

          {getTodayEvents().length > 0 && (
            <div className="mb-12 rounded-[36px] bg-[var(--creme)] p-6 sm:p-9">
              <div className="mb-6 flex items-center gap-5">
                <span className="pastille shrink-0 !bg-surface">
                  <CalendarIcon size={26} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="titre-carte">Aujourd'hui</h3>
                  <p className="text-encre">
                    {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                  </p>
                </div>
              </div>
              <div className="space-y-3">{getTodayEvents().map((event, index) => renderEvenement(event, index, false, ''))}</div>
            </div>
          )}

          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="-mx-2 rounded-[32px] bg-papier p-3 shadow-[var(--ombre)] sm:mx-0 sm:p-7 lg:sticky lg:top-28 lg:rounded-[40px]">
              <div className="mb-3 flex items-center justify-between">
                <button type="button" aria-label="Mois précédent" onClick={() => changerDeMois('prev')} className="btn btn-doux h-12 w-12 !px-0">
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <h3 className="titre-carte" aria-live="polite">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h3>
                <button type="button" aria-label="Mois suivant" onClick={() => changerDeMois('next')} className="btn btn-doux h-12 w-12 !px-0">
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden">
                <div className="grid grid-cols-7 py-2 text-center text-[15px] font-bold">
                  {dayHeaders.map((day) => (
                    <div key={day}>{day}</div>
                  ))}
                </div>
                {/* La clé rejoue le glissement à chaque changement de mois. */}
                <div
                  key={`${currentDate.getFullYear()}-${currentDate.getMonth()}`}
                  className={`relative isolate grid grid-cols-7 gap-y-1 pb-1 ${sens === 'next' ? 'mois-suivant' : sens === 'prev' ? 'mois-precedent' : ''}`}
                >
                  <Glisseur cible={choisi ? `jour-${choisi}` : null} className="-z-10 !bg-encre" />
                  {getDaysInMonth().map(renderJour)}
                </div>
              </div>
            </Reveal>

            <div>
              {selectedDate ? (
                <div key={selectedDate.toDateString()} className="arrivee" aria-live="polite">
                  <h3 className="titre-carte mb-6">
                    Événements du {selectedDate.getDate()} {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
                  </h3>
                  <div className="mb-7 space-y-4">
                    {getEventsForDate(selectedDate).length === 0 ? (
                      <p className="py-4">Aucun événement prévu ce jour.</p>
                    ) : (
                      getEventsForDate(selectedDate).map((event, index) => renderEvenement(event, index))
                    )}
                  </div>
                  <button type="button" onClick={() => setSelectedDate(null)} className="btn btn-doux text-left">
                    ← Retour aux événements à venir
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="titre-carte mb-6">Événements à venir</h3>

                  <div className="mb-7 rounded-[28px] bg-[var(--creme)] p-6 sm:p-7">
                    <div className="mb-4 flex min-h-[44px] flex-wrap items-center gap-x-3">
                      <Filter size={20} aria-hidden="true" className="text-or-fonce" />
                      <h4 className="font-bold text-encre">Filtrer par catégorie</h4>
                      {hasActiveTagFilters && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedAgeTag('all');
                            setSelectedEventTag('all');
                            setFilterStartDate(defaultFilterStart);
                            setFilterEndDate(defaultFilterEnd);
                          }}
                          className="hero-entree ml-auto min-h-[44px] font-bold text-encre underline decoration-or decoration-2 underline-offset-4"
                        >
                          Réinitialiser
                        </button>
                      )}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Liste label="Âge" valeur={selectedAgeTag} onChange={setSelectedAgeTag}>
                        <option value="all">Tous les âges</option>
                        {AGE_TAGS.map((tag) => (
                          <option key={tag} value={tag}>{tag}</option>
                        ))}
                      </Liste>
                      <Liste label="Type" valeur={selectedEventTag} onChange={setSelectedEventTag}>
                        <option value="all">Tous les types</option>
                        {EVENT_TAGS.map((tag) => (
                          <option key={tag} value={tag}>{tag}</option>
                        ))}
                      </Liste>
                      <div>
                        <ChampDate label="Du" valeur={filterStartDate} onChange={setFilterStartDate} />
                        <p className="mt-1.5 pl-5 text-sm text-encre">{formatDateFr(filterStartDate)}</p>
                      </div>
                      <div>
                        <ChampDate label="Au" valeur={filterEndDate} onChange={setFilterEndDate} />
                        <p className="mt-1.5 pl-5 text-sm text-encre">{formatDateFr(filterEndDate)}</p>
                      </div>
                    </div>
                  </div>

                  <div
                    key={[selectedAgeTag, selectedEventTag, filterStartDate, filterEndDate].join('|')}
                    aria-live="polite"
                    className="arrivee space-y-4"
                  >
                    {aVenir.length === 0 ? (
                      <p className="py-8 text-center">Aucun événement ne correspond à cette période/ce filtre.</p>
                    ) : (
                      aVenir.map((event, index) => renderEvenement(event, index, true))
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          <Reveal className="mt-14 rounded-[28px] bg-papier p-6 sm:p-9 lg:mt-20 lg:rounded-[36px]">
            <h4 className="titre-carte mb-4">Légende</h4>
            <div className="flex flex-wrap gap-x-7 gap-y-2">
              {LEGENDE.map(({ type, label }) => (
                <div key={type} className="flex items-center gap-2.5 text-encre">
                  <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ backgroundColor: TYPES[type].couleur }} />
                  {label}
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-4xl text-base">
              <strong className="text-encre">Notes :</strong> Les événements sont basés sur le calendrier prévisionnel.
              Les dates et lieux peuvent être modifiés. Les vacances scolaires correspondent à la zone C (Académie de Montpellier).{' '}
              <strong className="text-encre">Cliquez sur un jour</strong> pour voir les événements de cette date. Les inscriptions se font via le formulaire Google du club.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Calendar;
