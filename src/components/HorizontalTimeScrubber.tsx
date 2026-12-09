import React, { useRef, useState, useEffect } from 'react';
import { HistoricalEvent } from '../types/timeline';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  SkipBack,
  SkipForward,
  Calendar,
  RotateCcw,
  Clock,
  Search,
  X,
  Plus,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Sparkles,
  MapPin,
} from 'lucide-react';
import {
  MONTH_NAMES_ID,
  MONTH_SHORT_MAP,
  formatDateIndo,
  toInputDateFormat,
  parseDateInput,
  findClosestEvents,
} from '../utils/dateUtils';

interface HorizontalTimeScrubberProps {
  currentDate: Date; // Active date
  onDateChange: (date: Date) => void;
  events: HistoricalEvent[];
  onSelectEvent: (event: HistoricalEvent) => void;
  currentEvent: HistoricalEvent | null;
  onAddNewEventForDate?: (date: { hari: number; bulan: number; tahun: number }) => void;
  onOpenDetailModal?: (event: HistoricalEvent) => void;
  activeDateFilter?: Date | null;
  onDateFilterChange?: (date: Date | null) => void;
}

const START_DATE = new Date(1945, 7, 17); // 17 Agustus 1945
const END_DATE = new Date(2026, 11, 31);   // 31 Desember 2026
const TOTAL_SPAN_DAYS = Math.max(1, Math.round((END_DATE.getTime() - START_DATE.getTime()) / (1000 * 60 * 60 * 24)));

