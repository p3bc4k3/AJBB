import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Clock, AlertCircle, Calendar as CalendarIcon, MapPin, Filter } from 'lucide-react';
import { events, Event, AGE_TAGS, EVENT_TAGS, eventMatchesAgeTag, eventMatchesEventTag } from '../../events';
import { holidays, isHoliday, Holiday } from '../../holidays';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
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
        <div className="flex items-center gap-2 text-red-600 text-sm mt-3 p-3 bg-red-50 rounded-lg border border-red-200">
          <AlertCircle size={14} />
          <span className="font-medium">Inscriptions fermées</span>
        </div>
      );
    }
    
    if (status === 'lastDay') {
      return (
        <div className="mt-3">
          <div className="flex items-center gap-2 text-orange-700 text-sm mb-3 p-2 bg-orange-50 rounded-lg border border-orange-200">
            <AlertCircle size={12} />
            <span className="font-medium">⚠️ Dernier jour pour s'inscrire !</span>
          </div>
          <button
            onClick={() => handleRegistration(event)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white text-sm font-medium rounded-lg hover:bg-orange-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
          >
            <ExternalLink size={14} />
            S'inscrire
          </button>
        </div>
      );
    }
    
    return (
      <button
        onClick={() => handleRegistration(event)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white text-sm font-medium rounded-lg hover:bg-black transition-all duration-300 transform hover:-translate-y-1 shadow-lg mt-3"
      >
        <ExternalLink size={14} />
        S'inscrire
      </button>
    );
  };

  const renderEventStatus = (event: Event) => {
    const eventStatus = getEventStatus(event);
    
    if (eventStatus === 'past') {
      return (
        <div className="flex items-center gap-2 text-gray-500 text-sm mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <Clock size={14} />
          <span className="font-medium">Événement terminé</span>
        </div>
      );
    }
    
    return null;
  };

  return (
    <section id="calendrier" className="py-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black mb-4 text-gray-900">Calendrier</h1>
          <p className="text-lg text-gray-600">Événements à venir et dates importantes</p>
        </div>

        <div className="mb-8 p-4 bg-orange-50 rounded-lg border border-orange-200 text-center text-sm text-orange-800">
          Les dates de ce calendrier sont <strong>prévisionnelles</strong> et peuvent évoluer. Les grands
          événements du club sont annoncés officiellement sur notre communauté WhatsApp.
        </div>

        {/* Événements du jour - Version discrète */}
        {getTodayEvents().length > 0 && (
          <div className="mb-8 bg-yellow-50 rounded-xl p-6 shadow-sm border border-yellow-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                <CalendarIcon size={16} className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Aujourd'hui</h3>
                <p className="text-sm text-yellow-700">
                  {new Date().toLocaleDateString('fr-FR', { 
                    weekday: 'long', 
                    day: 'numeric',
                    month: 'long'
                  })}
                </p>
              </div>
            </div>
            
            <div className="space-y-3">
              {getTodayEvents().map((event, index) => (
                <div key={index} className={`p-4 bg-white rounded-lg shadow-sm border-l-4 hover:shadow-md transition-all duration-200 ${
                  event.type === 'competition' ? 'border-red-500' : 
                  event.type === 'training' ? 'border-blue-500' : 
                  'border-yellow-600'
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{event.title}</h4>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          event.type === 'competition' ? 'bg-red-100 text-red-700' : 
                          event.type === 'training' ? 'bg-blue-100 text-blue-700' : 
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {event.type === 'competition' ? 'Compétition' : 
                           event.type === 'training' ? 'Stage' : 
                           'Événement'}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                      
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        {event.category && (
                          <span className="flex items-center gap-1">
                            👥 {event.category}
                          </span>
                        )}
                        
                        {event.location && (
                          <a
                            href={event.locationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors duration-200"
                          >
                            <MapPin size={12} />
                            {event.location}
                          </a>
                        )}
                      </div>
                      
                      {event.registrationDeadline && (
                        <div className="mt-3 pt-3 border-t border-gray-100">
                          {getEventStatus(event) === 'future' && (
                            <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                              <Clock size={12} />
                              <span>
                                Inscription avant le {event.registrationDeadline.toLocaleDateString('fr-FR')}
                              </span>
                            </div>
                          )}
                          {getEventStatus(event) === 'future' && renderRegistrationButton(event)}
                          {getEventStatus(event) === 'past' && renderEventStatus(event)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Calendar */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-yellow-600 text-white p-6 flex items-center justify-between">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
              >
                <ChevronLeft size={20} />
              </button>
              <h3 className="text-xl font-bold">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <button
                onClick={() => navigateMonth('next')}
                className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="grid grid-cols-7">
              {dayHeaders.map(day => (
                <div key={day} className="bg-gray-100 p-4 text-center font-semibold text-gray-600 text-sm">
                  {day}
                </div>
              ))}
              
              {getDaysInMonth().map((day, index) => (
                <div
                  key={index}
                  onClick={() => handleDayClick(day || 0)}
                  className={`aspect-square flex items-center justify-center border border-gray-200 relative cursor-pointer hover:bg-gray-50 transition-colors duration-200 overflow-hidden ${
                    !day ? 'text-gray-300' : ''
                  } ${
                    isToday(day || 0) ? 'bg-yellow-600 text-white font-bold' : ''
                  } ${
                    selectedDate && day && selectedDate.toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString() 
                      ? 'ring-2 ring-yellow-600 bg-yellow-50' : ''
                  } ${
                    getHolidayForDay(day || 0) ? 'bg-orange-50' : ''
                  }`}
                >
                  {/* Lignes pour événements multi-jours */}
                  {day && getMultiDayEventsForDay(day).map((event, eventIndex) => {
                    const position = getEventPosition(day, event);
                    if (!position || !position.hasMultipleDays) return null;
                    
                    const eventColor = event.type === 'competition' ? '#ef4444' : 
                                     event.type === 'training' ? '#3b82f6' : 
                                     '#eab308';
                    
                    return (
                      <div key={eventIndex} className="absolute inset-0 pointer-events-none">
                        {/* Ligne horizontale en haut */}
                        <div 
                          className="absolute top-1 h-1 opacity-80 rounded-full"
                          style={{
                            backgroundColor: eventColor,
                            left: position.isStart ? '50%' : '0%',
                            right: position.isEnd ? '50%' : '0%',
                            top: `${4 + eventIndex * 6}px`
                          }}>
                        </div>
                        
                        {/* Cercle de début */}
                        {position.isStart && (
                          <div 
                            className="absolute w-2 h-2 rounded-full border border-white shadow-sm"
                            style={{
                              backgroundColor: eventColor,
                              left: '50%',
                              transform: 'translateX(-50%)',
                              top: `${2 + eventIndex * 6}px`
                            }}>
                          </div>
                        )}
                        
                        {/* Cercle de fin */}
                        {position.isEnd && (
                          <div 
                            className="absolute w-2 h-2 rounded-full border border-white shadow-sm"
                            style={{
                              backgroundColor: eventColor,
                              left: '50%',
                              transform: 'translateX(-50%)',
                              top: `${2 + eventIndex * 6}px`
                            }}>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  
                  {day}
                  
                  {/* Points d'événements */}
                  {hasEvent(day || 0) && (
                    <div className="absolute bottom-1 right-1">
                      {!getHolidayForDay(day || 0) && (
                        <div className={`w-2 h-2 rounded-full ${
                          getEventTypeForDay(day || 0) === 'competition' ? 'bg-red-500' : 
                          getEventTypeForDay(day || 0) === 'training' ? 'bg-blue-500' : 
                          'bg-yellow-600'
                        }`}></div>
                      )}
                      {getHolidayForDay(day || 0) && events.filter(event => !getMultiDayEventsForDay(day || 0).includes(event)).some(event => 
                        event.date.toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day || 0).toDateString()
                      ) && (
                        <div className={`w-2 h-2 rounded-full ${
                          getEventTypeForDay(day || 0) === 'competition' ? 'bg-red-500' : 
                          getEventTypeForDay(day || 0) === 'training' ? 'bg-blue-500' : 
                          'bg-yellow-600'
                        }`}></div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            {selectedDate ? (
              <>
                <h3 className="text-xl font-bold mb-6 text-gray-900">
                  Événements du {selectedDate.getDate()} {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
                </h3>
                
                <div className="space-y-4 mb-8">
                  {getEventsForDate(selectedDate).length === 0 ? (
                    <p className="text-center text-gray-500 py-4">
                      Aucun événement prévu ce jour.
                    </p>
                  ) : (
                    getEventsForDate(selectedDate).map((event, index) => (
                      <div key={index} className={`p-6 bg-gray-50 rounded-lg border-l-4 ${
                        event.type === 'holiday' ? 'border-orange-500' :
                        event.type === 'competition' ? 'border-red-500' : 
                        event.type === 'training' ? 'border-blue-500' : 
                        'border-yellow-600'
                      }`}>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-gray-900">{event.title}</h4>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              event.type === 'holiday' ? 'bg-orange-100 text-orange-700' :
                              event.type === 'competition' ? 'bg-red-100 text-red-700' : 
                              event.type === 'training' ? 'bg-blue-100 text-blue-700' : 
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {event.type === 'holiday' ? 'Vacances' :
                              event.type === 'competition' ? 'Compétition' : 
                               event.type === 'training' ? 'Stage' : 
                               'Événement'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{event.description}</p>
                          {event.category && (
                            <p className="text-xs text-gray-500">Catégorie: {event.category}</p>
                          )}
                          
                          {event.location && (
                            <div className="mt-2">
                              <a
                                href={event.locationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 transition-colors duration-200"
                              >
                                <MapPin size={12} />
                                {event.location}
                              </a>
                            </div>
                          )}
                          
                          {event.type !== 'holiday' && event.registrationDeadline && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              {getEventStatus(event) === 'future' && (
                                <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                                  <Clock size={12} />
                                  <span>
                                    Inscription avant le {event.registrationDeadline.toLocaleDateString('fr-FR')}
                                  </span>
                                </div>
                              )}
                              {getEventStatus(event) === 'future' && renderRegistrationButton(event)}
                              {getEventStatus(event) === 'past' && renderEventStatus(event)}
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <button
                  onClick={() => setSelectedDate(null)}
                  className="mb-6 px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                >
                  ← Retour aux événements à venir
                </button>
              </>
            ) : (
              <h3 className="text-xl font-bold mb-6 text-gray-900">Événements à venir</h3>
            )}
            
            {!selectedDate && (
              <>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Filter size={18} className="text-yellow-600" />
                    <h4 className="font-bold text-gray-900">Filtrer par catégorie</h4>
                    {hasActiveTagFilters && (
                      <button
                        onClick={() => {
                          setSelectedAgeTag('all');
                          setSelectedEventTag('all');
                          setFilterStartDate(defaultFilterStart);
                          setFilterEndDate(defaultFilterEnd);
                        }}
                        className="ml-auto text-xs text-yellow-700 hover:text-black underline"
                      >
                        Réinitialiser
                      </button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Âge</label>
                      <select
                        value={selectedAgeTag}
                        onChange={(e) => setSelectedAgeTag(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
                      >
                        <option value="all">Tous les âges</option>
                        {AGE_TAGS.map((tag) => (
                          <option key={tag} value={tag}>{tag}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Type</label>
                      <select
                        value={selectedEventTag}
                        onChange={(e) => setSelectedEventTag(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
                      >
                        <option value="all">Tous les types</option>
                        {EVENT_TAGS.map((tag) => (
                          <option key={tag} value={tag}>{tag}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Du</label>
                      <input
                        type="date"
                        value={filterStartDate}
                        onChange={(e) => setFilterStartDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
                      />
                      <p className="text-xs text-gray-500 mt-1">{formatDateFr(filterStartDate)}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Au</label>
                      <input
                        type="date"
                        value={filterEndDate}
                        onChange={(e) => setFilterEndDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
                      />
                      <p className="text-xs text-gray-500 mt-1">{formatDateFr(filterEndDate)}</p>
                    </div>
                  </div>
                </div>

              <div className="space-y-4">
                {getUpcomingEvents().length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    Aucun événement ne correspond à cette période/ce filtre.
                  </p>
                ) : (
                  getUpcomingEvents().map((event, index) => (
                    <div key={index} className={`p-6 bg-gray-50 rounded-lg border-l-4 ${
                        event.type === 'holiday' ? 'border-orange-500' :
                        event.type === 'competition' ? 'border-red-500' : 
                        event.type === 'training' ? 'border-blue-500' : 
                        'border-yellow-600'
                      }`}>
                      <div className="flex gap-4">
                        <div className="text-center min-w-[60px]">
                          <div className={`text-xl font-bold ${
                            event.type === 'holiday' ? 'text-orange-500' :
                            event.type === 'competition' ? 'text-red-500' : 
                            event.type === 'training' ? 'text-blue-500' : 
                            'text-yellow-600'
                          }`}>
                            {event.date.getDate()}
                          </div>
                          <div className="text-xs text-gray-600 uppercase">
                            {monthNames[event.date.getMonth()].slice(0, 3)}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-gray-900">{event.title}</h4>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              event.type === 'holiday' ? 'bg-orange-100 text-orange-700' :
                              event.type === 'competition' ? 'bg-red-100 text-red-700' : 
                              event.type === 'training' ? 'bg-blue-100 text-blue-700' : 
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {event.type === 'holiday' ? 'Vacances' :
                              event.type === 'competition' ? 'Compétition' : 
                               event.type === 'training' ? 'Stage' : 
                               'Événement'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{event.description}</p>
                          {event.category && (
                            <p className="text-xs text-gray-500 mb-2">Catégorie: {event.category}</p>
                          )}
                          
                          {event.location && (
                            <div className="mb-2">
                              <a
                                href={event.locationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 transition-colors duration-200"
                              >
                                <MapPin size={12} />
                                {event.location}
                              </a>
                            </div>
                          )}
                          
                          {event.type !== 'holiday' && event.registrationDeadline && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              {getEventStatus(event) === 'future' && (
                                <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                                  <Clock size={12} />
                                  <span>
                                    Inscription avant le {event.registrationDeadline.toLocaleDateString('fr-FR')}
                                  </span>
                                </div>
                              )}
                              {getEventStatus(event) === 'future' && renderRegistrationButton(event)}
                              {getEventStatus(event) === 'past' && renderEventStatus(event)}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              </>
            )}
          </div>
        </div>

        {/* Légende */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Légende</h4>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span>Vacances scolaires</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Compétitions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Stages</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-600 rounded-full"></div>
              <span>Événements</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <p className="text-sm text-blue-800">
              <strong>📝 Notes :</strong> Les événements sont basés sur le calendrier prévisionnel. 
              Les dates et lieux peuvent être modifiés. Les vacances scolaires correspondent à la zone C (Académie de Montpellier).
              <strong>Cliquez sur un jour</strong> pour voir les événements de cette date. Les inscriptions se font via le formulaire Google du club.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calendar;