import React from 'react';
import { HistoricalEvent } from '../types/timeline';
import { ERAS_DATA } from '../data/indonesianTimelineData';
import { TimelineCard } from './TimelineCard';
import { Calendar, Search, Sparkles, Scale, Plus } from 'lucide-react';

interface TimelineViewProps {
  events: HistoricalEvent[];
  onSelectEvent: (event: HistoricalEvent) => void;
  savedEventIds: Set<string>;
  onToggleSave: (eventId: string) => void;
  onCompareWith: (event: HistoricalEvent) => void;
  onResetFilters: () => void;
  onSwitchToRegistry: () => void;
  activeDateText?: string | null;
  onAddNewEvent?: () => void;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  events,
  onSelectEvent,
  savedEventIds,
  onToggleSave,
  onCompareWith,
  onResetFilters,
  onSwitchToRegistry,
  activeDateText,
  onAddNewEvent,
}) => {
  if (events.length === 0) {
    return (
      <div className="py-20 text-center max-w-md mx-auto px-4">
        <div className="w-12 h-12 mx-auto rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-4">
          <Calendar className="w-6 h-6 text-amber-900" />
        </div>
        <h3 className="text-xl font-serif font-bold text-stone-900">
          {activeDateText
            ? `Tidak Ada Peristiwa pada ${activeDateText}`
            : 'Tidak Ada Peristiwa Ditemukan'}
        </h3>
        <p className="mt-2 text-sm text-stone-600 font-sans leading-relaxed">
          {activeDateText
            ? `Belum ada regulasi atau peristiwa bersejarah yang tercatat pada tanggal ${activeDateText}. Anda dapat menambahkannya ke database personal Anda.`
            : 'Tidak ada peristiwa atau undang-undang yang cocok dengan kriteria pencarian dan filter Anda saat ini.'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {activeDateText && onAddNewEvent && (
            <button
              onClick={onAddNewEvent}
              className="px-4 py-2 text-xs font-semibold text-white bg-amber-900 rounded-lg hover:bg-amber-800 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Tambah Peristiwa pada Tanggal Ini</span>
            </button>
          )}
          <button
            onClick={onResetFilters}
            className="px-4 py-2 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded-lg transition-colors cursor-pointer"
          >
            Reset Semua Filter
          </button>
        </div>
      </div>
    );
  }

  // Group events by era to provide historical context sections
  const eraGroups: { eraMeta: typeof ERAS_DATA[0]; events: HistoricalEvent[] }[] = [];

  ERAS_DATA.forEach((eraMeta) => {
    const eraEvents = events.filter((e) => e.era === eraMeta.id);
    if (eraEvents.length > 0) {
      eraGroups.push({ eraMeta, events: eraEvents });
    }
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Editorial Chapter Deck */}
      <div className="space-y-16">
        {eraGroups.map((group, groupIdx) => (
          <section key={group.eraMeta.id} className="relative">
            {/* Era Chapter Header */}
            <div className="mb-8 pb-4 border-b border-stone-300">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-amber-900 font-semibold">
                  Bab 0{groupIdx + 1} · {group.eraMeta.rentangTahun}
                </span>
                <span className="text-xs font-mono text-stone-400">
                  {group.events.length} Peristiwa & Regulasi
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mt-1">
                {group.eraMeta.nama}
              </h2>
              <p className="mt-2 text-sm text-stone-600 max-w-3xl leading-relaxed font-sans">
                {group.eraMeta.deskripsi}
              </p>
            </div>

            {/* Vertical Timeline Spine */}
            <div className="relative pl-6 sm:pl-8 border-l border-stone-300 space-y-8 ml-2 sm:ml-4">
              {group.events.map((event) => (
                <div key={event.id} className="relative">
                  {/* Timeline Node Point on Spine */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full border-2 border-stone-900 bg-amber-50" />

                  {/* Timeline Card */}
                  <TimelineCard
                    event={event}
                    onSelectEvent={onSelectEvent}
                    isSaved={savedEventIds.has(event.id)}
                    onToggleSave={onToggleSave}
                    onCompareWith={onCompareWith}
                  />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
