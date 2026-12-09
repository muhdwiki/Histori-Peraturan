import React, { useState } from 'react';
import { X, Scale, ArrowRight, Check, ArrowLeftRight } from 'lucide-react';
import { HistoricalEvent } from '../types/timeline';
import { LEGAL_STATUS_LABELS } from '../data/indonesianTimelineData';

interface ComparisonModalProps {
  events: HistoricalEvent[];
  initialEventA?: HistoricalEvent | null;
  initialEventB?: HistoricalEvent | null;
  onClose: () => void;
  onSelectDetail: (event: HistoricalEvent) => void;
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({
  events,
  initialEventA,
  initialEventB,
  onClose,
  onSelectDetail,
}) => {
  // Filter mostly regulation events or all events
  const defaultA = initialEventA || events.find((e) => e.id === 'pengesahan-uud-1945') || events[0];
  const defaultB = initialEventB || events.find((e) => e.id === 'empat-tahap-amandemen-uud-1945') || events[1];

  const [selectedIdA, setSelectedIdA] = useState<string>(defaultA.id);
  const [selectedIdB, setSelectedIdB] = useState<string>(defaultB.id);

  const eventA = events.find((e) => e.id === selectedIdA) || defaultA;
  const eventB = events.find((e) => e.id === selectedIdB) || defaultB;

  const regA = eventA.regulasi;
  const regB = eventB.regulasi;

  const statusA = regA ? LEGAL_STATUS_LABELS[regA.status] : null;
  const statusB = regB ? LEGAL_STATUS_LABELS[regB.status] : null;

  // Preset comparison pairs for instant discovery
  const presetPairs = [
    {
      label: 'UUD 1945 Asli (1945) vs UUD 1945 Pasca Amandemen (2002)',
      idA: 'pengesahan-uud-1945',
      idB: 'empat-tahap-amandemen-uud-1945',
    },
    {
      label: 'KUHAP 1981 vs KUHP Baru Nasional (UU No. 1/2023)',
      idA: 'kuhap-no-8-1981',
      idB: 'kuhp-nasional-uu-1-2023',
    },
    {
      label: 'UUPA 1960 (Agraria) vs UU Cipta Kerja (Omnibus Law)',
      idA: 'uupa-no-5-tahun-1960',
      idB: 'uu-cipta-kerja-omnibus-law',
    },
    {
      label: 'Dekrit 5 Juli 1959 vs UUDS 1950',
      idA: 'uuds-1950-nkri',
      idB: 'dekrit-presiden-5-juli-1959',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/70 backdrop-blur-xs">
      <div 
        className="relative w-full max-w-5xl bg-[#FCFAF6] border border-stone-300 rounded-2xl shadow-xl overflow-hidden my-6 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-stone-200 bg-white flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
            <ArrowLeftRight className="w-4 h-4 text-amber-800" />
            <span>Matriks Komparasi Regulasi & Peristiwa Sejarah Indonesia</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          
          {/* Quick Preset Selector */}
          <div>
            <div className="text-xs font-mono text-stone-500 uppercase tracking-wider mb-2">
              Pilihan Komparasi Cepat:
            </div>
            <div className="flex flex-wrap gap-2">
              {presetPairs.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedIdA(preset.idA);
                    setSelectedIdB(preset.idB);
                  }}
                  className={`text-xs px-3 py-1.5 rounded-md border transition-colors cursor-pointer ${
                    selectedIdA === preset.idA && selectedIdB === preset.idB
                      ? 'bg-amber-900 text-white border-amber-900'
                      : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Selectors for Column A and Column B */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-stone-200">
            <div>
              <label className="block text-xs font-mono uppercase text-stone-500 mb-1">
                Pilih Regulasi / Peristiwa A
              </label>
              <select
                value={selectedIdA}
                onChange={(e) => setSelectedIdA(e.target.value)}
                className="w-full text-sm py-2 px-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-800/20 text-stone-900 font-sans"
              >
                {events.map((e) => (
                  <option key={e.id} value={e.id}>
                    [{e.tahun}] {e.judul}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-stone-500 mb-1">
                Pilih Regulasi / Peristiwa B
              </label>
              <select
                value={selectedIdB}
                onChange={(e) => setSelectedIdB(e.target.value)}
                className="w-full text-sm py-2 px-3 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-800/20 text-stone-900 font-sans"
              >
                {events.map((e) => (
                  <option key={e.id} value={e.id}>
                    [{e.tahun}] {e.judul}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Side by Side Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Column A */}
            <div className="space-y-4 bg-white p-5 rounded-xl border border-stone-200 shadow-xs">
              <div>
                <span className="text-xs font-mono text-stone-500 block mb-1">
                  {eventA.tanggalLengkap}
                </span>
                <h3 className="text-xl font-serif font-bold text-stone-900 leading-tight">
                  {eventA.judul}
                </h3>
                {eventA.subjudul && (
                  <p className="text-xs text-stone-600 mt-1 italic font-serif">
                    {eventA.subjudul}
                  </p>
                )}
              </div>

              {/* Status and Enactment Dates */}
              {regA ? (
                <div className="p-3.5 bg-stone-50 rounded-lg border border-stone-200/80 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-stone-900">{regA.nomorRegulasi}</span>
                    {statusA && (
                      <span className="font-semibold text-stone-800">
                        {statusA.label}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-stone-200">
                    <div>
                      <span className="text-stone-400 block font-mono text-[10px] uppercase">Disahkan</span>
                      <span className="font-medium font-mono tabular-nums">{regA.tanggalPengesahan}</span>
                    </div>
                    <div>
                      <span className="text-amber-900 block font-mono text-[10px] uppercase font-bold">Mulai Berlaku</span>
                      <span className="font-bold text-amber-950 font-mono tabular-nums">{regA.tanggalMulaiBerlaku}</span>
                    </div>
                  </div>
                  <p className="text-stone-500 text-[11px] italic">
                    {regA.statusDeskripsi}
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-stone-50 rounded-lg text-xs text-stone-500 italic">
                  Peristiwa sejarah / bukan kodifikasi regulasi undang-undang formal.
                </div>
              )}

              <div>
                <span className="text-xs font-mono uppercase text-stone-400 block mb-1">
                  Intisari & Ringkasan
                </span>
                <p className="text-xs text-stone-700 leading-relaxed font-sans">
                  {eventA.ringkasan}
                </p>
              </div>

              <div>
                <span className="text-xs font-mono uppercase text-stone-400 block mb-1">
                  Dampak Historis & Konstitusional
                </span>
                <p className="text-xs text-stone-700 leading-relaxed font-sans">
                  {eventA.dampakSejarah}
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onSelectDetail(eventA);
                  }}
                  className="text-xs font-semibold text-amber-900 hover:underline flex items-center gap-1"
                >
                  <span>Lihat Berkas Arsip Lengkap</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Column B */}
            <div className="space-y-4 bg-white p-5 rounded-xl border border-stone-200 shadow-xs">
              <div>
                <span className="text-xs font-mono text-stone-500 block mb-1">
                  {eventB.tanggalLengkap}
                </span>
                <h3 className="text-xl font-serif font-bold text-stone-900 leading-tight">
                  {eventB.judul}
                </h3>
                {eventB.subjudul && (
                  <p className="text-xs text-stone-600 mt-1 italic font-serif">
                    {eventB.subjudul}
                  </p>
                )}
              </div>

              {/* Status and Enactment Dates */}
              {regB ? (
                <div className="p-3.5 bg-stone-50 rounded-lg border border-stone-200/80 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-stone-900">{regB.nomorRegulasi}</span>
                    {statusB && (
                      <span className="font-semibold text-stone-800">
                        {statusB.label}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-stone-200">
                    <div>
                      <span className="text-stone-400 block font-mono text-[10px] uppercase">Disahkan</span>
                      <span className="font-medium font-mono tabular-nums">{regB.tanggalPengesahan}</span>
                    </div>
                    <div>
                      <span className="text-amber-900 block font-mono text-[10px] uppercase font-bold">Mulai Berlaku</span>
                      <span className="font-bold text-amber-950 font-mono tabular-nums">{regB.tanggalMulaiBerlaku}</span>
                    </div>
                  </div>
                  <p className="text-stone-500 text-[11px] italic">
                    {regB.statusDeskripsi}
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-stone-50 rounded-lg text-xs text-stone-500 italic">
                  Peristiwa sejarah / bukan kodifikasi regulasi undang-undang formal.
                </div>
              )}

              <div>
                <span className="text-xs font-mono uppercase text-stone-400 block mb-1">
                  Intisari & Ringkasan
                </span>
                <p className="text-xs text-stone-700 leading-relaxed font-sans">
                  {eventB.ringkasan}
                </p>
              </div>

              <div>
                <span className="text-xs font-mono uppercase text-stone-400 block mb-1">
                  Dampak Historis & Konstitusional
                </span>
                <p className="text-xs text-stone-700 leading-relaxed font-sans">
                  {eventB.dampakSejarah}
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onSelectDetail(eventB);
                  }}
                  className="text-xs font-semibold text-amber-900 hover:underline flex items-center gap-1"
                >
                  <span>Lihat Berkas Arsip Lengkap</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-stone-200 bg-stone-50 flex items-center justify-end text-xs">
          <button
            onClick={onClose}
            className="px-4 py-2 font-semibold text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors"
          >
            Tutup Komparasi
          </button>
        </div>

      </div>
    </div>
  );
};
