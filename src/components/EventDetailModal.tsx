import React, { useEffect, useState } from 'react';
import {
  X,
  Bookmark,
  Share2,
  Scale,
  Calendar,
  MapPin,
  User,
  BookOpen,
  Quote,
  Check,
  ArrowRight,
  FileText,
  ExternalLink,
  Eye,
  EyeOff,
} from 'lucide-react';
import { HistoricalEvent } from '../types/timeline';
import { CATEGORY_LABELS, LEGAL_STATUS_LABELS } from '../data/indonesianTimelineData';
import { getPdfPreviewUrl, isGoogleDriveUrl } from '../utils/pdfUtils';
import { getImageDisplayUrl } from '../utils/imageUtils';

interface EventDetailModalProps {
  event: HistoricalEvent | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (eventId: string) => void;
  onCompareWith?: (event: HistoricalEvent) => void;
  onOpenEditModal?: (event: HistoricalEvent) => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  onClose,
  isSaved,
  onToggleSave,
  onCompareWith,
  onOpenEditModal,
}) => {
  const [copied, setCopied] = useState(false);
  const [showPdfViewer, setShowPdfViewer] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!event) return null;

  const category =
    CATEGORY_LABELS[event.kategori] || {
      label: event.kategori,
      deskripsi: '',
      iconEmoji: '📌',
      color: '#78716C',
    };
  const reg = event.regulasi;
  const status = reg ? LEGAL_STATUS_LABELS[reg.status] : null;

  // Retrieve PDF link from event or regulation
  const pdfUrl = event.dokumenPdfUrl || reg?.dokumenPdfUrl;
  const isGoogleDrive = isGoogleDriveUrl(pdfUrl);
  const previewPdfUrl = pdfUrl ? getPdfPreviewUrl(pdfUrl) : '';

  const handleCopyCitation = () => {
    let text = `${event.judul} (${event.tanggalLengkap})\n`;
    if (reg) {
      text += `Nomor Regulasi: ${reg.nomorRegulasi}\n`;
      text += `Tanggal Pengesahan: ${reg.tanggalPengesahan}\n`;
      text += `Tanggal Mulai Berlaku: ${reg.tanggalMulaiBerlaku}\n`;
      text += `Status: ${status?.label} - ${reg.statusDeskripsi}\n`;
    }
    if (pdfUrl) {
      text += `Dokumen PDF: ${pdfUrl}\n`;
    }
    text += `Ringkasan: ${event.ringkasan}\n`;
    text += `Sumber: ${event.sumberReferensi}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/70 backdrop-blur-xs">
      <div
        className="relative w-full max-w-3xl bg-[#FCFAF6] border border-stone-300 rounded-2xl shadow-xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="px-6 py-4 border-b border-stone-200 bg-white flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-500">
            <span>Berkas Arsip Nasional</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-stone-800">{event.tanggalLengkap}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(event.id)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
              title={isSaved ? 'Tersimpan di koleksi' : 'Simpan ke koleksi'}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-900' : ''}`} />
            </button>
            <button
              onClick={handleCopyCitation}
              className="p-2 rounded-lg border border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer"
              title="Salin kutipan berkas"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Tutup berkas"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-stone-800 font-sans">
          {/* Visual Presentation (if available) */}
          {event.gambarUrl && (
            <div className="relative overflow-hidden rounded-xl border border-stone-300 max-h-72 sm:max-h-96 bg-stone-900 group">
              <img
                src={getImageDisplayUrl(event.gambarUrl)}
                alt={event.judul}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter contrast-[1.05]"
              />
              <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-stone-950/85 via-stone-950/40 to-transparent text-white text-xs font-serif italic flex items-center justify-between">
                <span>Dokumentasi Historis: {event.judul}</span>
                <span className="font-mono text-[10px] text-stone-300 not-italic uppercase tracking-wider">Berkas Visual</span>
              </div>
            </div>
          )}

          {/* Title Deck */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-amber-900 font-medium mb-1">
              <span>{category.label}</span>
              <span aria-hidden="true">·</span>
              <span>{event.lokasi}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-tight">
              {event.judul}
            </h2>
            {event.subjudul && (
              <p className="mt-1 text-base text-stone-600 font-medium font-serif italic">
                {event.subjudul}
              </p>
            )}
          </div>

          {/* CRITICAL SECTION: Special Legal & Policy Enactment Dossier */}
          {reg && (
            <div className="p-5 bg-white border border-stone-300 rounded-xl shadow-xs">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-950 font-bold mb-3 pb-2 border-b border-stone-200">
                <Scale className="w-4 h-4 text-amber-900" />
                <span>Kronik Keberlakuan Hukum & Regulasi</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-200/70">
                  <span className="text-stone-500 font-mono text-[11px] uppercase block">
                    Nomor & Jenis Regulasi
                  </span>
                  <span className="font-bold text-stone-900 block mt-0.5">
                    {reg.nomorRegulasi}
                  </span>
                  <span className="text-stone-500 text-[11px] block mt-0.5">
                    {reg.jenis}
                  </span>
                </div>

                <div className="p-3 bg-stone-50 rounded-lg border border-stone-200/70">
                  <span className="text-stone-500 font-mono text-[11px] uppercase block">
                    Tanggal Pengesahan
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-stone-900 block mt-0.5">
                    {reg.tanggalPengesahan}
                  </span>
                  {reg.tanggalDiundangkan && (
                    <span className="text-stone-500 text-[11px] block mt-0.5">
                      Diundangkan: {reg.tanggalDiundangkan}
                    </span>
                  )}
                </div>

                <div className="p-3 bg-amber-50/80 rounded-lg border border-amber-200">
                  <span className="text-amber-900 font-mono text-[11px] uppercase block font-semibold">
                    Tanggal Mulai Berlaku
                  </span>
                  <span className="font-mono tabular-nums font-bold text-amber-950 block mt-0.5 text-sm">
                    {reg.tanggalMulaiBerlaku}
                  </span>
                  {status && (
                    <span className="text-amber-800 text-[11px] block mt-0.5 font-medium">
                      Status: {status.label}
                    </span>
                  )}
                </div>
              </div>

              {/* Status Explanation */}
              <div className="mt-3 text-xs text-stone-700 bg-stone-50/80 p-3 rounded-lg border border-stone-200/50">
                <span className="font-semibold text-stone-900">Penjelasan Masa Berlaku: </span>
                {reg.statusDeskripsi}
              </div>

              {/* Menimbang / Konsiderans */}
              {reg.konsideransMenimbang && (
                <div className="mt-3 text-xs text-stone-700">
                  <span className="font-mono font-semibold text-stone-800 block mb-1">
                    Konsiderans Menimbang:
                  </span>
                  <p className="italic text-stone-600 bg-stone-50 p-2.5 rounded border border-stone-200/60 leading-relaxed">
                    &quot;{reg.konsideransMenimbang}&quot;
                  </p>
                </div>
              )}

              {/* Crucial Articles */}
              {reg.pasalKunci && reg.pasalKunci.length > 0 && (
                <div className="mt-4 pt-3 border-t border-stone-200 text-xs">
                  <span className="font-mono font-semibold text-stone-800 block mb-2">
                    Ketentuan Pokok & Pasal Krusial:
                  </span>
                  <ul className="space-y-1.5 list-disc list-inside text-stone-700">
                    {reg.pasalKunci.map((pasal, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {pasal}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* DEDICATED SECTION: LAMPIRAN NASKAH PDF (GOOGLE DRIVE EMBED) */}
          {pdfUrl ? (
            <div className="p-5 bg-white border-2 border-amber-300 rounded-xl shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center text-amber-900 shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
                        Naskah Dokumen Resmi (PDF)
                      </h4>
                      {isGoogleDrive && (
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[10px] font-mono font-semibold">
                          Google Drive
                        </span>
                      )}
                    </div>
                    <p className="text-stone-500 text-[11px]">
                      Naskah asli undang-undang / dokumen sejarah yang terlampir
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowPdfViewer(!showPdfViewer)}
                    className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {showPdfViewer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showPdfViewer ? 'Sembunyikan Pratinjau' : 'Buka Pratinjau'}</span>
                  </button>

                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 bg-amber-900 hover:bg-amber-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
                    title="Buka dokumen di tab baru / Google Drive"
                  >
                    <span>Buka di Google Drive</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* In-App Embedded PDF Viewer */}
              {showPdfViewer && (
                <div className="space-y-2">
                  <div className="relative w-full h-[520px] rounded-lg border border-stone-300 overflow-hidden bg-stone-100 shadow-inner">
                    <iframe
                      src={previewPdfUrl}
                      title={`Naskah Dokumen PDF ${event.judul}`}
                      className="w-full h-full border-0"
                      allow="autoplay"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-stone-500 font-mono">
                    <span>
                      {isGoogleDrive
                        ? 'Menampilkan pratinjau dokumen dari Google Drive.'
                        : 'Menampilkan berkas PDF dokumen resmi.'}
                    </span>
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-900 hover:underline flex items-center gap-1"
                    >
                      <span>Jika dokumen tidak termuat, klik untuk buka langsung</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 bg-stone-50 border border-dashed border-stone-300 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-stone-400 shrink-0" />
                <span>
                  Belum ada dokumen PDF Google Drive yang ditautkan untuk peristiwa ini.
                </span>
              </div>
              {onOpenEditModal && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenEditModal(event);
                  }}
                  className="text-amber-900 font-semibold hover:underline shrink-0 cursor-pointer"
                >
                  + Tautkan PDF Google Drive Sekarang
                </button>
              )}
            </div>
          )}

          {/* Historical Narrative */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-lg text-stone-900">
              Uraian Sejarah & Konteks Peristiwa
            </h4>
            <p className="text-stone-700 leading-relaxed font-sans text-sm sm:text-base">
              {event.uraianLengkap}
            </p>
          </div>

          {/* Historical Quote (if available) */}
          {event.kutipanPenting && (
            <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl relative">
              <Quote className="w-6 h-6 text-amber-300 absolute top-3 left-3 opacity-60" />
              <div className="pl-6">
                <blockquote className="font-serif italic text-base text-stone-800 leading-relaxed">
                  &quot;{event.kutipanPenting.teks}&quot;
                </blockquote>
                <div className="mt-2 text-xs font-mono text-amber-900 font-semibold">
                  — {event.kutipanPenting.oleh}
                </div>
              </div>
            </div>
          )}

          {/* Impact and Key Figures */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-200 text-xs">
            <div>
              <div className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-stone-500 font-semibold mb-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Dampak Historis</span>
              </div>
              <p className="text-stone-700 leading-relaxed">
                {event.dampakSejarah}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-stone-500 font-semibold mb-1">
                <User className="w-3.5 h-3.5" />
                <span>Tokoh Kunci</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {event.tokohKunci.map((tokoh) => (
                  <span
                    key={tokoh}
                    className="px-2 py-0.5 bg-stone-100 text-stone-800 rounded font-medium"
                  >
                    {tokoh}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Provenance & Citation Source */}
          <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 font-mono">
            <div>
              <span>Sumber Rujukan: </span>
              <span className="text-stone-700">{event.sumberReferensi}</span>
            </div>
            {onCompareWith && (
              <button
                onClick={() => {
                  onClose();
                  onCompareWith(event);
                }}
                className="text-amber-900 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Bandingkan dengan Peristiwa Lain</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-stone-200 bg-stone-50 flex items-center justify-between gap-3 text-xs">
          <div>
            {onOpenEditModal && (
              <button
                onClick={() => {
                  onClose();
                  onOpenEditModal(event);
                }}
                className="text-stone-600 hover:text-amber-900 font-medium hover:underline cursor-pointer"
              >
                ✏️ Edit / Tambah Tautan PDF Dokumen
              </button>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 font-semibold text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer"
          >
            Tutup Berkas
          </button>
        </div>
      </div>
    </div>
  );
};
