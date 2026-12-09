import React from 'react';
import { HistoricalEvent } from '../types/timeline';
import { Scale, Calendar, MapPin, ZoomIn, ZoomOut, Compass, ExternalLink, Edit3, Plus, ShieldCheck, FileText } from 'lucide-react';
import { LEGAL_STATUS_LABELS } from '../data/indonesianTimelineData';

interface NusantaraMapCanvasProps {
  currentEvent: HistoricalEvent | null;
  currentDateText: string;
  currentYear: number;
  allEvents: HistoricalEvent[];
  onSelectEvent: (event: HistoricalEvent) => void;
  onOpenDetailModal: (event: HistoricalEvent) => void;
  onOpenEditModal: (event: HistoricalEvent) => void;
  onOpenAddModal: () => void;
  filterMode: string;
  onFilterModeChange: (mode: string) => void;
}

// Key historical figures across Indonesia with life years and map coordinates (similar to TimeMap screenshot)
const HISTORICAL_FIGURES = [
  { name: 'Sukarno', years: '1901 - 1970', x: 49, y: 76, role: 'Proklamator & Presiden RI I' },
  { name: 'Mohammad Hatta', years: '1902 - 1980', x: 19, y: 46, role: 'Proklamator & Wapres RI I' },
  { name: 'Sutan Sjahrir', years: '1909 - 1966', x: 22, y: 50, role: 'Perdana Menteri Pertama RI' },
  { name: 'Abdul Haris Nasution', years: '1918 - 2000', x: 67, y: 40, role: 'Jenderal Besar TNI' },
  { name: 'B.J. Habibie', years: '1936 - 2019', x: 69, y: 56, role: 'Presiden RI III & Teknokrat' },
  { name: 'Tan Malaka', years: '1897 - 1949', x: 13, y: 28, role: 'Pahlawan Nasional' },
  { name: 'Djuanda Kartawidjaja', years: '1911 - 1963', x: 30, y: 76, role: 'Arsitek Deklarasi Djuanda' },
  { name: 'Mochtar Kusumaatmadja', years: '1929 - 2021', x: 40, y: 30, role: 'Pakar Hukum Laut & Diplomat' },
  { name: 'Sam Ratulangi', years: '1890 - 1949', x: 86, y: 22, role: 'Gubernur Pertama Sulawesi' },
  { name: 'Frans Kaisiepo', years: '1921 - 1979', x: 92, y: 56, role: 'Pahlawan Kemerdekaan Papua' },
  { name: 'I Gusti Ngurah Rai', years: '1917 - 1946', x: 46, y: 83, role: 'Pahlawan Perang Puputan Margarana' },
];

