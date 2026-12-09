import React, { useState, useMemo, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { EventDetailModal } from './components/EventDetailModal';
import { NusantaraMapCanvas } from './components/NusantaraMapCanvas';
import { HorizontalTimeScrubber } from './components/HorizontalTimeScrubber';
import { INDONESIA_HISTORICAL_EVENTS } from './data/indonesianTimelineData';
import { HistoricalEvent, EventCategory, HistoricalEra, LegalStatus } from './types/timeline';
import { Scale, Database, Plus, Monitor, ArrowRight } from 'lucide-react';
import { parseDateInput, formatDateIndo } from './utils/dateUtils';

// Lazy-loaded components for ultra-fast startup and cold start immunity
const HeroSection = lazy(() => import('./components/HeroSection').then((m) => ({ default: m.HeroSection })));
const FilterControls = lazy(() => import('./components/FilterControls').then((m) => ({ default: m.FilterControls })));
const TimelineView = lazy(() => import('./components/TimelineView').then((m) => ({ default: m.TimelineView })));
const RegulationRegistryView = lazy(() => import('./components/RegulationRegistryView').then((m) => ({ default: m.RegulationRegistryView })));
const ComparisonModal = lazy(() => import('./components/ComparisonModal').then((m) => ({ default: m.ComparisonModal })));
const HistoryQuizModal = lazy(() => import('./components/HistoryQuizModal').then((m) => ({ default: m.HistoryQuizModal })));
const PersonalDatabaseManagerModal = lazy(() => import('./components/PersonalDatabaseManagerModal').then((m) => ({ default: m.PersonalDatabaseManagerModal })));
const DesktopInstallModal = lazy(() => import('./components/DesktopInstallModal').then((m) => ({ default: m.DesktopInstallModal })));
const SavedEventsDrawer = lazy(() => import('./components/SavedEventsDrawer').then((m) => ({ default: m.SavedEventsDrawer })));

const STORAGE_KEY_EVENTS = 'kronik_indonesia_database';
const STORAGE_KEY_SAVED = 'kronik_indonesia_saved';

export default function App() {
  // Navigation View: default to 'timemap' (the horizontal ruler + map theme requested by user)
  const [activeView, setActiveView] = useState<'timemap' | 'vertical' | 'registry' | 'comparison' | 'quiz'>('timemap');

  // Personal Database State (loaded from localStorage on PC, fallback to default national dataset)
  const [events, setEvents] = useState<HistoricalEvent[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_EVENTS);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((e: HistoricalEvent) => {
            const def = INDONESIA_HISTORICAL_EVENTS.find((d) => d.id === e.id);
            if (def?.dokumenPdfUrl && !e.dokumenPdfUrl) {
              return {
                ...e,
                dokumenPdfUrl: def.dokumenPdfUrl,
                regulasi: e.regulasi
                  ? { ...e.regulasi, dokumenPdfUrl: def.dokumenPdfUrl }
                  : undefined,
              };
            }
            return e;
          });
        }
      }
    } catch (e) {
      console.error('Failed to parse stored events', e);
    }
    return INDONESIA_HISTORICAL_EVENTS;
  });

  // Save database changes to localStorage
  const handleSaveEvents = (updated: HistoricalEvent[]) => {
    setEvents(updated);
    try {
      localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save events to localStorage', e);
    }
  };

  const handleResetToDefault = () => {
    setEvents(INDONESIA_HISTORICAL_EVENTS);
    try {
      localStorage.removeItem(STORAGE_KEY_EVENTS);
    } catch (e) {
      console.error(e);
    }
  };

  // Horizontal Scrubber Active Date (defaults to 17 Agustus 1945)
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date(1945, 7, 17));
  const [currentEvent, setCurrentEvent] = useState<HistoricalEvent | null>(() => {
    return INDONESIA_HISTORICAL_EVENTS.find((e) => e.id === 'proklamasi-kemerdekaan-1945') || INDONESIA_HISTORICAL_EVENTS[0];
  });

  // Date Filter State (e.g. 12 Agustus 1981)
  const [activeDateFilter, setActiveDateFilter] = useState<Date | null>(null);

  // Map Canvas filter mode
  const [mapFilterMode, setMapFilterMode] = useState<string>('all');

  // Filters for Vertical Timeline
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'all'>('all');
  const [selectedEra, setSelectedEra] = useState<HistoricalEra | 'all'>('all');
  const [selectedLegalStatus, setSelectedLegalStatus] = useState<LegalStatus | 'all'>('all');
  const [onlyRegulations, setOnlyRegulations] = useState(false);
  const [sortAscending, setSortAscending] = useState(true);

  // Modals state
  const [selectedDetailEvent, setSelectedDetailEvent] = useState<HistoricalEvent | null>(null);
  const [isDatabaseManagerOpen, setIsDatabaseManagerOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<HistoricalEvent | null>(null);
  const [prefillDate, setPrefillDate] = useState<{ hari: number; bulan: number; tahun: number } | null>(null);
  const [isDesktopInstallOpen, setIsDesktopInstallOpen] = useState(false);

  // Comparison State
  const [comparisonA, setComparisonA] = useState<HistoricalEvent | null>(null);
  const [comparisonB, setComparisonB] = useState<HistoricalEvent | null>(null);

  // Saved Bookmarks
  const [savedEventIds, setSavedEventIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_SAVED);
      if (stored) {
        return new Set(JSON.parse(stored));
      }
    } catch {
      // fallback
    }
    return new Set<string>(['pengesahan-uud-1945', 'uupa-no-5-tahun-1960', 'kuhp-nasional-uu-1-2023']);
  });

  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(Array.from(savedEventIds)));
    } catch {
      // Ignore
    }
  }, [savedEventIds]);

  const handleToggleSave = (eventId: string) => {
    setSavedEventIds((prev) => {
      const next = new Set(prev);
      if (next.has(eventId)) {
        next.delete(eventId);
      } else {
        next.add(eventId);
      }
      return next;
    });
  };

  const handleClearAllSaved = () => {
    setSavedEventIds(new Set());
  };

  // Filtered Events for Map/Timeline based on filterMode
  const eventsForMap = useMemo(() => {
    if (mapFilterMode === 'regulations') {
      return events.filter((e) => e.isRegulasiKebijakan);
    }
    if (mapFilterMode === 'politik') {
      return events.filter((e) => e.kategori === 'politik_pemerintahan' || e.kategori === 'peristiwa_sejarah_politik');
    }
    if (mapFilterMode === 'ekonomi') {
      return events.filter((e) => e.kategori === 'ekonomi_bisnis' || e.kategori === 'kebijakan_pemerintah_ekonomi');
    }
    if (mapFilterMode === 'games') {
      return events.filter((e) => e.kategori === 'games_esports');
    }
    if (mapFilterMode === 'entertainment') {
      return events.filter((e) => e.kategori === 'entertainment_budaya');
    }
    if (mapFilterMode === 'tokoh') {
      return events.filter((e) => e.kategori === 'tokoh_sosial');
    }
    return events;
  }, [events, mapFilterMode]);

  // Filtered Events for Vertical View
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      // Date filter (exact day, month, year)
      if (activeDateFilter) {
        const targetDay = activeDateFilter.getDate();
        const targetMonth = activeDateFilter.getMonth() + 1;
        const targetYear = activeDateFilter.getFullYear();
        if (event.hari !== targetDay || event.bulan !== targetMonth || event.tahun !== targetYear) {
          return false;
        }
      }

      if (selectedCategory !== 'all' && event.kategori !== selectedCategory) {
        return false;
      }
      if (selectedEra !== 'all' && event.era !== selectedEra) {
        return false;
      }
      if (onlyRegulations && !event.isRegulasiKebijakan) {
        return false;
      }
      if (selectedLegalStatus !== 'all') {
        if (!event.regulasi || event.regulasi.status !== selectedLegalStatus) {
          return false;
        }
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesTitle = event.judul.toLowerCase().includes(q);
        const matchesSubtitle = event.subjudul?.toLowerCase().includes(q) ?? false;
        const matchesSummary = event.ringkasan.toLowerCase().includes(q);
        const matchesDetail = event.uraianLengkap.toLowerCase().includes(q);
        const matchesLawNumber = event.regulasi?.nomorRegulasi.toLowerCase().includes(q) ?? false;
        const matchesArticles = event.regulasi?.pasalKunci?.some((p) => p.toLowerCase().includes(q)) ?? false;
        const matchesLocation = event.lokasi.toLowerCase().includes(q);
        const matchesFigures = event.tokohKunci.some((t) => t.toLowerCase().includes(q));
        const matchesYear = event.tahun.toString().includes(q);
        const matchesDate = event.tanggalLengkap.toLowerCase().includes(q);

        // Smart parse for date search queries like "12 Agustus 1981" or "12-08-1981"
        const parsedQueryDate = parseDateInput(searchQuery);
        let matchesParsed = false;
        if (parsedQueryDate) {
          const yearMatch = parsedQueryDate.year ? event.tahun === parsedQueryDate.year : true;
          const monthMatch = parsedQueryDate.month ? event.bulan === parsedQueryDate.month : true;
          const dayMatch = parsedQueryDate.day ? event.hari === parsedQueryDate.day : true;
          matchesParsed = yearMatch && monthMatch && dayMatch;
        }

        return (
          matchesTitle ||
          matchesSubtitle ||
          matchesSummary ||
          matchesDetail ||
          matchesLawNumber ||
          matchesArticles ||
          matchesLocation ||
          matchesFigures ||
          matchesYear ||
          matchesDate ||
          matchesParsed
        );
      }
      return true;
    }).sort((a, b) => {
      const timeA = new Date(a.tahun, a.bulan - 1, a.hari).getTime();
      const timeB = new Date(b.tahun, b.bulan - 1, b.hari).getTime();
      return sortAscending ? timeA - timeB : timeB - timeA;
    });
  }, [events, activeDateFilter, selectedCategory, selectedEra, onlyRegulations, selectedLegalStatus, searchQuery, sortAscending]);

  const savedEventsList = useMemo(() => {
    return events.filter((e) => savedEventIds.has(e.id));
  }, [events, savedEventIds]);

  const totalRegulations = useMemo(() => {
    return events.filter((e) => e.isRegulasiKebijakan).length;
  }, [events]);

  const handleStartComparison = (event: HistoricalEvent) => {
    setComparisonA(event);
    const counterpart = events.find((e) => e.id !== event.id && e.isRegulasiKebijakan) || events[0];
    setComparisonB(counterpart);
    setActiveView('comparison');
  };

  const handleOpenEdit = (event: HistoricalEvent) => {
    setEventToEdit(event);
    setPrefillDate(null);
    setIsDatabaseManagerOpen(true);
  };

  const handleOpenAddNew = () => {
    setEventToEdit(null);
    setPrefillDate({
      hari: currentDate.getDate(),
      bulan: currentDate.getMonth() + 1,
      tahun: currentDate.getFullYear(),
    });
    setIsDatabaseManagerOpen(true);
  };

  const handleAddNewForDate = (date: { hari: number; bulan: number; tahun: number }) => {
    setEventToEdit(null);
    setPrefillDate(date);
    setIsDatabaseManagerOpen(true);
  };

  // Formatted date string for active scrubber
  const currentDateFormatted = useMemo(() => {
    return formatDateIndo(currentDate);
  }, [currentDate]);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-stone-900 flex flex-col font-sans selection:bg-amber-200">
      {/* 3-Zone Top Bar */}
      <Header
        activeView={activeView}
        onSelectView={setActiveView}
        savedCount={savedEventIds.size}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
        onOpenDatabaseManager={handleOpenAddNew}
        onOpenDesktopInstall={() => setIsDesktopInstallOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* VIEW 1: HORIZONTAL TIMELINE & ATLAS SCRUBBER */}
        {activeView === 'timemap' && (
          <div className="flex-1 flex flex-col">
            {/* Upper Section: Interactive Nusantara Map with Atlas Figures and Floating Card */}
            <NusantaraMapCanvas
              currentEvent={currentEvent}
              currentDateText={currentDateFormatted}
              currentYear={currentDate.getFullYear()}
              allEvents={eventsForMap}
              onSelectEvent={(ev) => {
                setCurrentEvent(ev);
                setCurrentDate(new Date(ev.tahun, ev.bulan - 1, ev.hari));
              }}
              onOpenDetailModal={setSelectedDetailEvent}
              onOpenEditModal={handleOpenEdit}
              onOpenAddModal={handleOpenAddNew}
              filterMode={mapFilterMode}
              onFilterModeChange={setMapFilterMode}
            />

            {/* Middle Section: The Continuous Horizontal Scrubber Ruler Line (Per Tanggal) with Date Filter */}
            <HorizontalTimeScrubber
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              events={eventsForMap}
              onSelectEvent={setCurrentEvent}
              currentEvent={currentEvent}
              activeDateFilter={activeDateFilter}
              onDateFilterChange={(targetDate) => {
                setActiveDateFilter(targetDate);
                if (targetDate) {
                  setCurrentDate(targetDate);
                  const exact = events.find(
                    (e) =>
                      e.hari === targetDate.getDate() &&
                      e.bulan === targetDate.getMonth() + 1 &&
                      e.tahun === targetDate.getFullYear()
                  );
                  if (exact) {
                    setCurrentEvent(exact);
                  }
                }
              }}
              onAddNewEventForDate={handleAddNewForDate}
              onOpenDetailModal={setSelectedDetailEvent}
            />

            {/* Lower Section: Quick Highlights & Personal Database Prompt */}
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
              {/* Quick Actions Row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white border border-stone-200 rounded-xl shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-900 shrink-0">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
                      Ingin Menambahkan Database Hukum Sendiri?
                    </h4>
                    <p className="text-xs text-stone-600">
                      Anda bisa menambah undang-undang atau kebijakan pemerintah khusus sesuai tanggal yang Anda inginkan (misal: 12 Agustus 1981).
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleOpenAddNew}
                    className="px-4 py-2 bg-amber-900 hover:bg-amber-800 text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Tambah Regulasi Sendiri</span>
                  </button>

                  <button
                    onClick={() => setIsDesktopInstallOpen(true)}
                    className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <Monitor className="w-3.5 h-3.5 text-stone-600" />
                    <span>Install ke PC</span>
                  </button>
                </div>
              </div>

              {/* Landmark Events in the Current Decade/Era */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif font-bold text-lg text-stone-900">
                    Peristiwa & Undang-Undang di Sekitar Tahun {currentDate.getFullYear()}
                  </h3>
                  <button
                    onClick={() => setActiveView('registry')}
                    className="text-xs font-semibold text-amber-900 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Lihat Semua di Buku Putih Regulasi</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {events
                    .filter((ev) => Math.abs(ev.tahun - currentDate.getFullYear()) <= 6)
                    .slice(0, 3)
                    .map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => {
                          setCurrentEvent(ev);
                          setCurrentDate(new Date(ev.tahun, ev.bulan - 1, ev.hari));
                        }}
                        className={`p-4 rounded-xl border transition-all cursor-pointer ${
                          currentEvent?.id === ev.id
                            ? 'bg-amber-50/90 border-amber-300 ring-2 ring-amber-700/20 shadow-xs'
                            : 'bg-white border-stone-200 hover:border-stone-400 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-stone-500 mb-1">
                          <span className="font-semibold text-amber-950">{ev.tanggalLengkap}</span>
                          <span>{ev.lokasi}</span>
                        </div>
                        <h4 className="font-serif font-bold text-stone-900 text-sm leading-snug">
                          {ev.judul}
                        </h4>
                        {ev.regulasi && (
                          <div className="mt-1.5 flex items-center gap-1 text-[11px] font-mono text-amber-900">
                            <Scale className="w-3 h-3" />
                            <span>{ev.regulasi.nomorRegulasi}</span>
                          </div>
                        )}
                        <p className="mt-2 text-xs text-stone-600 line-clamp-2">
                          {ev.ringkasan}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: VERTICAL CHRONOLOGICAL CHAPTER TIMELINE */}
        {activeView === 'vertical' && (
          <Suspense
            fallback={
              <div className="py-24 text-center text-stone-500">
                <div className="inline-block w-8 h-8 border-3 border-amber-800 border-t-transparent rounded-full animate-spin mb-3"></div>
                <p className="font-serif text-lg text-stone-800">Menyiapkan Linimasa Vertikal...</p>
              </div>
            }
          >
            <div>
              <HeroSection
                totalEvents={events.length}
                totalRegulations={totalRegulations}
                onExploreClick={() => {
                  const el = document.getElementById('vertical-timeline');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                onSelectLawRegistry={() => setActiveView('registry')}
              />

              <div id="vertical-timeline">
                <FilterControls
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  selectedEra={selectedEra}
                  onEraChange={setSelectedEra}
                  selectedLegalStatus={selectedLegalStatus}
                  onLegalStatusChange={setSelectedLegalStatus}
                  onlyRegulations={onlyRegulations}
                  onToggleOnlyRegulations={() => setOnlyRegulations((prev) => !prev)}
                  sortAscending={sortAscending}
                  onToggleSort={() => setSortAscending((prev) => !prev)}
                  totalFiltered={filteredEvents.length}
                  selectedDateFilter={
                    activeDateFilter
                      ? {
                          day: activeDateFilter.getDate(),
                          month: activeDateFilter.getMonth() + 1,
                          year: activeDateFilter.getFullYear(),
                        }
                      : null
                  }
                  onDateFilterChange={(dateState) => {
                    if (dateState && dateState.year) {
                      const d = new Date(
                        dateState.year,
                        (dateState.month || 1) - 1,
                        dateState.day || 1
                      );
                      setActiveDateFilter(d);
                      setCurrentDate(d);
                    } else {
                      setActiveDateFilter(null);
                    }
                  }}
                />

                <TimelineView
                  events={filteredEvents}
                  onSelectEvent={setSelectedDetailEvent}
                  savedEventIds={savedEventIds}
                  onToggleSave={handleToggleSave}
                  onCompareWith={handleStartComparison}
                  onResetFilters={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setSelectedEra('all');
                    setSelectedLegalStatus('all');
                    setOnlyRegulations(false);
                    setActiveDateFilter(null);
                  }}
                  onSwitchToRegistry={() => setActiveView('registry')}
                  activeDateText={activeDateFilter ? formatDateIndo(activeDateFilter) : null}
                  onAddNewEvent={() => {
                    if (activeDateFilter) {
                      handleAddNewForDate({
                        hari: activeDateFilter.getDate(),
                        bulan: activeDateFilter.getMonth() + 1,
                        tahun: activeDateFilter.getFullYear(),
                      });
                    } else {
                      handleOpenAddNew();
                    }
                  }}
                />
              </div>
            </div>
          </Suspense>
        )}

        {/* VIEW 3: REGULATION REGISTRY MATRIX */}
        {activeView === 'registry' && (
          <Suspense fallback={<div className="py-20 text-center text-stone-500">Memuat Matriks Regulasi...</div>}>
            <RegulationRegistryView
              events={events}
              onSelectEvent={setSelectedDetailEvent}
              onCompareWith={handleStartComparison}
            />
          </Suspense>
        )}

        {/* VIEW 4: REGULATION COMPARISON */}
        {activeView === 'comparison' && (
          <Suspense fallback={<div className="py-20 text-center text-stone-500">Memuat Komparasi Hukum...</div>}>
            <ComparisonModal
              events={events}
              initialEventA={comparisonA}
              initialEventB={comparisonB}
              onClose={() => setActiveView('timemap')}
              onSelectDetail={setSelectedDetailEvent}
            />
          </Suspense>
        )}

        {/* VIEW 5: QUIZ */}
        {activeView === 'quiz' && (
          <Suspense fallback={null}>
            <HistoryQuizModal onClose={() => setActiveView('timemap')} />
          </Suspense>
        )}
      </main>

      {/* Event Detail Modal (Archival Dossier) */}
      <EventDetailModal
        event={selectedDetailEvent}
        onClose={() => setSelectedDetailEvent(null)}
        isSaved={selectedDetailEvent ? savedEventIds.has(selectedDetailEvent.id) : false}
        onToggleSave={handleToggleSave}
        onCompareWith={handleStartComparison}
        onOpenEditModal={handleOpenEdit}
      />

      {/* Personal Database Manager Modal (Only loaded when user opens it) */}
      {isDatabaseManagerOpen && (
        <Suspense fallback={null}>
          <PersonalDatabaseManagerModal
            isOpen={isDatabaseManagerOpen}
            onClose={() => {
              setIsDatabaseManagerOpen(false);
              setPrefillDate(null);
            }}
            events={events}
            onSaveEvents={handleSaveEvents}
            onResetToDefault={handleResetToDefault}
            initialEditEvent={eventToEdit}
            prefillDate={prefillDate}
          />
        </Suspense>
      )}

      {/* Desktop PC Install Modal (Only loaded when user opens it) */}
      {isDesktopInstallOpen && (
        <Suspense fallback={null}>
          <DesktopInstallModal
            isOpen={isDesktopInstallOpen}
            onClose={() => setIsDesktopInstallOpen(false)}
          />
        </Suspense>
      )}

      {/* Saved Bookmarks Drawer (Only loaded when user opens it) */}
      {isSavedDrawerOpen && (
        <Suspense fallback={null}>
          <SavedEventsDrawer
            isOpen={isSavedDrawerOpen}
            onClose={() => setIsSavedDrawerOpen(false)}
            savedEvents={savedEventsList}
            onRemoveSaved={handleToggleSave}
            onClearAll={handleClearAllSaved}
            onSelectEvent={(ev) => {
              setIsSavedDrawerOpen(false);
              setSelectedDetailEvent(ev);
            }}
          />
        </Suspense>
      )}

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-[#F5F2EB] py-8 text-xs text-stone-600 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-serif font-bold text-stone-900 block text-sm">
              Kronik Sejarah & Regulasi Indonesia (1945–Sekarang)
            </span>
            <span className="text-[11px] text-stone-500">
              Garis horizontal interaktif per tanggal & database hukum personal. Tersimpan lokal di komputer Anda.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDatabaseManagerOpen(true)}
              className="text-amber-900 font-semibold hover:underline cursor-pointer"
            >
              Kelola Database Personal
            </button>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <button
              onClick={() => setIsDesktopInstallOpen(true)}
              className="text-stone-700 font-semibold hover:underline cursor-pointer"
            >
              Mode Desktop PC (Offline)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
