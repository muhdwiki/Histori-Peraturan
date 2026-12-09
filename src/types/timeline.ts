export type EventCategory = 
  | 'hukum_ham'
  | 'politik_pemerintahan'
  | 'ekonomi_bisnis'
  | 'entertainment_budaya'
  | 'games_esports'
  | 'tokoh_sosial'
  // legacy aliases for existing dataset
  | 'undang_undang_konstitusi'
  | 'kebijakan_pemerintah_ekonomi'
  | 'peristiwa_sejarah_politik'
  | 'kedaulatan_internasional'
  | 'ham_pers_sosial'
  | string;

export type HistoricalEra =
  | 'revolusi_kemerdekaan' // 1945 - 1949
  | 'demokrasi_liberal'     // 1950 - 1959
  | 'demokrasi_terpimpin'   // 1959 - 1966
  | 'orde_baru'             // 1966 - 1998
  | 'reformasi_awal'        // 1998 - 2004
  | 'reformasi_modern';     // 2004 - sekarang

export type LegalStatus = 
  | 'masih_berlaku'
  | 'dicabut_tidak_berlaku'
  | 'diamandemen_diganti'
  | 'masa_transisi'
  | 'bukan_regulasi';

export interface RegulationInfo {
  nomorRegulasi: string; // e.g. "UU No. 5 Tahun 1960", "RUU PPRT"
  jenis: 'Undang-Undang (UU)' | 'UUD / Konstitusi' | 'Perpu / PP' | 'Perpres / Keppres' | 'Permen / Peraturan Menteri' | 'Kebijakan Eksekutif / Moneter' | string;
  tanggalPengesahan: string; // "24 September 1960"
  tanggalDiundangkan?: string;
  tanggalMulaiBerlaku: string; // "24 September 1960"
  tanggalBerakhir?: string;
  status: LegalStatus;
  statusDeskripsi: string; // e.g. "Masih berlaku penuh sebagai dasar hukum agraria nasional"
  regulasiPengganti?: string;
  pasalKunci?: string[];
  konsideransMenimbang?: string;
  dokumenPdfUrl?: string; // Link file PDF Google Drive atau URL dokumen resmi
}

export interface HistoricalEvent {
  id: string;
  judul: string;
  subjudul?: string;
  dokumenPdfUrl?: string; // Link file PDF Google Drive / URL berkas asli
  tanggalLengkap: string; // "17 Agustus 1945"
  tahun: number;
  bulan: number; // 1-12
  hari: number;
  era: HistoricalEra;
  kategori: EventCategory;
  ringkasan: string;
  uraianLengkap: string;
  tokohKunci: string[];
  lokasi: string;
  dampakSejarah: string;
  isRegulasiKebijakan: boolean;
  regulasi?: RegulationInfo;
  imageFallbackLabel?: string;
  gambarUrl?: string;
  kutipanPenting?: {
    teks: string;
    oleh: string;
  };
  sumberReferensi: string;
  koordinatPeta?: {
    x: number; // 0 - 100% horizontally
    y: number; // 0 - 100% vertically
  };
}

export interface EraMetadata {
  id: HistoricalEra;
  nama: string;
  rentangTahun: string;
  deskripsi: string;
  sorotan: string;
}