export const NusantaraMapCanvas: React.FC<NusantaraMapCanvasProps> = ({
  currentEvent,
  currentDateText,
  currentYear,
  allEvents,
  onSelectEvent,
  onOpenDetailModal,
  onOpenEditModal,
  onOpenAddModal,
  filterMode,
  onFilterModeChange,
}) => {
  // Determine pin coordinate for current event
  const getEventCoordinate = (event: HistoricalEvent | null) => {
    if (!event) return { x: 30, y: 75 }; // Default to Jakarta
    if (event.koordinatPeta) return event.koordinatPeta;

    const loc = event.lokasi.toLowerCase();
    if (loc.includes('jakarta')) return { x: 28, y: 74 };
    if (loc.includes('bogor')) return { x: 28, y: 76 };
    if (loc.includes('bandung')) return { x: 31, y: 76 };
    if (loc.includes('yogyakarta')) return { x: 35, y: 80 };
    if (loc.includes('surabaya') || loc.includes('madiun')) return { x: 39, y: 79 };
    if (loc.includes('kuningan') || loc.includes('linggarjati')) return { x: 32, y: 76 };
    if (loc.includes('bukittinggi') || loc.includes('sumatera') || loc.includes('padang')) return { x: 18, y: 45 };
    if (loc.includes('aceh')) return { x: 10, y: 22 };
    if (loc.includes('nusantara') || loc.includes('kalimantan')) return { x: 53, y: 52 };
    if (loc.includes('morowali') || loc.includes('sulawesi')) return { x: 63, y: 56 };
    if (loc.includes('den haag') || loc.includes('amsterdam') || loc.includes('internasional')) return { x: 15, y: 15 };
    
    return { x: 32, y: 75 };
  };

  const currentCoord = getEventCoordinate(currentEvent);

  // Filter events active around this period
  const activePeriodEvents = allEvents.filter((e) => Math.abs(e.tahun - currentYear) <= 1);

  return (
    <div className="relative w-full h-[480px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-[#D8EBF1] border-b border-stone-300 select-none">
      
      {/* Background Water Subtle Gradients & Waves */}
      <div className="absolute inset-0 bg-radial from-sky-100/40 via-sky-200/50 to-[#C6E4ED] pointer-events-none" />

      {/* SVG Map of the Indonesian Archipelago */}
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="oceanGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E2F2F7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C8E5ED" stopOpacity="0.3" />
          </radialGradient>
          <filter id="shadowLand" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#0F3846" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Ambient Oceanic Grid Lat / Long lines */}
        <g stroke="#B2D9E5" strokeWidth="0.75" strokeDasharray="3 4" opacity="0.65">
          <line x1="0" y1="125" x2="1000" y2="125" />
          <line x1="0" y1="250" x2="1000" y2="250" /> {/* Khatulistiwa / Equator */}
          <line x1="0" y1="375" x2="1000" y2="375" />
          <line x1="200" y1="0" x2="200" y2="500" />
          <line x1="400" y1="0" x2="400" y2="500" />
          <line x1="600" y1="0" x2="600" y2="500" />
          <line x1="800" y1="0" x2="800" y2="500" />
        </g>
        <text x="20" y="245" fill="#5F97A7" fontSize="10" fontFamily="monospace" opacity="0.8">
          0° KHATULISTIWA (EQUATOR)
        </text>

        {/* Major Indonesian Island Landmasses */}
        <g fill="#EAE5D8" stroke="#B8B19E" strokeWidth="1.2" filter="url(#shadowLand)">
          
          {/* Sumatera */}
          <path d="M70,110 Q90,135 110,180 Q130,220 150,260 Q170,300 200,340 Q225,370 235,380 Q215,395 195,385 Q160,340 135,290 Q105,230 75,170 Q55,130 70,110 Z" />
          {/* Bangka Belitung */}
          <ellipse cx="230" cy="310" rx="14" ry="22" transform="rotate(25 230 310)" />
          <ellipse cx="260" cy="330" rx="10" ry="12" />

          {/* Jawa & Madura */}
          <path d="M225,395 Q265,390 320,388 Q380,392 430,398 Q470,405 500,410 Q490,422 450,422 Q390,418 340,416 Q290,414 240,416 Q220,414 225,395 Z" />
          <ellipse cx="445" cy="392" rx="28" ry="8" transform="rotate(-5 445 392)" />

          {/* Bali, Lombok, Sumbawa, Flores, Timor */}
          <ellipse cx="520" cy="416" rx="12" ry="8" />
          <ellipse cx="545" cy="418" rx="11" ry="8" />
          <ellipse cx="585" cy="420" rx="22" ry="10" />
          <ellipse cx="640" cy="420" rx="30" ry="10" />
          <ellipse cx="715" cy="430" rx="36" ry="12" transform="rotate(-15 715 430)" />

          {/* Kalimantan (Indonesian portion & Borneo) */}
          <path d="M330,200 Q360,170 420,165 Q465,180 500,210 Q530,250 515,295 Q495,340 450,355 Q395,360 360,340 Q330,310 325,270 Q320,230 330,200 Z" />

          {/* Sulawesi (Distinctive K-shape) */}
          <path d="M570,220 Q605,210 655,215 Q640,240 600,245 Q590,270 600,310 Q630,325 650,345 Q640,360 610,350 Q590,335 580,310 Q575,345 565,375 Q550,375 560,340 Q570,300 565,265 Q555,240 570,220 Z" />

          {/* Maluku & Halmahera */}
          <ellipse cx="735" cy="245" rx="16" ry="32" transform="rotate(15 735 245)" />
          <ellipse cx="730" cy="330" rx="24" ry="10" />
          <ellipse cx="740" cy="355" rx="18" ry="9" />

          {/* Papua (Western New Guinea) */}
          <path d="M780,265 Q830,255 870,270 Q910,290 960,300 Q970,360 970,410 Q910,415 860,400 Q830,370 820,335 Q805,310 775,290 Q765,275 780,265 Z" />
        </g>

        {/* Historical Figures labels stamped on map (ala TimeMap) */}
        {HISTORICAL_FIGURES.map((fig) => {
          const isActive = currentEvent?.tokohKunci.some((t) => t.toLowerCase().includes(fig.name.toLowerCase()));
          return (
            <g
              key={fig.name}
              transform={`translate(${fig.x * 10}, ${fig.y * 5})`}
              className="cursor-pointer transition-opacity"
              opacity={isActive ? 1 : 0.72}
            >
              <circle cx="0" cy="0" r={isActive ? 4 : 2} fill={isActive ? '#991B1B' : '#78716C'} />
              <text
                x="6"
                y="1"
                fill={isActive ? '#7F1D1D' : '#44403C'}
                fontSize={isActive ? '12' : '10'}
                fontFamily="serif"
                fontWeight={isActive ? 'bold' : 'normal'}
                className="drop-shadow-xs"
              >
                {fig.name}
              </text>
              <text
                x="6"
                y="12"
                fill={isActive ? '#991B1B' : '#78716C'}
                fontSize="8"
                fontFamily="monospace"
              >
                {fig.years}
              </text>
            </g>
          );
        })}

        {/* Ambient Event Pins for nearby period */}
        {activePeriodEvents.map((ev) => {
          const coord = getEventCoordinate(ev);
          const isSelected = currentEvent?.id === ev.id;
          if (isSelected) return null; // rendered separately with active animation

          return (
            <g
              key={ev.id}
              transform={`translate(${coord.x * 10}, ${coord.y * 5})`}
              onClick={() => onSelectEvent(ev)}
              className="cursor-pointer group"
            >
              <circle
                cx="0"
                cy="0"
                r="4.5"
                fill={ev.isRegulasiKebijakan ? '#D97706' : '#57534E'}
                stroke="#FAF7F0"
                strokeWidth="1.5"
                className="group-hover:scale-125 transition-transform"
              />
            </g>
          );
        })}

        {/* ACTIVE EVENT / LAW BEACON (Pulse & concentric rings) */}
        {currentEvent && (
          <g transform={`translate(${currentCoord.x * 10}, ${currentCoord.y * 5})`}>
            {/* Pulsing Ripple */}
            <circle cx="0" cy="0" r="16" fill="#DC2626" opacity="0.2">
              <animate attributeName="r" values="8;24;8" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.35;0.05;0.35" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="0" r="8" fill="#DC2626" opacity="0.4" />
            {/* Core Pin */}
            <circle cx="0" cy="0" r="5" fill="#991B1B" stroke="#FFFFFF" strokeWidth="2" />
            
            {/* Location Label Flag */}
            <rect x="8" y="-18" width="86" height="18" rx="3" fill="#1C1917" opacity="0.88" />
            <text x="14" y="-5" fill="#FAF7F0" fontSize="9" fontFamily="sans-serif" fontWeight="bold">
              📍 {currentEvent.lokasi.split(',')[0]}
            </text>
          </g>
        )}
      </svg>

      {/* Floating Center Card (Curatorial Atlas Box — Exactly like TimeMap.org header in screenshot) */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[92%] sm:w-[460px] md:w-[500px] z-20">
        <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-stone-300 overflow-hidden text-stone-900 transition-all">
          
          {/* Header Bar (Dark Crimson Theme ala TimeMap.org) */}
          <div className="bg-[#991B1B] text-white px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-sm tracking-wide">
                Kronik Nasional — Atlas Sejarah & Hukum
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs px-2 py-0.5 bg-black/30 rounded font-semibold text-amber-200 tabular-nums">
                {currentDateText}
              </span>
            </div>
          </div>

          {/* Category Quick Filter Strip */}
          <div className="px-3 py-1.5 bg-stone-100 border-b border-stone-200 flex items-center justify-between text-xs font-sans text-stone-600 gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar max-w-[320px] sm:max-w-none">
              <button
                onClick={() => onFilterModeChange('all')}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
                  filterMode === 'all' ? 'bg-stone-800 text-white font-medium' : 'hover:bg-stone-200 text-stone-600'
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => onFilterModeChange('regulations')}
                className={`px-2 py-0.5 rounded transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                  filterMode === 'regulations' ? 'bg-[#991B1B] text-white font-medium' : 'hover:bg-stone-200 text-stone-700 font-semibold'
                }`}
                title="Fokus pada Undang-Undang & Peraturan Pemerintah"
              >
                <Scale className="w-3 h-3 text-amber-300" />
                <span>Peraturan & UU</span>
              </button>
              <button
                onClick={() => onFilterModeChange('politik')}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
                  filterMode === 'politik' ? 'bg-blue-900 text-white font-medium' : 'hover:bg-stone-200 text-stone-600'
                }`}
              >
                🏛️ Politik
              </button>
              <button
                onClick={() => onFilterModeChange('ekonomi')}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
                  filterMode === 'ekonomi' ? 'bg-emerald-900 text-white font-medium' : 'hover:bg-stone-200 text-stone-600'
                }`}
              >
                📈 Ekonomi
              </button>
              <button
                onClick={() => onFilterModeChange('games')}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
                  filterMode === 'games' ? 'bg-orange-800 text-white font-medium' : 'hover:bg-stone-200 text-stone-600'
                }`}
              >
                🎮 Games
              </button>
              <button
                onClick={() => onFilterModeChange('entertainment')}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
                  filterMode === 'entertainment' ? 'bg-purple-900 text-white font-medium' : 'hover:bg-stone-200 text-stone-600'
                }`}
              >
                🎬 Entertainment
              </button>
              <button
                onClick={() => onFilterModeChange('tokoh')}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
                  filterMode === 'tokoh' ? 'bg-stone-700 text-white font-medium' : 'hover:bg-stone-200 text-stone-600'
                }`}
              >
                🕊️ Tokoh
              </button>
            </div>

            <button
              onClick={onOpenAddModal}
              className="text-amber-900 font-semibold hover:text-amber-700 flex items-center gap-1 cursor-pointer shrink-0 ml-1"
              title="Tambahkan database hukum atau peristiwa sendiri"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">+ Tambah Data</span>
              <span className="sm:hidden">+</span>
            </button>
          </div>

          {/* Active Event Information Body */}
          {currentEvent ? (
            <div className="p-4 text-xs font-sans">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-stone-500 font-mono text-[11px] mb-1">
                    <span className="font-semibold text-amber-900">{currentEvent.tanggalLengkap}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentEvent.lokasi}</span>
                  </div>

                  <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 leading-snug">
                    {currentEvent.judul}
                  </h3>

                  {currentEvent.subjudul && (
                    <p className="text-[11px] text-stone-600 font-medium italic mt-0.5 font-serif">
                      {currentEvent.subjudul}
                    </p>
                  )}
                </div>

                {/* Edit Button */}
                <button
                  onClick={() => onOpenEditModal(currentEvent)}
                  className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors"
                  title="Edit data ini di database personal Anda"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Special Regulation Badge if it's a law */}
              {currentEvent.regulasi && (
                <div className="mt-2.5 p-2.5 bg-amber-50/70 border border-amber-200/80 rounded-lg">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-bold text-amber-950">
                      📜 {currentEvent.regulasi.nomorRegulasi}
                    </span>
                    <span className="text-stone-700 font-medium">
                      {LEGAL_STATUS_LABELS[currentEvent.regulasi.status]?.label}
                    </span>
                  </div>
                  <div className="mt-1 text-stone-700 flex items-center justify-between text-[10px]">
                    <span>Mulai Berlaku: <strong className="text-amber-950 font-mono">{currentEvent.regulasi.tanggalMulaiBerlaku}</strong></span>
                    <span>Disahkan: <span className="font-mono">{currentEvent.regulasi.tanggalPengesahan}</span></span>
                  </div>
                </div>
              )}

              <p className="mt-2.5 text-stone-600 line-clamp-2 leading-relaxed">
                {currentEvent.ringkasan}
              </p>

              {/* Footer Actions */}
              <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-stone-400 text-[11px]">
                  <span>Tokoh:</span>
                  <span className="text-stone-700 font-medium line-clamp-1 max-w-[200px]">
                    {currentEvent.tokohKunci.join(', ')}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {(currentEvent.dokumenPdfUrl || currentEvent.regulasi?.dokumenPdfUrl) && (
                    <button
                      onClick={() => onOpenDetailModal(currentEvent)}
                      className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded font-semibold text-[11px] transition-colors flex items-center gap-1 cursor-pointer"
                      title="Lihat naskah PDF Google Drive resmi"
                    >
                      <FileText className="w-3 h-3 text-amber-800" />
                      <span>PDF</span>
                    </button>
                  )}

                  <button
                    onClick={() => onOpenDetailModal(currentEvent)}
                    className="px-3 py-1 bg-stone-900 text-white rounded font-semibold text-[11px] hover:bg-stone-800 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>Buka Berkas Penuh</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-stone-500 text-xs">
              <Calendar className="w-8 h-8 mx-auto text-stone-300 mb-2" />
              <p className="font-serif text-sm font-semibold text-stone-800">
                Tanggal: {currentDateText}
              </p>
              <p className="mt-1">
                Belum ada regulasi atau peristiwa tercatat pada tanggal persis ini.
              </p>
              <button
                onClick={onOpenAddModal}
                className="mt-3 px-3 py-1.5 bg-amber-900 text-white rounded font-medium hover:bg-amber-800 transition-colors"
              >
                + Tambah Regulasi untuk Tanggal Ini
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Map Control Tools (Left side, matching TimeMap +/- zoom icons) */}
      <div className="absolute left-4 top-4 flex flex-col gap-1 bg-white/90 backdrop-blur-xs border border-stone-300 rounded-lg shadow-sm p-1 z-10">
        <button
          className="p-2 hover:bg-stone-100 rounded text-stone-700 transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          className="p-2 hover:bg-stone-100 rounded text-stone-700 transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <div className="h-px bg-stone-200 my-0.5" />
        <button
          className="p-2 hover:bg-stone-100 rounded text-stone-700 transition-colors"
          title="Pusatkan Peta Indonesia"
        >
          <Compass className="w-4 h-4" />
        </button>
      </div>

      {/* Watermark / Attribution corner */}
      <div className="absolute right-4 bottom-3 text-[10px] font-mono text-stone-500 bg-white/70 px-2 py-0.5 rounded backdrop-blur-xs">
        Nusantara Historical Atlas · 1945–2026
      </div>

    </div>
  );
};
