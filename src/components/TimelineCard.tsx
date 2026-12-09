import React from 'react';
import { Bookmark, ArrowRight, Scale, CheckCircle2, AlertCircle, Clock, FileText, Camera } from 'lucide-react';
import { HistoricalEvent } from '../types/timeline';
import { CATEGORY_LABELS, LEGAL_STATUS_LABELS } from '../data/indonesianTimelineData';
import { getImageDisplayUrl } from '../utils/imageUtils';

interface TimelineCardProps {
  event: HistoricalEvent;
  onSelectEvent: (event: HistoricalEvent) => void;
  isSaved: boolean;
  onToggleSave: (eventId: string) => void;
  onCompareWith?: (event: HistoricalEvent) => void;
}

export const TimelineCard: React.FC<TimelineCardProps> = ({
  event,
  onSelectEvent,
  isSaved,
  onToggleSave,
  onCompareWith,
}) => {
  const categoryInfo = CATEGORY_LABELS[event.kategori] || { label: event.kategori, deskripsi: '', iconEmoji: '📌', color: '#78716C' };
  const reg = event.regulasi;
  const statusInfo = reg ? LEGAL_STATUS_LABELS[reg.status] : null;

  return (
    <article className="group bg-white border border-stone-200 hover:border-stone-400 rounded-xl p-5 sm:p-6 transition-all duration-200 shadow-xs hover:shadow-sm relative">
      
      {/* Top Unboxed Metadata Bar: Zero-Pill Discipline */}
      <div className="flex flex-wrap items-center justify-between gap-y-1 gap-x-2 text-xs text-stone-500 font-sans mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono font-semibold text-stone-900 tabular-nums">
            {event.tanggalLengkap}
          </span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span>{categoryInfo.label}</span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span className="text-stone-600">{event.lokasi}</span>
          {(event.dokumenPdfUrl || reg?.dokumenPdfUrl) && (
            <>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                <FileText className="w-3 h-3 text-amber-800" />
                <span>PDF Dokumen</span>
              </span>
            </>
          )}
          {event.gambarUrl && (
            <>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-stone-700 bg-stone-100 border border-stone-200 px-1.5 py-0.5 rounded">
                <Camera className="w-3 h-3 text-stone-600" />
                <span>Foto Arsip</span>
              </span>
            </>
          )}
        </div>

        {/* Bookmark Action */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(event.id);
          }}
          className={`p-1.5 rounded-md hover:bg-stone-100 transition-colors cursor-pointer ${
            isSaved ? 'text-amber-800' : 'text-stone-400 hover:text-stone-700'
          }`}
          title={isSaved ? 'Hapus dari koleksi tersimpan' : 'Simpan ke koleksi tersimpan'}
          aria-label={isSaved ? 'Hapus dari tersimpan' : 'Simpan peristiwa'}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-800' : ''}`} />
        </button>
      </div>

      {/* Main Title & Subtitle */}
      <div className="cursor-pointer" onClick={() => onSelectEvent(event)}>
        {/* Historical Photograph Banner if available */}
        {event.gambarUrl && (
          <div className="mb-3.5 relative rounded-lg overflow-hidden border border-stone-200 bg-stone-900 h-40 sm:h-48 w-full group-hover:border-stone-400 transition-colors">
            <img
              src={getImageDisplayUrl(event.gambarUrl)}
              alt={event.judul}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover filter contrast-[1.03] group-hover:scale-[1.015] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-2.5 left-3 text-[11px] font-mono text-stone-200 flex items-center gap-1.5">
              <Camera className="w-3 h-3 text-amber-300" />
              <span>Dokumentasi Berkas Arsip</span>
            </span>
          </div>
        )}

        <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 group-hover:text-amber-950 transition-colors leading-tight">
          {event.judul}
        </h3>
        {event.subjudul && (
          <p className="text-sm font-medium text-amber-950/80 mt-1">
            {event.subjudul}
          </p>
        )}

        {/* Narrative Summary */}
        <p className="mt-3 text-sm text-stone-600 leading-relaxed font-sans line-clamp-3">
          {event.ringkasan}
        </p>
      </div>

      {/* Special Law / Policy Registry Panel (For knowing effective dates and status) */}
      {reg && (
        <div className="mt-4 p-3.5 bg-stone-50 border border-stone-200 rounded-lg">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-stone-900">
              <Scale className="w-3.5 h-3.5 text-amber-800" />
              <span>{reg.nomorRegulasi}</span>
            </div>
            {statusInfo && (
              <span className="text-xs font-medium text-stone-700">
                Status: {statusInfo.label}
              </span>
            )}
          </div>

          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-stone-600 pt-2 border-t border-stone-200/80">
            <div>
              <span className="text-stone-400 block font-mono text-[11px] uppercase">
                Tanggal Pengesahan
              </span>
              <span className="font-medium text-stone-800 font-mono tabular-nums">
                {reg.tanggalPengesahan}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block font-mono text-[11px] uppercase">
                Tanggal Mulai Berlaku
              </span>
              <span className="font-medium text-amber-950 font-mono tabular-nums font-semibold">
                {reg.tanggalMulaiBerlaku}
              </span>
            </div>
          </div>

          {reg.statusDeskripsi && (
            <p className="mt-2 text-xs text-stone-500 italic border-t border-stone-200/50 pt-1.5">
              {reg.statusDeskripsi}
            </p>
          )}
        </div>
      )}

      {/* Key Figures Unboxed Metadata */}
      {event.tokohKunci && event.tokohKunci.length > 0 && (
        <div className="mt-4 flex items-center gap-2 text-xs text-stone-500 font-sans flex-wrap">
          <span className="text-stone-400 font-medium">Tokoh:</span>
          {event.tokohKunci.map((tokoh, i) => (
            <React.Fragment key={tokoh}>
              <span className="text-stone-700">{tokoh}</span>
              {i < event.tokohKunci.length - 1 && (
                <span aria-hidden="true" className="text-stone-300">·</span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Bottom Footer Actions */}
      <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-3 text-xs">
        <button
          onClick={() => onSelectEvent(event)}
          className="flex items-center gap-1.5 font-semibold text-stone-900 hover:text-amber-900 transition-colors cursor-pointer group-hover:translate-x-0.5 duration-150"
        >
          <span>Buka Berkas Arsip & Riwayat Hukum</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {onCompareWith && (
          <button
            onClick={() => onCompareWith(event)}
            className="text-stone-500 hover:text-stone-800 font-medium transition-colors cursor-pointer hidden sm:block"
          >
            Bandingkan
          </button>
        )}
      </div>

    </article>
  );
};
