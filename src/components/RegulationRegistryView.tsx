import React, { useState, useMemo } from 'react';
import { HistoricalEvent, LegalStatus } from '../types/timeline';
import { LEGAL_STATUS_LABELS } from '../data/indonesianTimelineData';
import { Scale, Search, ArrowRight, ExternalLink, Filter, CalendarCheck, ShieldAlert, FileText, CheckCircle2 } from 'lucide-react';

interface RegulationRegistryViewProps {
  events: HistoricalEvent[];
  onSelectEvent: (event: HistoricalEvent) => void;
  onCompareWith: (event: HistoricalEvent) => void;
}

export const RegulationRegistryView: React.FC<RegulationRegistryViewProps> = ({
  events,
  onSelectEvent,
  onCompareWith,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<LegalStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  // Filter only regulation events
  const regulations = useMemo(() => {
    return events.filter((e) => e.isRegulasiKebijakan && e.regulasi);
  }, [events]);

  const filteredRegulations = useMemo(() => {
    return regulations.filter((e) => {
      const reg = e.regulasi!;
      // Status filter
      if (statusFilter !== 'all' && reg.status !== statusFilter) {
        return false;
      }
      // Type filter
      if (typeFilter !== 'all' && reg.jenis !== typeFilter) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesTitle = e.judul.toLowerCase().includes(q);
        const matchesNumber = reg.nomorRegulasi.toLowerCase().includes(q);
        const matchesSummary = e.ringkasan.toLowerCase().includes(q);
        const matchesKeyArticles = reg.pasalKunci?.some((p) => p.toLowerCase().includes(q));
        const matchesMenimbang = reg.konsideransMenimbang?.toLowerCase().includes(q);
        const matchesDate = reg.tanggalMulaiBerlaku.toLowerCase().includes(q) || reg.tanggalPengesahan.toLowerCase().includes(q);

        return matchesTitle || matchesNumber || matchesSummary || matchesKeyArticles || matchesMenimbang || matchesDate;
      }
      return true;
    });
  }, [regulations, statusFilter, typeFilter, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Title & Introduction */}
      <div className="border-b border-stone-200 pb-6 mb-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold mb-1">
          <Scale className="w-4 h-4 text-amber-800" />
          <span>Buku Putih Regulasi & Kebijakan Pemerintah Republik Indonesia</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
          Penelusuran Masa Berlaku Undang-Undang & Kebijakan (1945–Sekarang)
        </h2>
        <p className="mt-2 text-sm text-stone-600 max-w-3xl leading-relaxed font-sans">
          Daftar kodifikasi undang-undang dasar, undang-undang pokok, peraturan pemerintah, dan keputusan strategis. Telusuri tanggal disahkan, tanggal resmi mulai berlakunya hukum, hingga status keberlakuannya saat ini.
        </p>

        {/* Quick Filter Bar */}
        <div className="mt-6 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nomor UU, kata kunci pasal, atau topik hukum..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-800/20 focus:border-amber-800 text-stone-900 placeholder:text-stone-400 font-sans"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
            <span className="text-stone-400 uppercase tracking-wider font-mono mr-1">Status:</span>
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                statusFilter === 'all' ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              Semua ({regulations.length})
            </button>
            <button
              onClick={() => setStatusFilter('masih_berlaku')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                statusFilter === 'masih_berlaku' ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              Masih Berlaku
            </button>
            <button
              onClick={() => setStatusFilter('masa_transisi')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                statusFilter === 'masa_transisi' ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              Masa Transisi (KUHP 2026)
            </button>
            <button
              onClick={() => setStatusFilter('diamandemen_diganti')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                statusFilter === 'diamandemen_diganti' ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              Diamandemen / Diganti
            </button>
            <button
              onClick={() => setStatusFilter('dicabut_tidak_berlaku')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                statusFilter === 'dicabut_tidak_berlaku' ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              Dicabut / Berakhir
            </button>
          </div>
        </div>
      </div>

      {/* Regulation List - Matrix Cards */}
      <div className="space-y-4">
        {filteredRegulations.map((event) => {
          const reg = event.regulasi!;
          const status = LEGAL_STATUS_LABELS[reg.status];

          return (
            <div
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className="bg-white border border-stone-200 hover:border-stone-400 rounded-xl p-5 transition-all duration-200 cursor-pointer shadow-xs hover:shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                
                {/* Column 1: Law Identity */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-mono text-stone-500 mb-1">
                    <span className="font-semibold text-amber-900">{reg.jenis}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-stone-900 font-bold">{reg.nomorRegulasi}</span>
                    {(event.dokumenPdfUrl || reg.dokumenPdfUrl) && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold text-[10px] flex items-center gap-1 font-mono">
                        <FileText className="w-3 h-3 text-amber-800" />
                        <span>PDF</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-serif font-bold text-stone-900 leading-snug hover:text-amber-950 transition-colors">
                    {event.judul}
                  </h3>
                  {event.subjudul && (
                    <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                      {event.subjudul}
                    </p>
                  )}
                </div>

                {/* Column 2: Critical Dates (Kapan Disahkan & Kapan Mulai Berlaku) */}
                <div className="lg:col-span-4 bg-stone-50 p-3 rounded-lg border border-stone-200/70 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-stone-400 font-mono text-[11px] uppercase block">
                        Disahkan
                      </span>
                      <span className="font-mono tabular-nums font-medium text-stone-800">
                        {reg.tanggalPengesahan}
                      </span>
                    </div>
                    <div>
                      <span className="text-amber-900 font-mono text-[11px] uppercase block font-semibold">
                        Mulai Berlaku
                      </span>
                      <span className="font-mono tabular-nums font-bold text-amber-950">
                        {reg.tanggalMulaiBerlaku}
                      </span>
                    </div>
                  </div>

                  {/* Status explanation */}
                  <div className="mt-2.5 pt-2 border-t border-stone-200/80 flex items-start gap-1.5">
                    <span className="font-semibold text-stone-700 whitespace-nowrap">
                      Status:
                    </span>
                    <span className="text-stone-600 leading-tight">
                      {status.label} — {reg.statusDeskripsi}
                    </span>
                  </div>
                </div>

                {/* Column 3: Actions */}
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between gap-3 text-xs">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectEvent(event);
                    }}
                    className="px-3.5 py-1.5 font-semibold text-white bg-stone-900 rounded-md hover:bg-stone-800 transition-colors flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Berkas Lengkap</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCompareWith(event);
                    }}
                    className="text-stone-500 hover:text-stone-900 font-medium transition-colors"
                  >
                    Bandingkan Regulasi
                  </button>
                </div>

              </div>
            </div>
          );
        })}

        {filteredRegulations.length === 0 && (
          <div className="py-16 text-center text-stone-500">
            <Scale className="w-10 h-10 mx-auto text-stone-300 mb-2" />
            <p className="text-sm">Tidak ada regulasi yang sesuai dengan pencarian Anda.</p>
          </div>
        )}
      </div>

    </div>
  );
};
