import React, { useState } from 'react';
import { X, Bookmark, Trash2, Copy, Check, ArrowRight, Scale } from 'lucide-react';
import { HistoricalEvent } from '../types/timeline';

interface SavedEventsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedEvents: HistoricalEvent[];
  onRemoveSaved: (id: string) => void;
  onClearAll: () => void;
  onSelectEvent: (event: HistoricalEvent) => void;
}

export const SavedEventsDrawer: React.FC<SavedEventsDrawerProps> = ({
  isOpen,
  onClose,
  savedEvents,
  onRemoveSaved,
  onClearAll,
  onSelectEvent,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleExportText = () => {
    if (savedEvents.length === 0) return;
    let content = `# KOLEKSI ARSIP SEJARAH & REGULASI INDONESIA\n`;
    content += `Disusun pada: ${new Date().toLocaleDateString('id-ID')}\n\n`;

    savedEvents.forEach((ev, idx) => {
      content += `## ${idx + 1}. ${ev.judul} (${ev.tanggalLengkap})\n`;
      if (ev.regulasi) {
        content += `- Regulasi: ${ev.regulasi.nomorRegulasi} (${ev.regulasi.jenis})\n`;
        content += `- Tanggal Pengesahan: ${ev.regulasi.tanggalPengesahan}\n`;
        content += `- Mulai Berlaku: ${ev.regulasi.tanggalMulaiBerlaku}\n`;
        content += `- Status: ${ev.regulasi.statusDeskripsi}\n`;
      }
      content += `- Ringkasan: ${ev.ringkasan}\n`;
      content += `- Sumber: ${ev.sumberReferensi}\n\n`;
    });

    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/60 backdrop-blur-xs">
      <div 
        className="w-full max-w-md bg-[#FCFAF6] h-full shadow-2xl border-l border-stone-300 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-stone-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-amber-800" />
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Koleksi Tersimpan ({savedEvents.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Bar */}
        {savedEvents.length > 0 && (
          <div className="px-5 py-2.5 bg-stone-100/70 border-b border-stone-200 flex items-center justify-between text-xs">
            <button
              onClick={handleExportText}
              className="text-stone-700 hover:text-stone-950 font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Tersalin ke Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Ringkasan Koleksi</span>
                </>
              )}
            </button>

            <button
              onClick={onClearAll}
              className="text-stone-500 hover:text-red-700 flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus Semua</span>
            </button>
          </div>
        )}

        {/* Events List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {savedEvents.length === 0 ? (
            <div className="py-20 text-center text-stone-400">
              <Bookmark className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm font-sans text-stone-600">
                Belum ada peristiwa atau undang-undang yang disimpan.
              </p>
              <p className="text-xs text-stone-400 mt-1 max-w-xs mx-auto">
                Klik ikon bookmark pada kartu peristiwa untuk menyimpannya ke koleksi Anda.
              </p>
            </div>
          ) : (
            savedEvents.map((ev) => (
              <div
                key={ev.id}
                onClick={() => onSelectEvent(ev)}
                className="bg-white p-4 rounded-xl border border-stone-200 hover:border-stone-400 transition-colors cursor-pointer group shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-[11px] font-mono text-stone-500">
                    {ev.tanggalLengkap}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveSaved(ev.id);
                    }}
                    className="text-stone-400 hover:text-red-600 p-1"
                    title="Hapus dari simpanan"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h4 className="text-sm font-serif font-bold text-stone-900 group-hover:text-amber-950 transition-colors mt-0.5">
                  {ev.judul}
                </h4>

                {ev.regulasi && (
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs font-mono text-amber-900">
                    <Scale className="w-3 h-3 text-amber-800" />
                    <span className="font-semibold">{ev.regulasi.nomorRegulasi}</span>
                  </div>
                )}

                <div className="mt-2 text-xs text-stone-500 flex items-center justify-between">
                  <span className="line-clamp-1">{ev.lokasi}</span>
                  <span className="font-semibold text-stone-800 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                    Buka <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-stone-200 bg-white">
          <button
            onClick={onClose}
            className="w-full py-2 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
          >
            Tutup Panel
          </button>
        </div>

      </div>
    </div>
  );
};
