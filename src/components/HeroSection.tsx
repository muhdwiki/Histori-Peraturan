import React from 'react';
import { Calendar, Scale, Landmark, Compass, ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  totalEvents: number;
  totalRegulations: number;
  onExploreClick: () => void;
  onSelectLawRegistry: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  totalEvents,
  totalRegulations,
  onExploreClick,
  onSelectLawRegistry,
}) => {
  return (
    <section className="relative pt-8 pb-12 border-b border-stone-200 bg-[#FAF7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Curatorial Header Deck */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-500">
            <span>Arsip Digital Sejarah & Hukum Nasional</span>
            <span aria-hidden="true">·</span>
            <span>Republik Indonesia</span>
            <span aria-hidden="true">·</span>
            <span>1945 — Sekarang</span>
          </div>
        </div>

        {/* 2-Column Split: Editorial Heading & Archival Hero Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Column 1: Editorial Headline & Manifesto */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-900 tracking-tight leading-[1.15] text-balance">
                Kronik Sejarah & Keberlakuan Regulasi Indonesia
              </h1>
              <p className="mt-4 text-base sm:text-lg text-stone-700 leading-relaxed font-sans max-w-2xl">
                Jelajahi linimasa peristiwa bersejarah Republik Indonesia sejak Proklamasi 17 Agustus 1945, serta telusuri riwayat penanggalan disahkannya dan mulai berlakunya undang-undang serta kebijakan pemerintah yang membentuk wajah hukum bangsa.
              </p>

              {/* Curatorial Focus Callout */}
              <div className="mt-6 p-4 bg-white/80 border border-stone-200 rounded-lg">
                <div className="text-xs font-mono uppercase tracking-wider text-amber-900 font-semibold mb-1">
                  Fokus Pokok Penelusuran
                </div>
                <p className="text-sm text-stone-600 leading-normal">
                  Ketahui secara pasti tanggal pengundangan, tanggal mulai berlaku, masa peralihan, serta status keberlakuan formal (masih berlaku, diamandemen, atau dicabut) dari regulasi pokok seperti UUD 1945, UUPA 1960, KUHAP 1981, UU Pers 1999, UU Cipta Kerja, hingga KUHP Nasional 2023.
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={onExploreClick}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-stone-900 rounded-lg hover:bg-stone-800 transition-colors shadow-xs flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4" />
                <span>Telusuri Linimasa Peristiwa</span>
                <ChevronDown className="w-4 h-4 ml-1 opacity-70" />
              </button>
              
              <button
                onClick={onSelectLawRegistry}
                className="px-5 py-2.5 text-sm font-semibold text-amber-950 bg-amber-100/80 border border-amber-300 rounded-lg hover:bg-amber-200/80 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Scale className="w-4 h-4 text-amber-900" />
                <span>Buku Putih Regulasi & UU</span>
              </button>
            </div>
          </div>

          {/* Column 2: Archival Exhibition Photograph */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative group overflow-hidden rounded-xl border border-stone-300 bg-stone-900 shadow-sm flex-1 min-h-[260px] sm:min-h-[320px]">
              <img
                src="/src/assets/images/hero_indonesia_history_1792164634735.jpg"
                alt="Dokumentasi Bersejarah Proklamasi Kemerdekaan Indonesia 17 Agustus 1945"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center filter contrast-[1.05] sepia-[0.15] opacity-95 group-hover:scale-[1.01] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                <span className="text-[11px] font-mono tracking-widest uppercase text-stone-300 block">
                  Foto Arsip Nasional Republik Indonesia · 1945
                </span>
                <p className="text-sm font-serif italic text-stone-100 mt-0.5">
                  Pembacaan Naskah Proklamasi Kemerdekaan RI di Pegangsaan Timur 56, Jakarta.
                </p>
              </div>
            </div>

            {/* Curatorial Provenance Caption */}
            <div className="mt-2 flex items-center justify-between text-xs text-stone-500 font-sans">
              <span>Arsip: ANRI / Dokumen Sejarah Nasional RI</span>
              <span className="font-mono text-[11px]">Koleksi Digital Terverifikasi</span>
            </div>
          </div>

        </div>

        {/* Operational Utility Ribbon - 4 Metric Pillars */}
        <div className="mt-10 pt-6 border-t border-stone-200/80 grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div>
              <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-stone-900">
                17 Ags 1945
              </div>
              <div className="text-xs text-stone-600">
                Titik Awal Kronik Kemerdekaan
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Landmark className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div>
              <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-stone-900">
                6 Era
              </div>
              <div className="text-xs text-stone-600">
                Dinamika Ketatanegaraan RI
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Scale className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div>
              <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-stone-900">
                {totalRegulations} Regulasi
              </div>
              <div className="text-xs text-stone-600">
                Undang-Undang & Kebijakan Pokok
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div>
              <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-stone-900">
                {totalEvents} Peristiwa
              </div>
              <div className="text-xs text-stone-600">
                Dokumentasi Riwayat Terverifikasi
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
