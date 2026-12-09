import React, { useState } from 'react';
import { Search, X, CheckSquare, Square, ArrowDownUp, Filter, Calendar } from 'lucide-react';
import { EventCategory, HistoricalEra, LegalStatus } from '../types/timeline';
import { ERAS_DATA, CATEGORY_LABELS } from '../data/indonesianTimelineData';
import { MONTH_NAMES_ID, formatDateIndo } from '../utils/dateUtils';

export interface DateFilterState {
  day?: number;
  month?: number;
  year?: number;
}

interface FilterControlsProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: EventCategory | 'all';
  onCategoryChange: (cat: EventCategory | 'all') => void;
  selectedEra: HistoricalEra | 'all';
  onEraChange: (era: HistoricalEra | 'all') => void;
  selectedLegalStatus: LegalStatus | 'all';
  onLegalStatusChange: (status: LegalStatus | 'all') => void;
  onlyRegulations: boolean;
  onToggleOnlyRegulations: () => void;
  sortAscending: boolean;
  onToggleSort: () => void;
  totalFiltered: number;
  selectedDateFilter?: DateFilterState | null;
  onDateFilterChange?: (date: DateFilterState | null) => void;
}

export const FilterControls: React.FC<FilterControlsProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedEra,
  onEraChange,
  selectedLegalStatus,
  onLegalStatusChange,
  onlyRegulations,
  onToggleOnlyRegulations,
  sortAscending,
  onToggleSort,
  totalFiltered,
  selectedDateFilter,
  onDateFilterChange,
}) => {
  const [isDatePanelOpen, setIsDatePanelOpen] = useState(false);
  const [inputDay, setInputDay] = useState<number>(12);
  const [inputMonth, setInputMonth] = useState<number>(8);
  const [inputYear, setInputYear] = useState<number>(1981);

  const categories: Array<{ id: EventCategory | 'all'; label: string }> = [
    { id: 'all', label: 'Semua Kategori' },
    { id: 'hukum_ham', label: '⚖️ Hukum & HAM' },
    { id: 'politik_pemerintahan', label: '🏛️ Politik' },
    { id: 'ekonomi_bisnis', label: '📈 Ekonomi' },
    { id: 'games_esports', label: '🎮 Games' },
    { id: 'entertainment_budaya', label: '🎬 Entertainment' },
    { id: 'tokoh_sosial', label: '🕊️ Sosial & Tokoh' },
  ];

  const legalStatuses: Array<{ id: LegalStatus | 'all'; label: string }> = [
    { id: 'all', label: 'Semua Status Regulasi' },
    { id: 'masih_berlaku', label: 'Masih Berlaku' },
    { id: 'masa_transisi', label: 'Masa Transisi (Berlaku 2026)' },
    { id: 'diamandemen_diganti', label: 'Diamandemen / Diganti' },
    { id: 'dicabut_tidak_berlaku', label: 'Dicabut / Berakhir' },
  ];

  const handleApplyDateFilter = () => {
    if (onDateFilterChange) {
      onDateFilterChange({
        day: inputDay,
        month: inputMonth,
        year: inputYear,
      });
    }
    setIsDatePanelOpen(false);
  };

  const handleClearDateFilter = () => {
    if (onDateFilterChange) {
      onDateFilterChange(null);
    }
  };

  return (
    <section className="bg-white border-b border-stone-200 sticky top-16 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
        {/* Top Control Line: Search Bar + Quick Switches */}
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari peristiwa, nomor UU, tanggal (misal: 12 Agustus 1981), atau tokoh..."
              className="w-full pl-10 pr-9 py-2 text-sm bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-800/20 focus:border-amber-800 text-stone-900 placeholder:text-stone-400 font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                aria-label="Bersihkan pencarian"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Filters: Filter Tanggal, Hanya Regulasi, Urutan Waktu */}
          <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
            {/* Filter Tanggal Button */}
            <div className="relative">
              <button
                onClick={() => setIsDatePanelOpen(!isDatePanelOpen)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedDateFilter
                    ? 'bg-amber-900 text-white border-amber-900 shadow-xs'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                }`}
                title="Filter berdasarkan tanggal tertentu (misal: 12 Agustus 1981)"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  {selectedDateFilter
                    ? `Tanggal: ${selectedDateFilter.day || ''} ${
                        selectedDateFilter.month ? MONTH_NAMES_ID[selectedDateFilter.month - 1] : ''
                      } ${selectedDateFilter.year || ''}`
                    : 'Filter Tanggal'}
                </span>
              </button>

              {/* Date Filter Dropdown Box */}
              {isDatePanelOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 p-4 bg-white border border-stone-300 rounded-xl shadow-xl z-50 animate-in fade-in zoom-in-95">
                  <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                    <span className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-amber-900" />
                      Filter Tanggal Tertentu
                    </span>
                    <button
                      onClick={() => setIsDatePanelOpen(false)}
                      className="text-stone-400 hover:text-stone-600 p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-stone-600 mt-2">
                    Cari peristiwa atau regulasi yang disahkan / berlaku pada tanggal spesifik:
                  </p>

                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <div>
                      <label className="text-[10px] font-semibold text-stone-600 block mb-1">
                        Hari
                      </label>
                      <select
                        value={inputDay}
                        onChange={(e) => setInputDay(parseInt(e.target.value, 10))}
                        className="w-full text-xs p-1.5 border border-stone-300 rounded bg-stone-50"
                      >
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-semibold text-stone-600 block mb-1">
                        Bulan
                      </label>
                      <select
                        value={inputMonth}
                        onChange={(e) => setInputMonth(parseInt(e.target.value, 10))}
                        className="w-full text-xs p-1.5 border border-stone-300 rounded bg-stone-50"
                      >
                        {MONTH_NAMES_ID.map((name, i) => (
                          <option key={name} value={i + 1}>
                            {name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-semibold text-stone-600 block mb-1">
                        Tahun
                      </label>
                      <input
                        type="number"
                        min="1945"
                        max="2026"
                        value={inputYear}
                        onChange={(e) => setInputYear(parseInt(e.target.value, 10) || 1981)}
                        className="w-full text-xs p-1.5 border border-stone-300 rounded bg-stone-50 font-mono"
                      />
                    </div>
                  </div>

                  {/* Quick example: 12 Agustus 1981 */}
                  <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setInputDay(12);
                        setInputMonth(8);
                        setInputYear(1981);
                      }}
                      className="text-amber-900 hover:underline font-semibold"
                    >
                      Pilih 12 Agustus 1981
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInputDay(17);
                        setInputMonth(8);
                        setInputYear(1945);
                      }}
                      className="text-stone-600 hover:underline"
                    >
                      17 Ags 1945
                    </button>
                  </div>

                  <div className="mt-3 pt-2 border-t border-stone-200 flex justify-end gap-2">
                    {selectedDateFilter && (
                      <button
                        onClick={handleClearDateFilter}
                        className="px-3 py-1.5 text-xs text-stone-600 hover:bg-stone-100 rounded cursor-pointer"
                      >
                        Hapus Filter
                      </button>
                    )}
                    <button
                      onClick={handleApplyDateFilter}
                      className="px-3.5 py-1.5 text-xs font-semibold bg-amber-900 hover:bg-amber-800 text-white rounded cursor-pointer"
                    >
                      Terapkan Filter
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Clear date button if active */}
            {selectedDateFilter && (
              <button
                onClick={handleClearDateFilter}
                className="p-1.5 text-stone-400 hover:text-stone-700 rounded-md border border-stone-300 hover:bg-stone-100 cursor-pointer"
                title="Hapus filter tanggal"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={onToggleOnlyRegulations}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                onlyRegulations
                  ? 'bg-amber-900 text-white border-amber-900'
                  : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
              }`}
            >
              {onlyRegulations ? (
                <CheckSquare className="w-4 h-4 text-amber-200" />
              ) : (
                <Square className="w-4 h-4 text-stone-400" />
              )}
              <span>Hanya UU & Kebijakan</span>
            </button>

            <button
              onClick={onToggleSort}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors whitespace-nowrap cursor-pointer"
              title="Ubah urutan kronologis"
            >
              <ArrowDownUp className="w-3.5 h-3.5 text-stone-500" />
              <span>{sortAscending ? '1945 → 2026' : '2026 → 1945'}</span>
            </button>

            <div className="text-xs font-mono tabular-nums text-stone-500 hidden sm:block whitespace-nowrap">
              {totalFiltered} Hasil
            </div>
          </div>
        </div>

        {/* Active Date Filter Notice Banner */}
        {selectedDateFilter && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs flex items-center justify-between text-amber-950">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-amber-800" />
              <span>
                Menampilkan peristiwa tanggal{' '}
                <strong className="font-bold underline font-mono">
                  {selectedDateFilter.day || ''}{' '}
                  {selectedDateFilter.month ? MONTH_NAMES_ID[selectedDateFilter.month - 1] : ''}{' '}
                  {selectedDateFilter.year || ''}
                </strong>
              </span>
            </div>
            <button
              onClick={handleClearDateFilter}
              className="text-amber-900 font-semibold hover:underline cursor-pointer"
            >
              Hapus Filter Tanggal
            </button>
          </div>
        )}

        {/* Category Segmented Filter Tabs */}
        <div className="pt-2 border-t border-stone-100 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-xs font-medium text-stone-400 uppercase tracking-wider mr-1 shrink-0 flex items-center gap-1">
            <Filter className="w-3 h-3" />
            <span>Kategori:</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Era Segmented Navigator Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          <span className="text-xs font-medium text-stone-400 uppercase tracking-wider mr-1 shrink-0">
            Era:
          </span>
          <button
            onClick={() => onEraChange('all')}
            className={`px-2.5 py-1 text-xs rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedEra === 'all'
                ? 'bg-amber-900 text-white font-medium'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            Semua Era (1945–Sekarang)
          </button>
          {ERAS_DATA.map((era) => (
            <button
              key={era.id}
              onClick={() => onEraChange(era.id)}
              className={`px-2.5 py-1 text-xs rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedEra === era.id
                  ? 'bg-amber-900 text-white font-medium'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              {era.nama.replace('Era ', '')} ({era.rentangTahun})
            </button>
          ))}
        </div>

        {/* Status Keberlakuan Filter */}
        {(onlyRegulations ||
          selectedCategory === 'undang_undang_konstitusi' ||
          selectedCategory === 'kebijakan_pemerintah_ekonomi') && (
          <div className="pt-2 border-t border-stone-100 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
            <span className="text-xs font-medium text-stone-400 uppercase tracking-wider mr-1 shrink-0">
              Status Regulasi:
            </span>
            {legalStatuses.map((st) => (
              <button
                key={st.id}
                onClick={() => onLegalStatusChange(st.id)}
                className={`px-2.5 py-1 rounded text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedLegalStatus === st.id
                    ? 'bg-stone-700 text-white font-medium'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