export const HorizontalTimeScrubber: React.FC<HorizontalTimeScrubberProps> = ({
  currentDate,
  onDateChange,
  events,
  onSelectEvent,
  currentEvent,
  onAddNewEventForDate,
  onOpenDetailModal,
  activeDateFilter,
  onDateFilterChange,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isDragging, setIsDragging] = useState(false);
  const scrubberRailRef = useRef<HTMLDivElement>(null);

  // Date Filter Modal / Popover State
  const [isDateFilterModalOpen, setIsDateFilterModalOpen] = useState(false);
  const [searchDateQuery, setSearchDateQuery] = useState('');
  const [inputDateIso, setInputDateIso] = useState(() => toInputDateFormat(currentDate));
  const [filterDay, setFilterDay] = useState<number>(() => currentDate.getDate());
  const [filterMonth, setFilterMonth] = useState<number>(() => currentDate.getMonth() + 1);
  const [filterYear, setFilterYear] = useState<number>(() => currentDate.getFullYear());
  const [dateSearchError, setDateSearchError] = useState<string | null>(null);

  // Calculate percentage along timeline [0, 100]
  const currentDaysFromStart = Math.max(0, Math.round((currentDate.getTime() - START_DATE.getTime()) / (1000 * 60 * 60 * 24)));
  const currentPercentage = Math.min(100, Math.max(0, (currentDaysFromStart / TOTAL_SPAN_DAYS) * 100));

  // Date calculation helper
  const dateFromPercentage = (pct: number): Date => {
    const days = Math.round((pct / 100) * TOTAL_SPAN_DAYS);
    const result = new Date(START_DATE.getTime());
    result.setDate(result.getDate() + days);
    return result;
  };

  // Sync input fields when currentDate changes and modal is closed
  useEffect(() => {
    if (!isDateFilterModalOpen) {
      setInputDateIso(toInputDateFormat(currentDate));
      setFilterDay(currentDate.getDate());
      setFilterMonth(currentDate.getMonth() + 1);
      setFilterYear(currentDate.getFullYear());
    }
  }, [currentDate, isDateFilterModalOpen]);

  // Autoplay loop
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        const nextDate = new Date(currentDate.getTime());
        nextDate.setDate(nextDate.getDate() + 30 * playbackSpeed);

        if (nextDate > END_DATE) {
          setIsPlaying(false);
        } else {
          onDateChange(nextDate);

          // Check if an event matches this new period
          const matched = events.find((e) => {
            const evDate = new Date(e.tahun, e.bulan - 1, e.hari);
            return Math.abs(evDate.getTime() - nextDate.getTime()) <= 1000 * 60 * 60 * 24 * 45;
          });
          if (matched && matched.id !== currentEvent?.id) {
            onSelectEvent(matched);
          }
        }
      }, 500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentDate, playbackSpeed, events, currentEvent, onDateChange, onSelectEvent]);

  // Handle Dragging
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement> | PointerEvent) => {
    if (!scrubberRailRef.current) return;
    const rect = scrubberRailRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const rawPct = (clickX / rect.width) * 100;
    const clampedPct = Math.min(100, Math.max(0, rawPct));
    const newDate = dateFromPercentage(clampedPct);
    onDateChange(newDate);

    // If near any event (within 90 days), snap selection to it
    const nearby = events.find((ev) => {
      const evDate = new Date(ev.tahun, ev.bulan - 1, ev.hari);
      const diffDays = Math.abs((evDate.getTime() - newDate.getTime()) / (1000 * 60 * 60 * 24));
      return diffDays <= 90;
    });
    if (nearby) {
      onSelectEvent(nearby);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    handlePointerMove(e);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
  };

  // Step 1 Day backward / forward
  const handleStepDay = (days: number) => {
    const nextDate = new Date(currentDate.getTime());
    nextDate.setDate(nextDate.getDate() + days);
    if (nextDate >= START_DATE && nextDate <= END_DATE) {
      onDateChange(nextDate);
      const exact = events.find(
        (e) =>
          e.tahun === nextDate.getFullYear() &&
          e.bulan === nextDate.getMonth() + 1 &&
          e.hari === nextDate.getDate()
      );
      if (exact) onSelectEvent(exact);
    }
  };

  // Step to Next / Prev Landmark Event
  const sortedEvents = [...events].sort((a, b) => {
    const tA = new Date(a.tahun, a.bulan - 1, a.hari).getTime();
    const tB = new Date(b.tahun, b.bulan - 1, b.hari).getTime();
    return tA - tB;
  });

  const handlePrevEvent = () => {
    const currentMs = currentDate.getTime();
    const prev = [...sortedEvents].reverse().find((e) => {
      const evMs = new Date(e.tahun, e.bulan - 1, e.hari).getTime();
      return evMs < currentMs - 86400000;
    });
    if (prev) {
      onDateChange(new Date(prev.tahun, prev.bulan - 1, prev.hari));
      onSelectEvent(prev);
    }
  };

  const handleNextEvent = () => {
    const currentMs = currentDate.getTime();
    const next = sortedEvents.find((e) => {
      const evMs = new Date(e.tahun, e.bulan - 1, e.hari).getTime();
      return evMs > currentMs + 86400000;
    });
    if (next) {
      onDateChange(new Date(next.tahun, next.bulan - 1, next.hari));
      onSelectEvent(next);
    }
  };

  // Major milestone ruler years
  const rulerYears = [1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2026];

  // Apply Specific Date Filter (e.g. 12 Agustus 1981)
  const applyDateSelection = (targetDate: Date) => {
    // Clamp to timeline bounds
    let clamped = targetDate;
    if (clamped < START_DATE) clamped = START_DATE;
    if (clamped > END_DATE) clamped = END_DATE;

    onDateChange(clamped);
    if (onDateFilterChange) {
      onDateFilterChange(clamped);
    }

    // Check if an event matches this exact date
    const d = clamped.getDate();
    const m = clamped.getMonth() + 1;
    const y = clamped.getFullYear();
    const exactMatch = events.find((e) => e.hari === d && e.bulan === m && e.tahun === y);

    if (exactMatch) {
      onSelectEvent(exactMatch);
    }

    setIsDateFilterModalOpen(false);
    setDateSearchError(null);
  };

  // Handle direct text query submission (e.g. "12 Agustus 1981" or "12-08-1981")
  const handleSearchDateSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchDateQuery.trim()) return;

    const parsed = parseDateInput(searchDateQuery);
    if (parsed && parsed.date) {
      applyDateSelection(parsed.date);
    } else {
      setDateSearchError(
        `Format tanggal tidak dikenali. Coba format seperti "12 Agustus 1981", "12-08-1981", atau "1981".`
      );
    }
  };

  const handleResetFilter = () => {
    if (onDateFilterChange) {
      onDateFilterChange(null);
    }
  };

  // Find exact matching events for the active date
  const exactActiveEvents = events.filter(
    (e) =>
      e.hari === currentDate.getDate() &&
      e.bulan === currentDate.getMonth() + 1 &&
      e.tahun === currentDate.getFullYear()
  );

  // Find closest events around current date
  const closestEvents = findClosestEvents(currentDate, events, 2);

  // Target pin percentage on the ruler if date filter is active
  const targetFilterPercentage = activeDateFilter
    ? Math.min(
        100,
        Math.max(
          0,
          ((activeDateFilter.getTime() - START_DATE.getTime()) / (END_DATE.getTime() - START_DATE.getTime())) * 100
        )
      )
    : null;

  return (
    <div className="bg-[#FAF7F0] border-t-2 border-stone-300 py-3 px-4 sm:px-6 select-none shadow-md relative">
      <div className="max-w-7xl mx-auto space-y-3">
        {/* Top Control Bar: Current Date Badge, Date Filter Button, Media Transport Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Active Date Banner & Date Filter Trigger (Left) */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {/* Clickable Date Display Badge */}
            <button
              onClick={() => setIsDateFilterModalOpen(true)}
              className="group flex items-center gap-2 px-3 py-1.5 bg-white border border-stone-300 hover:border-amber-700 rounded-lg shadow-xs transition-all cursor-pointer text-left"
              title="Klik untuk memilih tanggal tertentu (misal: 12 Agustus 1981)"
            >
              <Calendar className="w-4 h-4 text-amber-900 group-hover:scale-110 transition-transform" />
              <span className="font-serif font-bold text-base sm:text-lg text-stone-900 tabular-nums">
                {formatDateIndo(currentDate)}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-700" />
            </button>

            {/* Dedicated "Cari / Filter Tanggal" Button */}
            <button
              onClick={() => setIsDateFilterModalOpen(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                activeDateFilter
                  ? 'bg-amber-900 text-white border-amber-950 shadow-xs'
                  : 'bg-stone-100 hover:bg-stone-200 border-stone-300 text-stone-800'
              }`}
              title="Filter atau cari peristiwa pada tanggal spesifik"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{activeDateFilter ? 'Filter Tanggal Aktif' : 'Cari Tanggal'}</span>
            </button>

            {/* If Filter is Active, Show Clear Button */}
            {activeDateFilter && (
              <button
                onClick={handleResetFilter}
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-stone-600 bg-white hover:bg-stone-100 border border-stone-300 rounded-lg transition-colors cursor-pointer"
                title="Hapus filter tanggal"
              >
                <X className="w-3.5 h-3.5 text-stone-400" />
                <span>Reset</span>
              </button>
            )}

            {/* Quick Milestone Shortcuts */}
            <div className="hidden lg:flex items-center gap-1.5 text-xs">
              <button
                onClick={() => applyDateSelection(new Date(1945, 7, 17))}
                className="px-2 py-1 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded text-stone-700 transition-colors cursor-pointer"
              >
                17 Ags 1945
              </button>
              <button
                onClick={() => applyDateSelection(new Date(1945, 7, 18))}
                className="px-2 py-1 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded text-stone-700 transition-colors cursor-pointer"
              >
                18 Ags 1945 (UUD 45)
              </button>
              <button
                onClick={() => applyDateSelection(new Date(1981, 11, 11))}
                className="px-2 py-1 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded text-stone-700 transition-colors cursor-pointer"
              >
                11 Des 1981 (KUHAP)
              </button>
              <button
                onClick={() => applyDateSelection(new Date(1981, 7, 12))}
                className="px-2 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded text-amber-900 font-medium transition-colors cursor-pointer"
                title="Contoh pencarian tanggal 12 Agustus 1981"
              >
                12 Ags 1981
              </button>
            </div>
          </div>

          {/* Transport Controls (Center / Right - Play, Next/Prev Day, Next/Prev Event) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Prev Event */}
            <button
              onClick={handlePrevEvent}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
              title="Lompat ke peristiwa sebelumnya"
            >
              <SkipBack className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Peristiwa Lalu</span>
            </button>

            {/* Step -1 Day */}
            <button
              onClick={() => handleStepDay(-1)}
              className="px-2 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-medium transition-colors cursor-pointer"
              title="Mundur 1 Hari"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            {/* Play / Autoplay Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-semibold text-xs shadow-xs transition-colors cursor-pointer ${
                isPlaying ? 'bg-amber-900 text-white' : 'bg-stone-900 text-white hover:bg-stone-800'
              }`}
              title={isPlaying ? 'Jeda pemutaran' : 'Putar linimasa secara otomatis'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
            </button>

            {/* Step +1 Day */}
            <button
              onClick={() => handleStepDay(1)}
              className="px-2 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-medium transition-colors cursor-pointer"
              title="Maju 1 Hari"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            {/* Next Event */}
            <button
              onClick={handleNextEvent}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
              title="Lompat ke peristiwa berikutnya"
            >
              <span className="hidden md:inline">Peristiwa Lanjut</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            {/* Speed Toggle */}
            <button
              onClick={() => {
                const nextSpeed = playbackSpeed === 1 ? 2 : playbackSpeed === 2 ? 4 : 1;
                setPlaybackSpeed(nextSpeed);
              }}
              className="px-2 py-1 rounded border border-stone-300 bg-white text-[11px] font-mono font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
              title="Kecepatan putar kronik"
            >
              {playbackSpeed}x
            </button>
          </div>
        </div>

        {/* DATE SEARCH RESULT / STATUS STRIP (Appears when activeDateFilter or specific date is queried) */}
        {activeDateFilter && (
          <div className="rounded-lg border px-3.5 py-2.5 transition-all text-xs bg-amber-50/90 border-amber-300">
            {exactActiveEvents.length > 0 ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-stone-900">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <div>
                    <span className="font-semibold text-stone-900">
                      Ditemukan {exactActiveEvents.length} peristiwa pada tanggal{' '}
                      <span className="underline font-bold text-amber-950 font-mono">
                        {formatDateIndo(activeDateFilter)}
                      </span>
                      :
                    </span>{' '}
                    <span className="font-serif font-bold text-stone-900 text-sm">
                      {exactActiveEvents[0].judul}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {onOpenDetailModal && (
                    <button
                      onClick={() => onOpenDetailModal(exactActiveEvents[0])}
                      className="px-3 py-1 bg-stone-900 text-white rounded font-medium hover:bg-stone-800 transition-colors cursor-pointer"
                    >
                      Buka Berkas Penuh
                    </button>
                  )}
                  <button
                    onClick={handleResetFilter}
                    className="px-2 py-1 text-stone-600 hover:text-stone-900 font-medium cursor-pointer"
                  >
                    Reset Filter
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-stone-800">
                <div>
                  <div className="flex items-center gap-2 font-medium text-stone-900">
                    <Calendar className="w-4 h-4 text-amber-900 shrink-0" />
                    <span>
                      Hasil Filter Tanggal:{' '}
                      <strong className="font-mono text-amber-950 font-bold">
                        {formatDateIndo(activeDateFilter)}
                      </strong>{' '}
                      — Belum ada regulasi atau peristiwa nasional pada tanggal ini.
                    </span>
                  </div>

                  {closestEvents.length > 0 && (
                    <div className="mt-1 text-stone-600 flex items-center gap-2 flex-wrap">
                      <span>Peristiwa terdekat pada era/tahun ini:</span>
                      <button
                        onClick={() => {
                          const ev = closestEvents[0].event;
                          onDateChange(new Date(ev.tahun, ev.bulan - 1, ev.hari));
                          onSelectEvent(ev);
                        }}
                        className="font-semibold text-amber-950 underline hover:text-amber-800 cursor-pointer"
                      >
                        {closestEvents[0].event.judul} ({closestEvents[0].event.tanggalLengkap})
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {onAddNewEventForDate && (
                    <button
                      onClick={() =>
                        onAddNewEventForDate({
                          hari: activeDateFilter.getDate(),
                          bulan: activeDateFilter.getMonth() + 1,
                          tahun: activeDateFilter.getFullYear(),
                        })
                      }
                      className="px-3 py-1.5 bg-amber-900 hover:bg-amber-800 text-white rounded font-semibold text-xs shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>+ Tambah Regulasi / Event Tanggal Ini</span>
                    </button>
                  )}

                  <button
                    onClick={handleResetFilter}
                    className="px-2.5 py-1.5 text-stone-600 hover:bg-stone-200/60 rounded transition-colors cursor-pointer font-medium"
                  >
                    ✕ Tutup Filter
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* THE HORIZONTAL RULER / SCRUBBER RAIL (Like TimeMap.org) */}
        <div className="relative pt-6 pb-4">
          {/* Main Continuous Track Rail */}
          <div
            ref={scrubberRailRef}
            onPointerDown={handlePointerDown}
            className="relative h-12 w-full cursor-pointer flex items-center"
          >
            {/* The Horizontal Line Axis */}
            <div className="absolute inset-x-0 h-1 bg-stone-300 rounded-full" />

            {/* Passed Progress Fill */}
            <div
              className="absolute left-0 h-1 bg-[#991B1B] rounded-full pointer-events-none"
              style={{ width: `${currentPercentage}%` }}
            />

            {/* Milestone Tick Marks (Every 5 years) */}
            {rulerYears.map((year) => {
              const yearDate = new Date(year, 0, 1);
              const yearPct = Math.min(
                100,
                Math.max(
                  0,
                  ((yearDate.getTime() - START_DATE.getTime()) / (END_DATE.getTime() - START_DATE.getTime())) * 100
                )
              );

              return (
                <div
                  key={year}
                  className="absolute -translate-x-1/2 flex flex-col items-center pointer-events-none"
                  style={{ left: `${yearPct}%` }}
                >
                  {/* Major Tick Mark */}
                  <div className="w-[1.5px] h-3 bg-stone-500 mb-1" />

                  {/* Year Label */}
                  <span className="font-mono text-[10px] sm:text-xs text-stone-600 font-semibold tabular-nums">
                    {year}
                  </span>
                </div>
              );
            })}

            {/* TARGET DATE BEACON PIN (If date filter is active) */}
            {targetFilterPercentage !== null && (
              <div
                className="absolute -translate-x-1/2 -top-6 z-25 pointer-events-none flex flex-col items-center"
                style={{ left: `${targetFilterPercentage}%` }}
              >
                <div className="px-2 py-0.5 bg-amber-900 text-white font-mono text-[10px] font-bold rounded shadow-md whitespace-nowrap animate-pulse flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5 fill-current" />
                  <span>Target: {formatDateIndo(activeDateFilter!)}</span>
                </div>
                <div className="w-0.5 h-4 bg-amber-900" />
              </div>
            )}

            {/* Event Pins on the Horizontal Timeline */}
            {events.map((ev) => {
              const evDate = new Date(ev.tahun, ev.bulan - 1, ev.hari);
              const evPct = Math.min(
                100,
                Math.max(
                  0,
                  ((evDate.getTime() - START_DATE.getTime()) / (END_DATE.getTime() - START_DATE.getTime())) * 100
                )
              );
              const isSelected = currentEvent?.id === ev.id;

              return (
                <div
                  key={ev.id}
                  className="absolute -translate-x-1/2 -top-1 z-10 group"
                  style={{ left: `${evPct}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDateChange(evDate);
                    onSelectEvent(ev);
                  }}
                >
                  {/* Pip Pin */}
                  <div
                    className={`w-2.5 h-2.5 rounded-full border border-white transition-transform ${
                      isSelected
                        ? 'scale-150 bg-[#991B1B] ring-2 ring-red-400'
                        : ev.isRegulasiKebijakan
                        ? 'bg-amber-600 hover:scale-125'
                        : 'bg-stone-600 hover:scale-125'
                    }`}
                  />

                  {/* Tooltip on Hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-30 pointer-events-none">
                    <div className="bg-stone-900 text-white text-[10px] rounded px-2 py-1 whitespace-nowrap shadow-lg">
                      <span className="font-mono font-bold text-amber-300">{ev.tanggalLengkap}</span>
                      <div className="font-serif max-w-[200px] truncate">{ev.judul}</div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* ACTIVE RED PLAYHEAD SCRUBBER */}
            <div
              className="absolute -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center"
              style={{ left: `${currentPercentage}%` }}
            >
              {/* Floating Date Badge */}
              <div className="px-2 py-0.5 bg-[#991B1B] text-white font-mono text-[11px] font-bold rounded-md shadow-md mb-1 whitespace-nowrap tabular-nums">
                {currentDate.getFullYear()}
              </div>

              {/* Red Concentric Ring Marker with Arrows (◀ ◉ ▶) */}
              <div className="flex items-center gap-0.5 text-[#991B1B]">
                <span className="text-[10px] font-bold">◀</span>
                <div className="w-5 h-5 rounded-full border-2 border-[#991B1B] bg-white flex items-center justify-center shadow-md">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#991B1B]" />
                </div>
                <span className="text-[10px] font-bold">▶</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL / POPOVER: FILTER EVENT BERDASARKAN TANGGAL */}
      {isDateFilterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-[#FAF7F0] border-2 border-stone-400 rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="bg-stone-900 text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif font-bold text-lg">Filter Event Berdasarkan Tanggal</h3>
              </div>
              <button
                onClick={() => setIsDateFilterModalOpen(false)}
                className="text-stone-400 hover:text-white p-1 rounded transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-5">
              <p className="text-xs text-stone-600 leading-relaxed">
                Tentukan tanggal yang ingin Anda cari dalam rentang sejarah Republik Indonesia (<strong>17 Agustus 1945</strong> sampai{' '}
                <strong>31 Desember 2026</strong>). Linimasa akan otomatis melompat ke tanggal tersebut dan menampilkan peristiwa terkait.
              </p>

              {/* Method 1: Natural Text Search (e.g. "12 Agustus 1981") */}
              <form onSubmit={handleSearchDateSubmit} className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-800 block">
                  Cari dengan Ketik Teks Bebas:
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchDateQuery}
                      onChange={(e) => {
                        setSearchDateQuery(e.target.value);
                        setDateSearchError(null);
                      }}
                      placeholder="Contoh: 12 Agustus 1981, 12-08-1981, atau 1981"
                      className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-800 focus:border-amber-800"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-900 hover:bg-amber-800 text-white rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors"
                  >
                    Cari
                  </button>
                </div>
                {dateSearchError && (
                  <p className="text-xs text-red-700 flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {dateSearchError}
                  </p>
                )}
              </form>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-stone-300" />
                <span className="flex-shrink mx-3 text-[11px] font-mono text-stone-400 uppercase tracking-wider">
                  atau pilih tanggal persis
                </span>
                <div className="flex-grow border-t border-stone-300" />
              </div>

              {/* Method 2: HTML5 Date Picker & Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {/* Day selector */}
                <div>
                  <label className="text-[11px] font-semibold text-stone-700 block mb-1">
                    Hari (Tanggal)
                  </label>
                  <select
                    value={filterDay}
                    onChange={(e) => setFilterDay(parseInt(e.target.value, 10))}
                    className="w-full px-2.5 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-800"
                  >
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Month selector */}
                <div>
                  <label className="text-[11px] font-semibold text-stone-700 block mb-1">
                    Bulan
                  </label>
                  <select
                    value={filterMonth}
                    onChange={(e) => setFilterMonth(parseInt(e.target.value, 10))}
                    className="w-full px-2.5 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-800"
                  >
                    {MONTH_NAMES_ID.map((name, idx) => (
                      <option key={name} value={idx + 1}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Year selector / input */}
                <div>
                  <label className="text-[11px] font-semibold text-stone-700 block mb-1">
                    Tahun (1945–2026)
                  </label>
                  <input
                    type="number"
                    min="1945"
                    max="2026"
                    value={filterYear}
                    onChange={(e) => setFilterYear(parseInt(e.target.value, 10) || 1945)}
                    className="w-full px-2.5 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-800 font-mono"
                  />
                </div>
              </div>

              {/* Quick Presets Buttons */}
              <div className="pt-2">
                <span className="text-[11px] font-medium text-stone-500 block mb-1.5">
                  Pintasan Cepat Peristiwa Populer:
                </span>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setFilterDay(17);
                      setFilterMonth(8);
                      setFilterYear(1945);
                    }}
                    className="px-2 py-1 bg-white border border-stone-300 rounded hover:bg-stone-100 text-stone-700 cursor-pointer"
                  >
                    17 Ags 1945 (Proklamasi)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterDay(18);
                      setFilterMonth(8);
                      setFilterYear(1945);
                    }}
                    className="px-2 py-1 bg-white border border-stone-300 rounded hover:bg-stone-100 text-stone-700 cursor-pointer"
                  >
                    18 Ags 1945 (UUD 45)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterDay(12);
                      setFilterMonth(8);
                      setFilterYear(1981);
                    }}
                    className="px-2 py-1 bg-amber-100 border border-amber-300 rounded hover:bg-amber-200 text-amber-950 font-semibold cursor-pointer"
                  >
                    ★ 12 Ags 1981 (Uji Coba)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterDay(11);
                      setFilterMonth(12);
                      setFilterYear(1981);
                    }}
                    className="px-2 py-1 bg-white border border-stone-300 rounded hover:bg-stone-100 text-stone-700 cursor-pointer"
                  >
                    11 Des 1981 (KUHAP)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterDay(21);
                      setFilterMonth(5);
                      setFilterYear(1998);
                    }}
                    className="px-2 py-1 bg-white border border-stone-300 rounded hover:bg-stone-100 text-stone-700 cursor-pointer"
                  >
                    21 Mei 1998 (Reformasi)
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-stone-100 px-5 py-3 border-t border-stone-300 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIsDateFilterModalOpen(false)}
                className="px-3.5 py-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 cursor-pointer"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={() => {
                  const targetDate = new Date(filterYear, filterMonth - 1, filterDay);
                  applyDateSelection(targetDate);
                }}
                className="px-4 py-2 bg-amber-900 hover:bg-amber-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Terapkan & Lompat ke Tanggal Ini</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
