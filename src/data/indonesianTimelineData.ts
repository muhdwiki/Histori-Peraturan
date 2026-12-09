import { HistoricalEvent, EraMetadata, EventCategory, LegalStatus } from '../types/timeline';

export const ERAS_DATA: EraMetadata[] = [
  {
    id: 'revolusi_kemerdekaan',
    nama: 'Era Perjuangan & Revolusi Kemerdekaan',
    rentangTahun: '1945 – 1949',
    deskripsi: 'Fase proklamasi, pembentukan fondasi hukum republik, diplomasi internasional, dan perlawanan fisik mempertahankan kedaulatan dari agresi militer Belanda.',
    sorotan: 'Pengesahan UUD 1945, Maklumat Wapres X, Perjanjian Linggarjati, Konstitusi RIS 1949'
  },
  {
    id: 'demokrasi_liberal',
    nama: 'Era Demokrasi Parlementer (Liberal)',
    rentangTahun: '1950 – 1959',
    deskripsi: 'Penerapan UUDS 1950, sistem kabinet parlementer multipartai yang dinamis, Pemilu pertama 1955, diplomasi KAA, dan terobosan kedaulatan Deklarasi Djuanda.',
    sorotan: 'UUDS 1950, Nasionalisasi De Javasche Bank, KAA 1955, Deklarasi Djuanda 1957'
  },
  {
    id: 'demokrasi_terpimpin',
    nama: 'Era Demokrasi Terpimpin & Transisi',
    rentangTahun: '1959 – 1966',
    deskripsi: 'Sentralisasi kepemimpinan di bawah Presiden Soekarno pasca Dekrit 5 Juli 1959, kelahiran UUPA 1960, konfrontasi Trikora & Dwikora, hingga peristiwa transisi 1965-1966.',
    sorotan: 'Dekrit Presiden 5 Juli 1959, UUPA No. 5/1960, Pembebasan Irian Barat, Supersemar 1966'
  },
  {
    id: 'orde_baru',
    nama: 'Era Orde Baru',
    rentangTahun: '1966 – 1998',
    deskripsi: 'Pemerintahan Presiden Soeharto yang memprioritaskan stabilitas politik dan pembangunan ekonomi berencana (Repelita), unifikasi hukum perkawinan & pidana, hingga krisis moneter 1998.',
    sorotan: 'UU PMA 1967, UU Perkawinan 1974, KUHAP 1981, Pakto 88, Pengunduran Diri Soeharto 1998'
  },
  {
    id: 'reformasi_awal',
    nama: 'Era Reformasi Awal & Transisi Demokrasi',
    rentangTahun: '1998 – 2004',
    deskripsi: 'Restrukturisasi menyeluruh tatanan ketatanegaraan: 4 tahap amandemen UUD 1945, desentralisasi melalui UU Otonomi Daerah, kebebasan pers, UU HAM, dan lahirnya KPK & Mahkamah Konstitusi.',
    sorotan: 'UU Pers 1999, UU Otonomi Daerah, Amandemen I-IV UUD 1945, Pendirian KPK, Pemilu Langsung 2004'
  },
  {
    id: 'reformasi_modern',
    nama: 'Era Reformasi Kontemporer & Modern',
    rentangTahun: '2004 – Sekarang',
    deskripsi: 'Konsolidasi demokrasi elektoral langsung, digitalisasi hukum (UU ITE & PDP), hilirisasi industri mineral, Omnibus Law Cipta Kerja, UU IKN Nusantara, dan kodifikasi KUHP Nasional 2023.',
    sorotan: 'UU ITE 2008, Kebijakan Hilirisasi Minerba, UU Cipta Kerja, UU IKN 2022, UU No. 1/2023 (KUHP Nasional)'
  }
];

export const CATEGORY_LABELS: Record<string, { label: string; deskripsi: string; iconEmoji: string; color: string }> = {
  hukum_ham: {
    label: 'Hukum & HAM',
    deskripsi: 'Peraturan perundang-undangan, konstitusi, undang-undang pokok, dan hak asasi manusia',
    iconEmoji: '⚖️',
    color: '#991B1B'
  },
  politik_pemerintahan: {
    label: 'Politik & Pemerintahan',
    deskripsi: 'Pelantikan presiden, pergantian kabinet, pemilu, diplomasi, dan dinamika kekuasaan',
    iconEmoji: '🏛️',
    color: '#1E3A8A'
  },
  ekonomi_bisnis: {
    label: 'Ekonomi & Bisnis',
    deskripsi: 'Kebijakan moneter, perbankan, hilirisasi industri, pasar modal, dan pembangunan fiskal',
    iconEmoji: '📈',
    color: '#047857'
  },
  entertainment_budaya: {
    label: 'Entertainment & Budaya',
    deskripsi: 'Musik, perfilman, kesenian, konser bersejarah, dan fenomena kebudayaan pop',
    iconEmoji: '🎬',
    color: '#7C3AED'
  },
  games_esports: {
    label: 'Games & Esports',
    deskripsi: 'Peluncuran game legendaris, perilisan konsol, turnamen esports, dan industri game',
    iconEmoji: '🎮',
    color: '#EA580C'
  },
  tokoh_sosial: {
    label: 'Sosial & Tokoh Bangsa',
    deskripsi: 'Kelahiran & wafatnya tokoh nasional, gerakan masyarakat, dan peristiwa sosial penting',
    iconEmoji: '🕊️',
    color: '#475569'
  },
  // Legacy aliases
  undang_undang_konstitusi: {
    label: 'Hukum & Konstitusi',
    deskripsi: 'Perubahan konstitusi, penetapan undang-undang induk, dan kodifikasi regulasi nasional',
    iconEmoji: '📜',
    color: '#991B1B'
  },
  kebijakan_pemerintah_ekonomi: {
    label: 'Kebijakan & Ekonomi',
    deskripsi: 'Dekrit, paket deregulasi moneter, hilirisasi industri, sanering, dan program pembangunan negara',
    iconEmoji: '📈',
    color: '#047857'
  },
  peristiwa_sejarah_politik: {
    label: 'Sejarah & Politik',
    deskripsi: 'Tonggak penting kemerdekaan, pergantian rezim kepemimpinan, dan konsolidasi pemilu',
    iconEmoji: '🏛️',
    color: '#1E3A8A'
  },
  kedaulatan_internasional: {
    label: 'Kedaulatan Luar Negeri',
    deskripsi: 'Deklarasi batas perairan, perjanjian bilateral, peranan dalam PBB, KAA, dan ASEAN',
    iconEmoji: '🌐',
    color: '#0891B2'
  },
  ham_pers_sosial: {
    label: 'HAM & Kebebasan Pers',
    deskripsi: 'Perlindungan hak asasi manusia, jaminan kebebasan pers, dan reformasi peradilan',
    iconEmoji: '⚖️',
    color: '#B45309'
  }
};

export const LEGAL_STATUS_LABELS: Record<LegalStatus, { label: string; deskripsi: string; colorClass: string }> = {
  masih_berlaku: {
    label: 'Masih Berlaku',
    deskripsi: 'Regulasi sah dan memiliki kekuatan hukum mengikat saat ini',
    colorClass: 'text-emerald-800 bg-emerald-50 border-emerald-200'
  },
  dicabut_tidak_berlaku: {
    label: 'Dicabut / Berakhir',
    deskripsi: 'Telah dicabut resmi oleh regulasi baru atau masa berlakunya selesai',
    colorClass: 'text-stone-700 bg-stone-100 border-stone-200'
  },
  diamandemen_diganti: {
    label: 'Diamandemen / Diubah',
    deskripsi: 'Telah mengalami perubahan sebagian atau diperbarui oleh undang-undang penyesuaian',
    colorClass: 'text-amber-800 bg-amber-50 border-amber-200'
  },
  masa_transisi: {
    label: 'Masa Transisi',
    deskripsi: 'Telah diundangkan resmi namun memiliki tenggat masa transisi sebelum berlaku penuh',
    colorClass: 'text-blue-800 bg-blue-50 border-blue-200'
  },
  bukan_regulasi: {
    label: 'Peristiwa Sejarah',
    deskripsi: 'Bukan produk regulasi hukum formal melainkan kejadian historis',
    colorClass: 'text-stone-600 bg-transparent border-transparent'
  }
};

export const INDONESIA_HISTORICAL_EVENTS: HistoricalEvent[] = [
  // 1945 - 1949
  {
    id: 'proklamasi-kemerdekaan-1945',
    judul: 'Proklamasi Kemerdekaan Republik Indonesia',
    subjudul: 'Kelahiran Bangsa Indonesia yang Berdaulat',
    tanggalLengkap: '17 Agustus 1945',
    tahun: 1945,
    bulan: 8,
    hari: 17,
    era: 'revolusi_kemerdekaan',
    kategori: 'peristiwa_sejarah_politik',
    ringkasan: 'Ir. Soekarno didampingi Drs. Mohammad Hatta membacakan naskah Proklamasi Kemerdekaan di Jalan Pegangsaan Timur No. 56 Jakarta pada pukul 10.00 WIB.',
    uraianLengkap: 'Pembacaan teks Proklamasi Kemerdekaan menandai terbebasnya bangsa Indonesia dari penjajahan asing dan lahirnya negara Republik Indonesia yang merdeka dan berdaulat. Teks proklamasi dirumuskan di rumah Laksamana Maeda pada dini hari 17 Agustus 1945 oleh Soekarno, Hatta, dan Achmad Soebardjo, kemudian diketik oleh Sayuti Melik.',
    tokohKunci: ['Ir. Soekarno', 'Drs. Mohammad Hatta', 'Achmad Soebardjo', 'Sayuti Melik', 'Fatmawati'],
    lokasi: 'Pegangsaan Timur 56, Jakarta',
    dampakSejarah: 'Menjadi titik awal eksistensi hukum tata negara Republik Indonesia dan pemegang kedaulatan mutlak atas tanah air.',
    isRegulasiKebijakan: false,
    gambarUrl: '/src/assets/images/hero_indonesia_history_1792164634735.jpg',
    kutipanPenting: {
      teks: 'Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia. Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan dengan tjara saksama dan dalam tempo jang sesingkat-singkatnja.',
      oleh: 'Naskah Proklamasi Kemerdekaan'
    },
    sumberReferensi: 'Arsip Nasional Republik Indonesia (ANRI) & Sekretariat Negara RI'
  },
  {
    id: 'pengesahan-uud-1945',
    judul: 'Pengesahan Undang-Undang Dasar 1945',
    subjudul: 'Penetapan Konstitusi Pertama & Pemilihan Presiden-Wapres RI',
    tanggalLengkap: '18 Agustus 1945',
    tahun: 1945,
    bulan: 8,
    hari: 18,
    era: 'revolusi_kemerdekaan',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'PPKI secara resmi mengesahkan UUD 1945 sebagai hukum dasar tertulis pertama serta menetapkan Soekarno dan Mohammad Hatta sebagai Presiden dan Wakil Presiden RI pertama.',
    uraianLengkap: 'Sidang pertama Panitia Persiapan Kemerdekaan Indonesia (PPKI) mengesahkan naskah UUD yang terdiri dari Pembukaan, Batang Tubuh (16 bab, 37 pasal, 4 pasal Aturan Peralihan, 2 ayat Aturan Tambahan), dan Penjelasan. Sidang juga menetapkan pembentukan Komite Nasional Indonesia Pusat (KNIP) untuk membantu presiden sebelum MPR/DPR terbentuk.',
    tokohKunci: ['Ir. Soekarno', 'Drs. Mohammad Hatta', 'Prof. Mr. Soepomo', 'K.H. Wahid Hasyim', 'Mr. Mohammad Yamin'],
    lokasi: 'Gedung Tyuuoo Sangi-in (kini Gedung Pancasila), Jakarta',
    dampakSejarah: 'Memberikan legitimasi yuridis konstitusional bagi berdirinya instrumen kekuasaan negara Republik Indonesia.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UUD 1945 (Naskah Asli)',
      jenis: 'UUD / Konstitusi',
      tanggalPengesahan: '18 Agustus 1945',
      tanggalDiundangkan: '15 Februari 1946 (Berita Republik Indonesia No. 7)',
      tanggalMulaiBerlaku: '18 Agustus 1945',
      status: 'diamandemen_diganti',
      statusDeskripsi: 'Berlaku 18 Ags 1945 – 27 Des 1949; diberlakukan kembali via Dekrit Presiden 5 Juli 1959; diamandemen 4 tahap pada tahun 1999-2002.',
      pasalKunci: [
        'Pasal 1 ayat (1): Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik',
        'Pembukaan UUD 1945 Alinea IV: Rumusan dasar negara Pancasila',
        'Pasal 33 ayat (3): Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara'
      ],
      konsideransMenimbang: 'Kemerdekaan itu ialah hak segala bangsa dan oleh sebab itu, maka penjajahan di atas dunia harus dihapuskan.',
      dokumenPdfUrl: 'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs/preview'
    },
    dokumenPdfUrl: 'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs/preview',
    gambarUrl: '/src/assets/images/historic_naskah_konstitusi_1792164635829.jpg',
    sumberReferensi: 'Lembaran Negara RI & Berita Republik Indonesia Tahun II No. 7'
  },
  {
    id: 'maklumat-wakil-presiden-x-1945',
    judul: 'Maklumat Pemerintah No. X (Maklumat Hatta)',
    subjudul: 'Pemberian Wewenang Legislatif KNIP & Awal Sistem Multipartai',
    tanggalLengkap: '3 November 1945',
    tahun: 1945,
    bulan: 11,
    hari: 3,
    era: 'revolusi_kemerdekaan',
    kategori: 'kebijakan_pemerintah_ekonomi',
    ringkasan: 'Maklumat yang ditandatangani Wapres Mohammad Hatta memberikan kekuasaan legislatif kepada KNIP dan mendorong pembentukan partai-partai politik.',
    uraianLengkap: 'Maklumat ini mengubah KNIP dari badan pembantu presiden menjadi badan legislatif yang setara dengan DPR, serta menandai pergeseran dari rencana partai tunggal (PNI-State Party) menuju sistem multipartai parlementer yang mengadopsi tradisi demokrasi Eropa Barat.',
    tokohKunci: ['Drs. Mohammad Hatta', 'Sutan Sjahrir'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Melahirkan kabinet parlementer pertama di bawah Perdana Menteri Sutan Sjahrir dan peletakan dasar sistem multipartai di Indonesia.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'Maklumat Pemerintah No. X / 3 November 1945',
      jenis: 'Dekrit / Keppres',
      tanggalPengesahan: '3 November 1945',
      tanggalMulaiBerlaku: '3 November 1945',
      status: 'dicabut_tidak_berlaku',
      statusDeskripsi: 'Instrumen kebijakan darurat awal revolusi yang kemudian digantikan oleh tatanan UUDS 1950.',
      pasalKunci: [
        'Pemerintah menyukai timbulnya partai-partai politik, karena dengan adanya partai-partai itulah dapat dipimpin ke jalan yang teratur segala aliran paham yang ada dalam masyarakat.'
      ]
    },
    sumberReferensi: 'Himpunan Peraturan Perundang-undangan Awal Revolusi Kemerdekaan'
  },
  {
    id: 'perjanjian-linggarjati-1947',
    judul: 'Perjanjian Linggarjati',
    subjudul: 'Pengakuan De Facto Kedaulatan Wilayah Jawa, Madura, dan Sumatera',
    tanggalLengkap: '25 Maret 1947',
    tahun: 1947,
    bulan: 3,
    hari: 25,
    era: 'revolusi_kemerdekaan',
    kategori: 'kedaulatan_internasional',
    ringkasan: 'Perjanjian bilateral antara Republik Indonesia dan Belanda yang ditandatangani di Istana Rijswijk (kini Istana Negara) setelah perundingan di Linggarjati, Kuningan.',
    uraianLengkap: 'Belanda mengakui secara de facto wilayah Republik Indonesia meliputi Jawa, Madura, dan Sumatera. Perjanjian ini juga menyepakati pembentukan Republik Indonesia Serikat (RIS) dan Uni Indonesia-Belanda dengan Ratu Belanda sebagai kepala uni.',
    tokohKunci: ['Sutan Sjahrir', 'Wim Schermerhorn', 'Lord Killearn (Mediator Inggris)'],
    lokasi: 'Linggarjati, Kuningan, Jawa Barat',
    dampakSejarah: 'Mengukuhkan pengakuan internasional terhadap posisi diplomasi Indonesia, meskipun memicu perdebatan internal keras.',
    isRegulasiKebijakan: false,
    sumberReferensi: 'Kementerian Luar Negeri RI - Catatan Diplomasi Kemerdekaan'
  },
  {
    id: 'konstitusi-ris-1949',
    judul: 'Pemberlakuan Konstitusi Republik Indonesia Serikat (RIS)',
    subjudul: 'Transisi Bentuk Negara Federal Berdasarkan Hasil KMB Den Haag',
    tanggalLengkap: '27 Desember 1949',
    tahun: 1949,
    bulan: 12,
    hari: 27,
    era: 'revolusi_kemerdekaan',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Penyerahan dan pengakuan kedaulatan oleh Belanda serta mulai berlakunya Konstitusi RIS yang mengubah format negara kesatuan menjadi federasi 16 negara bagian.',
    uraianLengkap: 'Menyusul kesepakatan Konferensi Meja Bundar (KMB) di Den Haag, Ratu Juliana menandatangani akta penyerahan kedaulatan kepada RIS. Konstitusi RIS resmi berlaku sebagai undang-undang dasar federal, sedangkan UUD 1945 hanya berlaku di negara bagian Republik Indonesia (Yogyakarta).',
    tokohKunci: ['Drs. Mohammad Hatta', 'Mr. Mohammad Roem', 'Sultan Hamid II', 'Ratu Juliana'],
    lokasi: 'Amsterdam & Jakarta',
    dampakSejarah: 'Belanda secara resmi dan de jure mengakui kedaulatan Indonesia, namun sistem federasi ditolak rakyat karena dianggap strategi devide et impera.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'Konstitusi Republik Indonesia Serikat (RIS) 1949',
      jenis: 'UUD / Konstitusi',
      tanggalPengesahan: '27 Desember 1949',
      tanggalMulaiBerlaku: '27 Desember 1949',
      tanggalBerakhir: '17 Agustus 1950',
      status: 'dicabut_tidak_berlaku',
      statusDeskripsi: 'Hanya bertahan kurang dari 8 bulan; digantikan oleh UUDS 1950 setelah seluruh negara bagian sepakat membubarkan diri dan kembali ke NKRI.',
      pasalKunci: [
        'Pasal 1 ayat (1): Republik Indonesia Serikat yang merdeka dan berdaulat ialah suatu negara hukum yang demokratis dan berbentuk federasi'
      ]
    },
    sumberReferensi: 'Staatsblad 1949 No. 576 & Arsip Nasional RI'
  },

  // 1950 - 1959
  {
    id: 'uuds-1950-nkri',
    judul: 'Pemberlakuan UUDS 1950 & Kembalinya NKRI',
    subjudul: 'Pembubaran RIS dan Berlakunya Undang-Undang Dasar Sementara 1950',
    tanggalLengkap: '17 Agustus 1950',
    tahun: 1950,
    bulan: 8,
    hari: 17,
    era: 'demokrasi_liberal',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Presiden Soekarno menandatangani rancangan UUDS 1950, membubarkan negara federal RIS dan menyatakan berdirinya kembali Negara Kesatuan Republik Indonesia.',
    uraianLengkap: 'Melalui UU No. 7 Tahun 1950 tentang Perubahan Konstitusi Sementara RIS menjadi UUDS RI, Indonesia resmi menerapkan sistem pemerintahan parlementer dengan perdana menteri sebagai kepala pemerintahan dan presiden sebagai kepala negara yang tidak dapat diganggu gugat.',
    tokohKunci: ['Ir. Soekarno', 'Mohammad Natsir (Mosi Integral)', 'Drs. Mohammad Hatta'],
    lokasi: 'Gedung Parlemen, Jakarta',
    dampakSejarah: 'Mempersatukan kembali seluruh kepulauan Indonesia dalam satu bendera NKRI di bawah sistem kabinet parlementer.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 7 Tahun 1950 (UUDS 1950)',
      jenis: 'UUD / Konstitusi',
      tanggalPengesahan: '15 Agustus 1950',
      tanggalDiundangkan: '15 Agustus 1950',
      tanggalMulaiBerlaku: '17 Agustus 1950',
      tanggalBerakhir: '5 Juli 1959',
      status: 'dicabut_tidak_berlaku',
      statusDeskripsi: 'Diberhentikan masa berlakunya melalui Dekrit Presiden 5 Juli 1959 yang menetapkan kembali ke UUD 1945.',
      pasalKunci: [
        'Pasal 1 ayat (1): Republik Indonesia yang merdeka dan berdaulat ialah suatu negara hukum yang demokratis dan berbentuk kesatuan',
        'Pasal 83 ayat (2): Menteri-menteri bertanggung jawab kepada Dewan Perwakilan Rakyat'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 1950 No. 56'
  },
  {
    id: 'nasionalisasi-de-javasche-bank-1951',
    judul: 'Nasionalisasi De Javasche Bank Menjadi Bank Indonesia',
    subjudul: 'Tonggak Kedaulatan Moneter & Pembentukan Bank Sentral Nasional',
    tanggalLengkap: '6 Desember 1951',
    tahun: 1951,
    bulan: 12,
    hari: 6,
    era: 'demokrasi_liberal',
    kategori: 'kebijakan_pemerintah_ekonomi',
    ringkasan: 'Pemerintah RI membeli saham De Javasche Bank NV dan menasionalisasikannya, kemudian disahkan melalui UU No. 11 Tahun 1953 sebagai Bank Indonesia.',
    uraianLengkap: 'Kebijakan nasionalisasi bank sentral ini merupakan upaya vital melepaskan ketergantungan ekonomi moneter dari kekuasaan modal kolonial Belanda. Mr. Sjafruddin Prawiranegara diangkat menjadi Gubernur Bank Indonesia pertama.',
    tokohKunci: ['Mr. Sjafruddin Prawiranegara', 'Mr. Jusuf Wibisono', 'Ir. Soekarno'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Melahirkan otoritas moneter berdaulat yang mencetak uang Rupiah dan mengatur stabilitas perbankan nasional.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 24 Tahun 1951 / UU No. 11 Tahun 1953 (UU Pokok BI)',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '6 Desember 1951',
      tanggalMulaiBerlaku: '1 Juli 1953',
      status: 'diamandemen_diganti',
      statusDeskripsi: 'Telah digantikan berturut-turut oleh UU No. 13/1968, UU No. 23/1999 tentang BI, hingga UU No. 4/2023 (UU P2SK).',
      pasalKunci: [
        'Pasal 1: Mendirikan Bank Indonesia sebagai Bank Sentral Republik Indonesia untuk menggantikan kedudukan De Javasche Bank NV.'
      ]
    },
    sumberReferensi: 'Museum Bank Indonesia & Lembaran Negara RI No. 40 Tahun 1953'
  },
  {
    id: 'kaa-bandung-1955',
    judul: 'Konferensi Asia-Afrika (KAA) di Bandung',
    subjudul: 'Kelahiran Dasasila Bandung & Pelopor Gerakan Non-Blok Dunia',
    tanggalLengkap: '18 April 1955',
    tahun: 1955,
    bulan: 4,
    hari: 18,
    era: 'demokrasi_liberal',
    kategori: 'kedaulatan_internasional',
    ringkasan: 'Sebanyak 29 pemimpin negara merdeka di Asia dan Afrika berkumpul di Gedung Merdeka Bandung untuk menyerukan anti-kolonialisme dan perdamaian dunia.',
    uraianLengkap: 'Konferensi diprakarsai oleh Indonesia, Burma, Ceylon, India, dan Pakistan. Pertemuan melahirkan "Dasasila Bandung" yang memuat prinsip-prinsip hidup berdampingan secara damai, penghormatan atas kedaulatan, integritas teritorial, dan penolakan terhadap pakta militer Perang Dingin.',
    tokohKunci: ['Ali Sastroamidjojo', 'Ir. Soekarno', 'Jawaharlal Nehru', 'Zhou Enlai', 'Gamal Abdel Nasser'],
    lokasi: 'Gedung Merdeka, Bandung, Jawa Barat',
    dampakSejarah: 'Membakar gelombang dekolonisasi di benua Afrika dan meletakkan fondasi berdirinya Gerakan Non-Blok (GNB) pada 1961.',
    isRegulasiKebijakan: false,
    gambarUrl: '/src/assets/images/arsip_gedung_merdeka_1792164660065.jpg',
    kutipanPenting: {
      teks: 'Mari kita ingat bahwa tidak ada tugas yang lebih mulia daripada membebaskan manusia dari perbudakan dan imperialisme.',
      oleh: 'Pidato Pembukaan Presiden Soekarno di KAA 1955'
    },
    sumberReferensi: 'Museum Konferensi Asia Afrika & Arsip Kementerian Luar Negeri RI'
  },
  {
    id: 'pemilu-pertama-1955',
    judul: 'Pemilihan Umum Pertama Republik Indonesia 1955',
    subjudul: 'Pemilu Paling Partisipatif & Tertib Memilih DPR dan Konstituante',
    tanggalLengkap: '29 September 1955',
    tahun: 1955,
    bulan: 9,
    hari: 29,
    era: 'demokrasi_liberal',
    kategori: 'peristiwa_sejarah_politik',
    ringkasan: 'Pemilu demokratis perdana berlangsung dalam 2 tahap: 29 September 1955 memilih 257 anggota DPR dan 15 Desember 1955 memilih 514 anggota Konstituante.',
    uraianLengkap: 'Diselenggarakan di bawah payung hukum UU No. 7 Tahun 1953, pemilu ini diikuti oleh lebih dari 30 partai, organisasi, dan calon perseorangan dengan partisipasi pemilih melebihi 91%. Empat partai pemenang utama adalah PNI, Masyumi, Nahdlatul Ulama (NU), dan PKI.',
    tokohKunci: ['Burhanuddin Harahap', 'S. Hadikusumo (Ketua PPI)', 'Ir. Soekarno'],
    lokasi: 'Seluruh Wilayah Republik Indonesia',
    dampakSejarah: 'Diakui oleh sejarawan sebagai pemilu paling demokratis dan tertib dalam sejarah modern Indonesia.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 7 Tahun 1953 tentang Pemilihan Anggota Konstituante dan DPR',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '4 April 1953',
      tanggalMulaiBerlaku: '4 April 1953',
      status: 'dicabut_tidak_berlaku',
      statusDeskripsi: 'Telah digantikan berkali-kali oleh undang-undang pemilu pada masa Orde Baru dan Era Reformasi (terakhir UU No. 7/2017).'
    },
    sumberReferensi: 'Komisi Pemilihan Umum (KPU) RI & Sejarah Pemilu Nasional'
  },
  {
    id: 'deklarasi-djuanda-1957',
    judul: 'Deklarasi Djuanda: Kedaulatan Wilayah Maritim Nusantara',
    subjudul: 'Perluasan Wilayah Laut Teritorial Indonesia dari 3 Mil Menjadi 12 Mil',
    tanggalLengkap: '13 Desember 1957',
    tahun: 1957,
    bulan: 12,
    hari: 13,
    era: 'demokrasi_liberal',
    kategori: 'kedaulatan_internasional',
    ringkasan: 'Perdana Menteri Ir. Djuanda Kartawidjaja mendeklarasikan bahwa seluruh perairan di sekitar, di antara, dan yang menghubungkan pulau-pulau Indonesia adalah bagian integral wilayah kedaulatan NKRI.',
    uraianLengkap: 'Sebelum deklarasi ini, Indonesia terikat Territoriale Zeeën en Maritieme Kringen Ordonnantie 1939 buatan kolonial yang hanya menetapkan batas laut 3 mil dari garis pantai surut, sehingga laut antar pulau menjadi laut bebas internasional. Deklarasi Djuanda menetapkan konsep Negara Kepulauan (Archipelagic State) yang menyatukan daratan dan perairan.',
    tokohKunci: ['Ir. Djuanda Kartawidjaja', 'Prof. Dr. Mochtar Kusumaatmadja'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Wilayah Indonesia berlipat ganda 2,5 kali lipat (dari 2 juta km² menjadi 5 juta km²) dan diakui secara global dalam Konvensi Hukum Laut PBB (UNCLOS 1982). Diperingati sebagai Hari Nusantara tiap 13 Desember.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'Deklarasi Pemerintah 13 Des 1957 / UU No. 4/Prp Tahun 1960',
      jenis: 'Perpu / PP',
      tanggalPengesahan: '13 Desember 1957',
      tanggalDiundangkan: '18 Februari 1960 (UU No. 4/Prp/1960)',
      tanggalMulaiBerlaku: '13 Desember 1957',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku kokoh dan diadopsi dalam UU No. 6 Tahun 1996 tentang Perairan Indonesia serta diratifikasi lewat UU No. 17 Tahun 1985 (UNCLOS).',
      pasalKunci: [
        'Perairan kepulauan Indonesia adalah semua perairan yang terletak pada sisi dalam garis pangkal lurus yang menghubungkan titik-titik terluar pulau-pulau Indonesia.'
      ],
      konsideransMenimbang: 'Bahwa bentuk geografi Republik Indonesia sebagai suatu negara kepulauan yang terdiri atas beribu-ribu pulau mempunyai sifat dan corak tersendiri yang memerlukan pengaturan hukum laut tersendiri.'
    },
    sumberReferensi: 'Lembaran Negara RI No. 22 Tahun 1960 & Dokumen UNCLOS 1982'
  },

  // 1959 - 1966
  {
    id: 'dekrit-presiden-5-juli-1959',
    judul: 'Dekrit Presiden 5 Juli 1959',
    subjudul: 'Kembali ke UUD 1945 & Pembubaran Konstituante',
    tanggalLengkap: '5 Juli 1959',
    tahun: 1959,
    bulan: 7,
    hari: 5,
    era: 'demokrasi_terpimpin',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Presiden Soekarno mengeluarkan dekrit resmi membubarkan Badan Konstituante, memberlakukan kembali UUD 1945, dan menyatakan UUDS 1950 tidak berlaku lagi.',
    uraianLengkap: 'Akibat kebuntuan sidang Konstituante yang gagal mencapai kuorum dua pertiga suara dalam menetapkan konstitusi baru, serta situasi keamanan nasional yang memanas, Soekarno mengumumkan dekrit didukung oleh pimpinan militer (Jenderal A.H. Nasution). Peristiwa ini mengawali babak Demokrasi Terpimpin.',
    tokohKunci: ['Ir. Soekarno', 'Jenderal A.H. Nasution', 'Djuanda Kartawidjaja'],
    lokasi: 'Istana Merdeka, Jakarta',
    dampakSejarah: 'Mengubah format ketatanegaraan dari parlementer ke presidensial kuat di bawah kendali kepala negara.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'Dekrit Presiden Republik Indonesia / Panglima Tertinggi Angkatan Perang',
      jenis: 'Dekrit / Keppres',
      tanggalPengesahan: '5 Juli 1959',
      tanggalMulaiBerlaku: '5 Juli 1959',
      status: 'masih_berlaku',
      statusDeskripsi: 'Akta sejarah konstitusional yang mengembalikan UUD 1945 sebagai hukum dasar negara hingga saat ini.',
      pasalKunci: [
        '1. Menetapkan pembubaran Konstituante;',
        '2. Menetapkan Undang-Undang Dasar 1945 berlaku lagi bagi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia terhitung mulai hari tanggal penetapan dekrit ini dan tidak berlakunya lagi Undang-Undang Dasar Sementara;',
        '3. Pembentukan Majelis Permusyawaratan Rakyat Sementara (MPRS) dan Dewan Pertimbangan Agung Sementara (DPAS).'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI No. 75 Tahun 1959'
  },
  {
    id: 'uupa-no-5-tahun-1960',
    judul: 'UU No. 5 Tahun 1960 tentang Pokok-Pokok Agraria (UUPA)',
    subjudul: 'Unifikasi Hukum Pertanahan Nasional & Penghapusan Domein Verklaring',
    tanggalLengkap: '24 September 1960',
    tahun: 1960,
    bulan: 9,
    hari: 24,
    era: 'demokrasi_terpimpin',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Pengesahan undang-undang induk agraria nasional yang menghapuskan dualisme hukum kolonial (hukum barat vs hukum adat) dan menegaskan fungsi sosial atas tanah.',
    uraianLengkap: 'UUPA mencabut asas Domein Verklaring warisan Agrarische Wet 1870 Belanda yang menyatakan tanah tak bersurat milik negara. UUPA menegaskan hak menguasai dari negara, perlindungan hak ulayat masyarakat hukum adat, serta pembatasan kepemilikan tanah melalui prinsip land reform. Tanggal 24 September ditetapkan sebagai Hari Tani Nasional.',
    tokohKunci: ['Ir. Soekarno', 'Mr. Sadjarwo (Menteri Agraria)'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Menjadi payung hukum kepemilikan hak atas tanah (Hak Milik, HGU, HGB, Hak Pakai) yang berlaku hingga era modern.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 5 Tahun 1960',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '24 September 1960',
      tanggalDiundangkan: '24 September 1960',
      tanggalMulaiBerlaku: '24 September 1960',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku penuh sebagai induk hukum agraria Indonesia (dengan penyesuaian aturan turunan pada UU Cipta Kerja).',
      pasalKunci: [
        'Pasal 1 ayat (2): Seluruh bumi, air dan ruang angkasa, termasuk kekayaan alam yang terkandung di dalamnya dalam wilayah Republik Indonesia sebagai karunia Tuhan Yang Maha Esa adalah bumi, air dan ruang angkasa bangsa Indonesia dan merupakan kekayaan nasional.',
        'Pasal 6: Semua hak atas tanah mempunyai fungsi sosial.',
        'Pasal 16: Hak-hak atas tanah (Hak milik, Hak guna-usaha, Hak guna-bangunan, Hak pakai, Hak sewa, Hak membuka tanah, Hak memungut-hasil-hutan).'
      ],
      konsideransMenimbang: 'Hukum agraria kolonial bersifat dualistis, tidak menjamin kepastian hukum bagi rakyat asli, dan bertentangan dengan kepentingan bangsa.'
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 1960 No. 104; Tambahan Lembaran Negara No. 2043'
  },
  {
    id: 'supersemar-1966',
    judul: 'Surat Perintah Sebelas Maret (Supersemar)',
    subjudul: 'Mandat Pengamanan Negara & Titik Awal Peralihan Menuju Orde Baru',
    tanggalLengkap: '11 Maret 1966',
    tahun: 1966,
    bulan: 3,
    hari: 11,
    era: 'demokrasi_terpimpin',
    kategori: 'kebijakan_pemerintah_ekonomi',
    ringkasan: 'Presiden Soekarno menandatangani surat perintah di Istana Bogor kepada Letjen Soeharto untuk mengambil segala tindakan yang dianggap perlu demi keamanan dan kestabilan pemerintahan.',
    uraianLengkap: 'Menghadapi demonstrasi mahasiswa Tritura dan instabilitas politik pasca Peristiwa 30 September 1965, surat ini digunakan Soeharto untuk membubarkan PKI pada 12 Maret 1966, menangkap 15 menteri yang dicurigai terlibat, dan merestrukturisasi kekuasaan eksekutif hingga diangkat sebagai Pejabat Presiden oleh MPRS pada 1967.',
    tokohKunci: ['Ir. Soekarno', 'Letjen Soeharto', 'Brigjen Amir Machmud', 'Brigjen M. Jusuf', 'Mayjen Basuki Rachmat'],
    lokasi: 'Istana Bogor, Jawa Barat',
    dampakSejarah: 'Membuka jalan berakhirnya kekuasaan Presiden Soekarno dan lahirnya rezim Orde Baru yang berkuasa selama 32 tahun.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'Surat Perintah Sebelas Maret 1966 (Ketetapan MPRS No. IX/MPRS/1966)',
      jenis: 'Dekrit / Keppres',
      tanggalPengesahan: '11 Maret 1966',
      tanggalMulaiBerlaku: '11 Maret 1966',
      status: 'dicabut_tidak_berlaku',
      statusDeskripsi: 'Dicabut secara yuridis formal melalui Ketetapan MPR No. III/MPR/2000 dan Tap MPR I/MPR/2003.',
      pasalKunci: [
        'Mengambil segala tindakan yang dianggap perlu, untuk terjaminnya keamanan dan ketenangan serta kestabilan jalannya Pemerintahan dan jalannya Revolusi.'
      ]
    },
    sumberReferensi: 'Arsip Nasional RI & Ketetapan Sidang Istimewa MPRS 1966'
  },

  // 1966 - 1998 (Orde Baru)
  {
    id: 'uu-pma-no-1-1967',
    judul: 'UU No. 1 Tahun 1967 tentang Penanaman Modal Asing (PMA)',
    subjudul: 'Kebijakan Pintu Terbuka Investasi Asing & Rekonstruksi Ekonomi Orde Baru',
    tanggalLengkap: '10 Januari 1967',
    tahun: 1967,
    bulan: 1,
    hari: 10,
    era: 'orde_baru',
    kategori: 'kebijakan_pemerintah_ekonomi',
    ringkasan: 'Undang-undang yang menandai pembukaan kembali gerbang investasi korporasi multinasional ke Indonesia dengan insentif bebas pajak (tax holiday) dan jaminan non-nasionalisasi.',
    uraianLengkap: 'Dibuat bersama tim teknokrat ekonom "Mafia Berkeley" pimpinan Prof. Widjojo Nitisastro untuk mengatasi hiperinflasi 650% peninggalan rezim sebelumnya. Menghasilkan kontrak karya generasi pertama pertambangan (termasuk Freeport di Papua pada April 1967).',
    tokohKunci: ['Jenderal Soeharto', 'Prof. Widjojo Nitisastro', 'Prof. Mohammad Sadli'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Mengubah kiblat ekonomi Indonesia dari sosialis-sentralistik ke ekonomi pasar terbuka dan mengawali kemitraan erat dengan IGGI / Bank Dunia.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 1 Tahun 1967',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '10 Januari 1967',
      tanggalDiundangkan: '10 Januari 1967',
      tanggalMulaiBerlaku: '10 Januari 1967',
      status: 'dicabut_tidak_berlaku',
      statusDeskripsi: 'Telah dicabut dan digantikan secara komprehensif oleh UU No. 25 Tahun 2007 tentang Penanaman Modal.',
      pasalKunci: [
        'Pemerintah memberikan jaminan bahwa tidak akan dilakukan tindakan nasionalisasi/pencabutan hak milik atas perusahaan modal asing, kecuali jika dengan undang-undang dinyatakan bahwa kepentingan negara menghendakinya dengan ganti rugi.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 1967 No. 1'
  },
  {
    id: 'uu-perkawinan-no-1-1974',
    judul: 'UU No. 1 Tahun 1974 tentang Perkawinan',
    subjudul: 'Unifikasi Hukum Perkawinan Nasional & Perlindungan Hak Keluarga',
    tanggalLengkap: '2 Januari 1974',
    tahun: 1974,
    bulan: 1,
    hari: 2,
    era: 'orde_baru',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Undang-undang perkawinan komprehensif pertama di Indonesia yang menyatukan regulasi hukum keluarga berasaskan Ketuhanan Yang Maha Esa.',
    uraianLengkap: 'Mengatur syarat sahnya perkawinan menurut hukum agama masing-masing, pencatatan sipil, pembatasan poligami yang ketat, dan batas minimum usia menikah. Pada tahun 2019, batas usia kawin wanita dinaikkan menjadi 19 tahun setara pria melalui UU No. 16 Tahun 2019.',
    tokohKunci: ['Soeharto', 'Aisyah Aminy', 'DPR RI Periode 1971-1977'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Memberikan kepastian hak keperdataan perempuan dan anak, serta menjadi rujukan Kompilasi Hukum Islam (KHI).',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 1 Tahun 1974',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '2 Januari 1974',
      tanggalDiundangkan: '2 Januari 1974',
      tanggalMulaiBerlaku: '1 Oktober 1975 (PP No. 9 Tahun 1975)',
      status: 'diamandemen_diganti',
      statusDeskripsi: 'Masih berlaku penuh; sebagian pasalnya diamandemen melalui UU No. 16 Tahun 2019 (perubahan usia perkawinan).',
      pasalKunci: [
        'Pasal 1: Perkawinan ialah ikatan lahir batin antara seorang pria dengan seorang wanita sebagai suami isteri dengan tujuan membentuk keluarga (rumah tangga) yang bahagia dan kekal berdasarkan Ketuhanan Yang Maha Esa.',
        'Pasal 2 ayat (1): Perkawinan adalah sah, apabila dilakukan menurut hukum masing-masing agamanya dan kepercayaannya itu.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 1974 No. 1 & PP No. 9/1975'
  },
  {
    id: 'kuhap-no-8-1981',
    judul: 'UU No. 8 Tahun 1981 tentang Hukum Acara Pidana (KUHAP)',
    subjudul: 'Kodifikasi Modern Hukum Beracara & Perlindungan Hak Tersangka (Due Process)',
    tanggalLengkap: '11 Desember 1981',
    tahun: 1981,
    bulan: 12,
    hari: 11,
    era: 'orde_baru',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Penggantian Reglement op de Strafvordering (HIR) kolonial dengan KUHAP nasional yang menjunjung tinggi asas praduga tak bersalah dan lembaga Praperadilan.',
    uraianLengkap: 'Disebut sebagai "Karya Agung Bangsa Indonesia", KUHAP mengatur kewenangan penyidikan kepolisian, penuntutan kejaksaan, wewenang hakim, hak tersangka mendapat bantuan hukum segera, serta mekanisme ganti rugi dan rehabilitasi korban salah tangkap.',
    tokohKunci: ['Ali Said, S.H.', 'Ismail Saleh, S.H.', 'Oemar Seno Adji'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Menjadi pilar beracara penegakan hukum pidana Republik Indonesia selama lebih dari 4 dekade.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 8 Tahun 1981',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '11 Desember 1981',
      tanggalDiundangkan: '11 Desember 1981',
      tanggalMulaiBerlaku: '11 Desember 1981',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku saat ini dan menjadi hukum acara formil bagi implementasi KUHP Nasional.',
      pasalKunci: [
        'Pasal 77: Wewenang Praperadilan untuk memeriksa sah atau tidaknya penangkapan, penahanan, penghentian penyidikan/penuntutan, dan ganti rugi.',
        'Asas Praduga Tak Bersalah (Presumption of Innocence): Setiap orang yang disangka, ditangkap, ditahan, dituntut dan/atau dihadapkan di muka sidang pengadilan wajib dianggap tidak bersalah sampai ada putusan pengadilan yang berkekuatan hukum tetap.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 1981 No. 76'
  },
  {
    id: 'pakto-88-deregulasi-bank',
    judul: 'Paket Deregulasi Perbankan Oktober 1988 (PAKTO 88)',
    subjudul: 'Liberalisasi Perbankan Nasional & Lonjakan Industri Keuangan Swasta',
    tanggalLengkap: '27 Oktober 1988',
    tahun: 1988,
    bulan: 10,
    hari: 27,
    era: 'orde_baru',
    kategori: 'kebijakan_pemerintah_ekonomi',
    ringkasan: 'Pemerintah menerbitkan deregulasi perbankan paling radikal dalam sejarah, mempermudah izin pendirian bank baru dengan modal awal hanya Rp 10 miliar.',
    uraianLengkap: 'Kebijakan yang diarsiteki Menteri Keuangan J.B. Sumarlin dan Gubernur BI Adrianus Mooy ini menurunkan giro wajib minimum (GWM) dari 15% menjadi 2%. Akibatnya jumlah bank melonjak pesat dari 124 menjadi ratusan, menghimpun dana masyarakat besar-besaran namun melahirkan risiko penyaluran kredit terafiliasi yang kelak memicu krisis likuiditas 1997.',
    tokohKunci: ['Prof. Dr. J.B. Sumarlin', 'Dr. Adrianus Mooy', 'Soeharto'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Memicu ekspansi spektakuler sektor perbankan dan pasar modal swasta, sekaligus memperlihatkan kerentanan pengawasan sistemik yang memicu krisis 1998.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'Paket Kebijakan 27 Oktober 1988 (Keppres & SK Gubernur BI)',
      jenis: 'Kebijakan Eksekutif / Moneter',
      tanggalPengesahan: '27 Oktober 1988',
      tanggalMulaiBerlaku: '27 Oktober 1988',
      status: 'dicabut_tidak_berlaku',
      statusDeskripsi: 'Dicabut dan diperketat melalui UU No. 7/1992 jo. UU No. 10/1998 tentang Perbankan pasca krisis perbankan nasional.'
    },
    sumberReferensi: 'Arsip Bank Indonesia & Dokumen Kebijakan Moneter Orde Baru'
  },
  {
    id: 'mundurnya-soeharto-reformasi-1998',
    judul: 'Mundurnya Presiden Soeharto & Lahirnya Era Reformasi',
    subjudul: 'Peralihan Kekuasaan Kepada B.J. Habibie Pasca Gerakan Mahasiswa',
    tanggalLengkap: '21 Mei 1998',
    tahun: 1998,
    bulan: 5,
    hari: 21,
    era: 'orde_baru',
    kategori: 'peristiwa_sejarah_politik',
    ringkasan: 'Presiden Soeharto membacakan pernyataan pengunduran diri di Credential Room Istana Merdeka, mengakhiri 32 tahun masa kekuasaan Orde Baru.',
    uraianLengkap: 'Didahului oleh krisis moneter dahsyat 1997-1998, Tragedi Trisakti 12 Mei, kerusuhan massal 13-15 Mei, dan pendudukan Gedung DPR/MPR oleh puluhan ribu mahasiswa. Sesuai Pasal 8 UUD 1945, Wakil Presiden Prof. Dr. Ing. B.J. Habibie langsung diambil sumpah jabatan sebagai Presiden ke-3 RI di depan Ketua Mahkamah Agung.',
    tokohKunci: ['Soeharto', 'Prof. Dr. Ing. B.J. Habibie', 'Harmoko (Ketua DPR/MPR)', 'Jenderal Wiranto', 'Amien Rais'],
    lokasi: 'Istana Merdeka & Gedung DPR/MPR Senayan, Jakarta',
    dampakSejarah: 'Membuka gerbang demokratisasi liberal, desentralisasi, kebebasan pers, dan agenda pembaharuan hukum terbesar di Indonesia.',
    isRegulasiKebijakan: false,
    kutipanPenting: {
      teks: 'Saya memutuskan untuk menyatakan berhenti dari jabatan saya sebagai Presiden Republik Indonesia, terhitung sejak saya bacakan pernyataan ini pada hari ini, Kamis 21 Mei 1998.',
      oleh: 'Pernyataan Pengunduran Diri Soeharto'
    },
    sumberReferensi: 'Sekretariat Negara RI & Arsip Berita Nasional 1998'
  },

  // 1998 - 2004 (Reformasi Awal)
  {
    id: 'uu-otonomi-daerah-no-22-1999',
    judul: 'UU No. 22 Tahun 1999 tentang Pemerintahan Daerah (Otonomi Daerah)',
    subjudul: 'Desentralisasi Kekuasaan Luas dari Pusat ke Kabupaten/Kota',
    tanggalLengkap: '4 Mei 1999',
    tahun: 1999,
    bulan: 5,
    hari: 4,
    era: 'reformasi_awal',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Mengubah struktur pemerintahan Indonesia dari sentralistik hierarkis era Orba menjadi desentralisasi kekuasaan luas dan mandiri pada tingkat kabupaten dan kota.',
    uraianLengkap: 'Dipersiapkan oleh Prof. Ryaas Rasyid di era Presiden B.J. Habibie bersamaan dengan UU No. 25/1999 tentang Perimbangan Keuangan Pusat-Daerah. Menyerahkan seluruh urusan pemerintahan ke daerah kecuali 5 bidang: politik luar negeri, pertahanan keamanan, peradilan (yustisi), moneter/fiskal, dan agama.',
    tokohKunci: ['Prof. M. Ryaas Rasyid', 'B.J. Habibie'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Menghindarkan Indonesia dari ancaman disintegrasi pasca krisis dan mengubah peta pembangunan daerah secara masif.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 22 Tahun 1999',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '7 Mei 1999',
      tanggalMulaiBerlaku: '1 Januari 2001 (efektif penuh setelah masa persiapan)',
      status: 'diamandemen_diganti',
      statusDeskripsi: 'Disempurnakan oleh UU No. 32 Tahun 2004, lalu digantikan oleh UU No. 23 Tahun 2014 tentang Pemerintahan Daerah.',
      pasalKunci: [
        'Kewenangan Daerah mencakup kewenangan dalam seluruh bidang pemerintahan, kecuali kewenangan dalam bidang politik luar negeri, pertahanan keamanan, peradilan, moneter dan fiskal, agama, serta kewenangan bidang lain.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 1999 No. 60'
  },
  {
    id: 'uu-pers-no-40-1999',
    judul: 'UU No. 40 Tahun 1999 tentang Pers',
    subjudul: 'Penghapusan SIUPP & Perlindungan Hak Asasi Kemerdekaan Pers',
    tanggalLengkap: '23 September 1999',
    tahun: 1999,
    bulan: 9,
    hari: 23,
    era: 'reformasi_awal',
    kategori: 'ham_pers_sosial',
    ringkasan: 'Menghapus kewajiban izin terbit (SIUPP), melarang pembredelan media selamanya, dan menjamin pers nasional bebas dari sensor serta campur tangan penguasa.',
    uraianLengkap: 'Diundangkan oleh Menkeh Muladi di bawah pemerintahan Presiden Habibie dan Menteri Penerangan Yunus Yosfiah. UU ini mendirikan Dewan Pers yang independen dan menetapkan sanksi pidana denda hingga Rp 500 juta bagi siapa saja yang secara melawan hukum menghambat kerja jurnalistik.',
    tokohKunci: ['B.J. Habibie', 'Letjen (Purn) Yunus Yosfiah', 'Prof. Muladi'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Menjadi jaminan konstitusional kebebasan berpendapat dan memicu ledakan ribuan media massa baru di tanah air.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 40 Tahun 1999',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '23 September 1999',
      tanggalDiundangkan: '23 September 1999',
      tanggalMulaiBerlaku: '23 September 1999',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku penuh dan menjadi benteng utama perlindungan hukum jurnalis di Indonesia.',
      pasalKunci: [
        'Pasal 4 ayat (2): Terhadap pers nasional tidak dikenakan penyensoran, pembredelan atau pelarangan penyiaran.',
        'Pasal 4 ayat (3): Untuk menjamin kemerdekaan pers, pers nasional mempunyai hak mencari, memperoleh, dan menyebarluaskan gagasan dan informasi.',
        'Pasal 18 ayat (1): Sanksi pidana penjara 2 tahun atau denda Rp 500.000.000 bagi penghambat kemerdekaan pers.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 1999 No. 166'
  },
  {
    id: 'uu-ham-no-39-1999',
    judul: 'UU No. 39 Tahun 1999 tentang Hak Asasi Manusia',
    subjudul: 'Regulasi Perlindungan HAM Menyeluruh & Penguatan Komnas HAM',
    tanggalLengkap: '23 September 1999',
    tahun: 1999,
    bulan: 9,
    hari: 23,
    era: 'reformasi_awal',
    kategori: 'ham_pers_sosial',
    ringkasan: 'Undang-undang payung yang memuat klausul HAM internasional universal, hak hidup, rasa aman, keadilan, peradilan adil, dan kemerdekaan berekspresi.',
    uraianLengkap: 'Mewajibkan negara, khususnya pemerintah, untuk menghormati, melindungi, menegakkan, dan memajukan HAM. Memberikan mandat penyelidikan pro-yustisia bagi Komnas HAM, yang kemudian disusul oleh UU No. 26 Tahun 2000 tentang Pengadilan HAM.',
    tokohKunci: ['B.J. Habibie', 'Prof. Muladi', 'Baharuddin Lopa'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Mengubah paradigma hukum Indonesia menjadi berbasis perlindungan hak asasi manusia warga negara.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 39 Tahun 1999',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '23 September 1999',
      tanggalMulaiBerlaku: '23 September 1999',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku penuh sebagai instrumen perlindungan HAM pokok nasional.',
      pasalKunci: [
        'Pasal 4: Hak untuk hidup, hak untuk tidak disiksa, hak kebebasan pribadi, pikiran dan hati nurani, hak beragama, hak untuk tidak diperbudak, hak untuk diakui sebagai pribadi dan persamaan di hadapan hukum, dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut adalah hak asasi manusia yang tidak dapat dikurangi dalam keadaan apapun (non-derogable rights).'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 1999 No. 165'
  },
  {
    id: 'empat-tahap-amandemen-uud-1945',
    judul: 'Amandemen I s.d. IV Undang-Undang Dasar 1945 (1999–2002)',
    subjudul: 'Rekonstruksi Total Struktur Ketatanegaraan Republik Indonesia',
    tanggalLengkap: '10 Agustus 2002',
    tahun: 2002,
    bulan: 8,
    hari: 10,
    era: 'reformasi_awal',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'MPR menuntaskan 4 tahapan perubahan UUD 1945 (1999, 2000, 2001, 2002) yang membatasi masa jabatan presiden, mendirikan MK dan DPD, serta menegakkan checks and balances.',
    uraianLengkap: 'Perubahan berlangsung dalam Sidang Umum dan Tahunan MPR:\n1. Tahap I (19 Okt 1999): Pembatasan masa jabatan presiden maksimal 2 periode (10 tahun).\n2. Tahap II (18 Ags 2000): Otonomi daerah, penegasan fungsi legislasi DPR, bab HAM lengkap (Pasal 28A-28J).\n3. Tahap III (9 Nov 2001): Pemilihan presiden dan wakil presiden langsung oleh rakyat, pembentukan Mahkamah Konstitusi (MK) dan Komisi Yudisial (KY).\n4. Tahap IV (10 Ags 2002): Penghapusan DPA, alokasi anggaran pendidikan minimal 20% APBN, Bank Sentral yang mandiri.',
    tokohKunci: ['Prof. Dr. Amien Rais (Ketua MPR)', 'Prof. Dr. Yusril Ihza Mahendra', 'Jacob Tobing (Ketua PAH I)'],
    lokasi: 'Gedung Nusantara MPR/DPR RI, Jakarta',
    dampakSejarah: 'Membongkar konsep "MPR sebagai lembaga tertinggi negara" menjadi sistem pemisahan kekuasaan modern setara (checks and balances).',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UUD 1945 Hasil Amandemen (Tahap I - IV)',
      jenis: 'UUD / Konstitusi',
      tanggalPengesahan: '10 Agustus 2002 (Tahap IV final)',
      tanggalMulaiBerlaku: '10 Agustus 2002',
      status: 'masih_berlaku',
      statusDeskripsi: 'Konstitusi hukum tertinggi yang berlaku sah di Indonesia hingga saat ini.',
      pasalKunci: [
        'Pasal 1 ayat (2): Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.',
        'Pasal 6A ayat (1): Presiden dan Wakil Presiden dipilih dalam satu pasangan secara langsung oleh rakyat.',
        'Pasal 7: Presiden dan Wakil Presiden memegang jabatan selama lima tahun, dan sesudahnya dapat dipilih kembali dalam jabatan yang sama, hanya untuk satu kali masa jabatan.',
        'Pasal 24C: Wewenang Mahkamah Konstitusi menguji undang-undang terhadap UUD.'
      ]
    },
    sumberReferensi: 'Sekretariat Jenderal MPR RI & Naskah Komprehensif Perubahan UUD 1945'
  },
  {
    id: 'keppres-6-2000-gusdur-imlek',
    judul: 'Keppres No. 6 Tahun 2000 (Pemulihan Hak Sipil Etnis Tionghoa oleh Gus Dur)',
    subjudul: 'Pencabutan Inpres 14/1967 & Kebebasan Perayaan Agama dan Budaya Konghucu/Tionghoa',
    tanggalLengkap: '17 Januari 2000',
    tahun: 2000,
    bulan: 1,
    hari: 17,
    era: 'reformasi_awal',
    kategori: 'ham_pers_sosial',
    ringkasan: 'Presiden Abdurrahman Wahid (Gus Dur) mencabut Inpres 14/1967, mengembalikan kebebasan mengekspresikan adat, aksara, bahasa, dan agama etnis Tionghoa di muka umum.',
    uraianLengkap: 'Selama 32 tahun Orde Baru, perayaan kebudayaan Tionghoa seperti Barongsai dan Tahun Baru Imlek dilarang di ruang publik. Gus Dur menegaskan bahwa semua warga negara Indonesia berhak atas perlakuan setara tanpa diskriminasi rasial. Kebijakan ini kemudian disempurnakan oleh Presiden Megawati yang menetapkan Imlek sebagai Hari Libur Nasional pada 2003.',
    tokohKunci: ['KH. Abdurrahman Wahid (Gus Dur)', 'Alwi Shihab'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Menjadi monumen penting toleransi, inklusivitas multikultural, dan pengakuan hak kewarganegaraan minoritas di Indonesia.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'Keputusan Presiden (Keppres) No. 6 Tahun 2000',
      jenis: 'Dekrit / Keppres',
      tanggalPengesahan: '17 Januari 2000',
      tanggalMulaiBerlaku: '17 Januari 2000',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku penuh dan diperkuat oleh Keppres No. 19/2002 tentang Hari Tahun Baru Imlek sebagai Hari Libur Nasional.',
      pasalKunci: [
        'Penyelenggaraan kegiatan keagamaan, kepercayaan, dan adat istiadat Cina dilaksanakan tanpa memerlukan izin khusus sebagaimana berlangsung selama ini.'
      ]
    },
    sumberReferensi: 'Sekretariat Kabinet RI & JDIH BPK'
  },
  {
    id: 'uu-kpk-no-30-2002',
    judul: 'UU No. 30 Tahun 2002 tentang Komisi Pemberantasan Korupsi (KPK)',
    subjudul: 'Pembentukan Lembaga Penegak Hukum Khusus Anti-Korupsi yang Independen',
    tanggalLengkap: '27 Desember 2002',
    tahun: 2002,
    bulan: 12,
    hari: 27,
    era: 'reformasi_awal',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Mendirikan Komisi Pemberantasan Tindak Pidana Korupsi (KPK) dengan kewenangan khusus penyadapan, penyidikan, dan penuntutan independen tanpa SP3.',
    uraianLengkap: 'KPK dibentuk sebagai trigger mechanism karena lembaga penegak hukum konvensional (kepolisian dan kejaksaan) dinilai belum efektif memberantas korupsi yang terstruktur. KPK dipimpin oleh 5 pimpinan kolektif kolegial yang dipilih melalui panitia seleksi independen.',
    tokohKunci: ['Megawati Soekarnoputri', 'Prof. Yusril Ihza Mahendra', 'Taufiequrachman Ruki (Ketua KPK Pertama)'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Memicu operasi tangkap tangan (OTT) ratusan menteri, gubernur, hakim agung, dan anggota DPR, menjadikannya lembaga paling dipercaya publik pada dekade 2000-an.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 30 Tahun 2002',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '27 Desember 2002',
      tanggalDiundangkan: '27 Desember 2002',
      tanggalMulaiBerlaku: '27 Desember 2002',
      status: 'diamandemen_diganti',
      statusDeskripsi: 'Diamandemen secara kontroversial melalui UU No. 19 Tahun 2019 yang membentuk Dewan Pengawas KPK dan mengubah status pegawai menjadi ASN.',
      pasalKunci: [
        'KPK adalah lembaga negara yang dalam melaksanakan tugas dan wewenangnya bersifat independen dan bebas dari pengaruh kekuasaan mana pun.',
        'Wewenang melakukan penyadapan dan perekaman pembicaraan dalam proses penyelidikan dan penyidikan.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 2002 No. 137'
  },
  {
    id: 'pemilu-presiden-langsung-2004',
    judul: 'Pemilihan Presiden Langsung Pertama 2004',
    subjudul: 'Peralihan Mandat Pemilihan Kepala Negara dari MPR Langsung ke Rakyat',
    tanggalLengkap: '5 Juli 2004',
    tahun: 2004,
    bulan: 7,
    hari: 5,
    era: 'reformasi_awal',
    kategori: 'peristiwa_sejarah_politik',
    ringkasan: 'Rakyat Indonesia untuk pertama kalinya dalam sejarah memberikan suara langsung di TPS untuk memilih pasangan Presiden dan Wakil Presiden.',
    uraianLengkap: 'Diselenggarakan dalam dua putaran: Putaran pertama 5 Juli 2004 dan putaran kedua 20 September 2004. Pasangan Susilo Bambang Yudhoyono (SBY) dan Jusuf Kalla memenangkan putaran kedua dengan 60,62% suara mengalahkan pasangan Megawati Soekarnoputri dan Hasyim Muzadi.',
    tokohKunci: ['Prof. Dr. Susilo Bambang Yudhoyono', 'Drs. H. M. Jusuf Kalla', 'Megawati Soekarnoputri', 'Prof. Nazaruddin Sjamsuddin (Ketua KPU)'],
    lokasi: 'Seluruh Indonesia',
    dampakSejarah: 'Mengukuhkan legitimasi kepemimpinan nasional tertinggi langsung dari mandat rakyat serta transisi kekuasaan damai pertama.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 23 Tahun 2003 tentang Pemilihan Umum Presiden dan Wakil Presiden',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '31 Juli 2003',
      tanggalMulaiBerlaku: '31 Juli 2003',
      status: 'dicabut_tidak_berlaku',
      statusDeskripsi: 'Dicabut dan dilebur ke dalam UU Pemilu terpadu (UU No. 7 Tahun 2017).'
    },
    sumberReferensi: 'Komisi Pemilihan Umum (KPU) RI & Lembaran Negara RI No. 93 Tahun 2003'
  },

  // 2004 - Sekarang (Reformasi Modern & Kontemporer)
  {
    id: 'uu-ite-no-11-2008',
    judul: 'UU No. 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik (UU ITE)',
    subjudul: 'Regulasi Dunia Maya Pertama: Keabsahan Dokumen Digital & Pasal Pidana Siber',
    tanggalLengkap: '21 April 2008',
    tahun: 2008,
    bulan: 4,
    hari: 21,
    era: 'reformasi_modern',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Undang-undang komprehensif pertama yang mengatur hukum siber, transaksi elektronik, tanda tangan digital, serta delik pencemaran nama baik dan ujaran kebencian daring.',
    uraianLengkap: 'Diundangkan di era Presiden SBY. Mengakui informasi elektronik sebagai alat bukti hukum yang sah di persidangan. Namun Pasal 27 ayat (3) dan Pasal 28 ayat (2) kerap menuai kritik publik karena pasal multitafsir "karet", sehingga dilakukan revisi pertama pada UU No. 19/2016 dan revisi kedua pada UU No. 1/2024.',
    tokohKunci: ['Susilo Bambang Yudhoyono', 'Prof. Mohammad Nuh (Menkominfo)'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Mendasari seluruh ekosistem transaksi perbankan digital, e-commerce, dan tata kelola keamanan siber nasional.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 11 Tahun 2008 jo. UU No. 1 Tahun 2024 (Revisi Kedua)',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '21 April 2008',
      tanggalDiundangkan: '21 April 2008',
      tanggalMulaiBerlaku: '21 April 2008',
      status: 'diamandemen_diganti',
      statusDeskripsi: 'Masih berlaku penuh setelah direvisi dua kali (UU No. 19/2016 dan UU No. 1/2024).',
      pasalKunci: [
        'Pasal 5: Informasi Elektronik dan/atau Dokumen Elektronik dan/atau hasil cetaknya merupakan alat bukti hukum yang sah.',
        'Pasal 27A (Revisi 2024): Penegasan unsur delik penyerangan kehormatan atau nama baik dengan ancaman pidana yang diturunkan.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 2008 No. 58 & UU No. 1 Tahun 2024'
  },
  {
    id: 'kebijakan-bpjs-kesehatan-2014',
    judul: 'Berlakunya Jaminan Kesehatan Nasional (BPJS Kesehatan)',
    subjudul: 'Penerapan Sistem Jaminan Sosial Terbesar di Dunia Berdasarkan UU No. 24/2011',
    tanggalLengkap: '1 Januari 2014',
    tahun: 2014,
    bulan: 1,
    hari: 1,
    era: 'reformasi_modern',
    kategori: 'kebijakan_pemerintah_ekonomi',
    ringkasan: 'Mulai berlakunya operasional BPJS Kesehatan sebagai badan hukum publik pengelola asuransi kesehatan semesta bagi seluruh rakyat Indonesia.',
    uraianLengkap: 'Menggantikan PT Askes (Persero), Jamsostek, dan Jamkesmas. Berdasarkan amanat UU No. 40/2004 (SJSN) dan UU No. 24/2011 (BPJS). Menjadikan Indonesia pemilik program jaminan kesehatan skema pembayar tunggal (single-payer) terbesar di dunia dengan kepesertaan lebih dari 260 juta jiwa.',
    tokohKunci: ['Susilo Bambang Yudhoyono', 'Nafsiah Mboi (Menkes)'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Membuka akses layanan kesehatan rumah sakit dan puskesmas gratis bagi masyarakat kurang mampu di seluruh pelosok Indonesia.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 24 Tahun 2011 tentang Badan Penyelenggara Jaminan Sosial',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '25 November 2011',
      tanggalMulaiBerlaku: '1 Januari 2014',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku penuh mengoperasikan BPJS Kesehatan dan BPJS Ketenagakerjaan.',
      pasalKunci: [
        'BPJS Kesehatan mulai beroperasi menyelenggarakan program jaminan kesehatan pada tanggal 1 Januari 2014.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 2011 No. 116'
  },
  {
    id: 'kebijakan-hilirisasi-nikel-minerba',
    judul: 'Kebijakan Hilirisasi Minerba & Larangan Ekspor Bijih Mentah',
    subjudul: 'Peningkatan Nilai Tambah Sumber Daya Alam Menuju Rantai Pasok Baterai Global',
    tanggalLengkap: '12 Januari 2014',
    tahun: 2014,
    bulan: 1,
    hari: 12,
    era: 'reformasi_modern',
    kategori: 'kebijakan_pemerintah_ekonomi',
    ringkasan: 'Pemerintah resmi memberlakukan larangan ekspor bijih mineral mentah (nikel, bauksit, tembaga) dan mewajibkan pembangunan smelter pemurnian di dalam negeri.',
    uraianLengkap: 'Didasarkan pada mandat Pasal 103 dan Pasal 170 UU No. 4 Tahun 2009 tentang Pertambangan Mineral dan Batubara. Kebijakan ini diperketat secara agresif di era Presiden Joko Widodo mulai 1 Januari 2020 melalui Permen ESDM No. 11/2019, meski sempat digugat oleh Uni Eropa di World Trade Organization (WTO).',
    tokohKunci: ['Joko Widodo', 'Luhut Binsar Pandjaitan', 'Bahlil Lahadalia'],
    lokasi: 'Morowali, Weda Bay, dan Jakarta',
    dampakSejarah: 'Melesatkan nilai ekspor turunan nikel dari sekitar US$ 3 miliar menjadi lebih dari US$ 33 miliar serta menempatkan Indonesia di pusat ekosistem kendaraan listrik global.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 4 Tahun 2009 jo. UU No. 3 Tahun 2020 (UU Minerba)',
      jenis: 'Kebijakan Eksekutif / Moneter',
      tanggalPengesahan: '12 Januari 2009',
      tanggalMulaiBerlaku: '12 Januari 2014 (efektif larangan ekspor bijih mentah)',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku aktif dan diperluas ke komoditas bauksit dan tembaga murni.',
      pasalKunci: [
        'Pemegang IUP dan IUPK Operasi Produksi wajib melakukan pengolahan dan pemurnian hasil penambangan di dalam negeri.'
      ]
    },
    sumberReferensi: 'Kementerian ESDM & Lembaran Negara RI No. 4 Tahun 2009'
  },
  {
    id: 'uu-cipta-kerja-omnibus-law',
    judul: 'UU No. 11 Tahun 2020 / UU No. 6 Tahun 2023 (UU Cipta Kerja)',
    subjudul: 'Penerapan Metode Omnibus Law Pertama untuk Harmonisasi Ratusan Regulasi Usaha',
    tanggalLengkap: '2 November 2020',
    tahun: 2020,
    bulan: 11,
    hari: 2,
    era: 'reformasi_modern',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Presiden Joko Widodo mengesahkan Undang-Undang Cipta Kerja yang merevisi sekaligus lebih dari 70 undang-undang lintas sektor dalam satu naskah regulasi.',
    uraianLengkap: 'Dirancang untuk memangkas hiper-regulasi dan mempermudah perizinan investasi berbasis risiko (OSS-RBA). Setelah dinyatakan "inkonstitusional bersyarat" oleh Putusan MK No. 91/PUU-XVIII/2020 pada November 2021 karena cacat formil, pemerintah menerbitkan Perpu No. 2 Tahun 2022 yang kemudian disahkan DPR menjadi UU No. 6 Tahun 2023.',
    tokohKunci: ['Joko Widodo', 'Airlangga Hartarto', 'Puan Maharani (Ketua DPR RI)'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Membawa terobosan metode legislasi Omnibus Law ke sistem hukum tata negara Indonesia, dengan perdebatan dinamis klaster ketenagakerjaan.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 6 Tahun 2023 (Penetapan Perpu Cipta Kerja)',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '21 Maret 2023 (Awalnya UU 11/2020 disahkan 2 Nov 2020)',
      tanggalDiundangkan: '21 Maret 2023',
      tanggalMulaiBerlaku: '21 Maret 2023',
      status: 'masih_berlaku',
      statusDeskripsi: 'Berlaku mengikat (dengan penyesuaian sejumlah pasal ketenagakerjaan pasca Putusan MK No. 168/PUU-XXI/2023).',
      pasalKunci: [
        'Penyederhanaan perizinan berusaha melalui Sistem Pelayanan Perizinan Berusaha Terintegrasi Secara Elektronik (Online Single Submission / OSS).',
        'Pembentukan Bank Tanah untuk penyediaan tanah bagi kepentingan umum dan reforma agraria.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 2023 No. 41'
  },
  {
    id: 'uu-ikn-no-3-2022',
    judul: 'UU No. 3 Tahun 2022 tentang Ibu Kota Negara (IKN Nusantara)',
    subjudul: 'Pemindahan Ibu Kota Negara dari Jakarta ke Penajam Paser Utara, Kalimantan Timur',
    tanggalLengkap: '15 Februari 2022',
    tahun: 2022,
    bulan: 2,
    hari: 15,
    era: 'reformasi_modern',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Pengesahan landasan hukum resmi pemindahan ibu kota negara Republik Indonesia ke wilayah Nusantara di Kalimantan Timur.',
    uraianLengkap: 'Mengatur pembentukan Otorita IKN sebagai badan otoritas setingkat kementerian yang mengelola pembangunan kota cerdas hijau Nusantara. Pemindahan ini bertujuan mewujudkan pemerataan ekonomi Indonesia-sentris dan melepaskan beban kepadatan megapolitan Jakarta.',
    tokohKunci: ['Joko Widodo', 'Suharso Monoarfa (Menteri PPN/Bappenas)', 'Bambang Susantono'],
    lokasi: 'Nusantara, Kalimantan Timur & Jakarta',
    dampakSejarah: 'Keputusan geostrategis terbesar abad ke-21 yang memindahkan pusat episentrum pemerintahan Indonesia ke luar Pulau Jawa.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 3 Tahun 2022 jo. UU No. 21 Tahun 2023',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '15 Februari 2022',
      tanggalDiundangkan: '15 Februari 2022',
      tanggalMulaiBerlaku: '15 Februari 2022',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku penuh; diperkuat dengan UU No. 2 Tahun 2024 tentang Provinsi Daerah Khusus Jakarta.',
      pasalKunci: [
        'Pasal 1: Ibu Kota Negara bernama Nusantara dan selanjutnya disebut Ibu Kota Nusantara adalah satuan pemerintahan daerah yang bersifat khusus setingkat kementerian.',
        'Visi IKN sebagai kota dunia untuk semua yang berkelanjutan dan penggerak ekonomi Indonesia di masa depan.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 2022 No. 41 & UU No. 21 Tahun 2023'
  },
  {
    id: 'uu-tpks-no-12-2022',
    judul: 'UU No. 12 Tahun 2022 tentang Tindak Pidana Kekerasan Seksual (UU TPKS)',
    subjudul: 'Payung Hukum Progresif Perlindungan Korban & Pencegahan Kekerasan Seksual',
    tanggalLengkap: '9 Mei 2022',
    tahun: 2022,
    bulan: 5,
    hari: 9,
    era: 'reformasi_modern',
    kategori: 'ham_pers_sosial',
    ringkasan: 'Undang-undang bersejarah yang memberikan perlindungan hukum pidana komprehensif terhadap korban kekerasan seksual dan mewajibkan restitusi ganti rugi.',
    uraianLengkap: 'Disahkan setelah perjuangan advokasi masyarakat sipil selama hampir satu dekade sejak draf RUU PKS diajukan pada 2012. Mengatur 9 jenis tindak pidana kekerasan seksual (termasuk kekerasan seksual berbasis elektronik / KSBE), perlindungan saksi, penyediaan pendamping, hingga pembentukan Dana Bantuan Korban (Victim Trust Fund).',
    tokohKunci: ['Puan Maharani (Ketua DPR RI)', 'Willy Aditya', 'I Gusti Ayu Bintang Darmawati (Menteri PPPA)'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Membongkar kekosongan hukum acara yang selama ini menyulitkan pembuktian kejahatan asusila dan mengutamakan pemulihan korban.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 12 Tahun 2022',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '9 Mei 2022',
      tanggalDiundangkan: '9 Mei 2022',
      tanggalMulaiBerlaku: '9 Mei 2022',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku penuh dan menjadi rujukan utama penegakan hukum kekerasan seksual di kepolisian dan kejaksaan.',
      pasalKunci: [
        'Pengakuan keterangan saksi korban ditambah satu alat bukti lain yang sah sudah cukup untuk membuktikan kesalahan terdakwa.',
        'Larangan penyelesaian tindak pidana kekerasan seksual melalui mekanisme keadilan restoratif (restorative justice).'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 2022 No. 120'
  },
  {
    id: 'uu-pdp-no-27-2022',
    judul: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)',
    subjudul: 'Regulasi Perlindungan Privasi Digital & Kedaulatan Data Warga Negara',
    tanggalLengkap: '17 Oktober 2022',
    tahun: 2022,
    bulan: 10,
    hari: 17,
    era: 'reformasi_modern',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Undang-undang privasi komprehensif pertama di Indonesia yang mengadopsi standar global GDPR Uni Eropa untuk mengatur hak pemilik data dan kewajiban korporasi/lembaga.',
    uraianLengkap: 'Memberikan masa transisi penyesuaian kepatuhan selama 2 tahun hingga 17 Oktober 2024. Menetapkan sanksi denda administratif hingga 2% dari pendapatan tahunan korporasi, kewajiban penunjukan Data Protection Officer (DPO), serta pidana penjara bagi pembocor data pribadi.',
    tokohKunci: ['Joko Widodo', 'Johnny G. Plate', 'DPR RI Komisi I'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Mengubah standar tata kelola keamanan siber perbankan, platform digital, e-commerce, dan kementerian/lembaga negara.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 27 Tahun 2022',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '17 Oktober 2022',
      tanggalDiundangkan: '17 Oktober 2022',
      tanggalMulaiBerlaku: '17 Oktober 2022 (Masa Penyesuaian Sanksi Berakhir Oktober 2024)',
      status: 'masih_berlaku',
      statusDeskripsi: 'Masih berlaku penuh dan mulai diterapkan penegakan sanksi menyeluruh sejak Oktober 2024.',
      pasalKunci: [
        'Hak subjek data pribadi untuk menarik persetujuan, menuntut ganti rugi, dan menolak pemrosesan otomatis.',
        'Sanksi pidana hingga 5 tahun penjara dan denda miliaran rupiah bagi pelaku penjualan atau pengumpulan data pribadi tanpa hak.'
      ]
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 2022 No. 196'
  },
  {
    id: 'kuhp-nasional-uu-1-2023',
    judul: 'UU No. 1 Tahun 2023 tentang Kitab Undang-Undang Hukum Pidana (KUHP Baru)',
    subjudul: 'Dekolonisasi Hukum Pidana Indonesia: Penggantian Wetboek van Strafrecht (WvS) 1918',
    tanggalLengkap: '2 Januari 2023',
    tahun: 2023,
    bulan: 1,
    hari: 2,
    era: 'reformasi_modern',
    kategori: 'undang_undang_konstitusi',
    ringkasan: 'Pengesahan kodifikasi hukum pidana materiil karya anak bangsa yang menggantikan KUHP peninggalan kolonial Belanda setelah 65 tahun diperdebatkan.',
    uraianLengkap: 'Diundangkan 2 Januari 2023 dengan masa transisi sosialisasi 3 tahun, dan mulai berlaku efektif penuh pada 2 Januari 2026. Mengusung paradigma keadilan restoratif, korektif, dan rehabilitatif. Memperkenalkan pidana alternatif seperti kerja sosial, pengawasan, serta pengakuan hukum yang hidup dalam masyarakat (living law/hukum adat). Menjadikan pidana mati sebagai pidana khusus dengan masa percobaan 10 tahun.',
    tokohKunci: ['Prof. Dr. Edward Omar Sharif Hiariej (Wamenkumham)', 'Prof. Yasonna H. Laoly', 'Prof. Dr. Harkristuti Harkrisnowo'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Momen terbesar dekolonisasi sistem hukum pidana Indonesia menuju hukum modern yang berakar pada falsafah Pancasila.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'UU No. 1 Tahun 2023',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '2 Januari 2023',
      tanggalDiundangkan: '2 Januari 2023',
      tanggalMulaiBerlaku: '2 Januari 2026 (Masa transisi 3 tahun sejak diundangkan)',
      status: 'masa_transisi',
      statusDeskripsi: 'Diundangkan 2 Jan 2023; berstatus masa transisi 3 tahun dan berlaku efektif penuh mulai 2 Januari 2026.',
      pasalKunci: [
        'Pasal 624: Undang-Undang ini mulai berlaku setelah 3 (tiga) tahun terhitung sejak tanggal diundangkan (2 Januari 2026).',
        'Pasal 2: Mengakui keberlakuan hukum yang hidup dalam masyarakat (Living Law) yang tidak bertentangan dengan Pancasila dan UUD 1945.',
        'Pasal 100: Pidana mati dengan masa percobaan 10 tahun, yang dapat diubah menjadi pidana penjara seumur hidup jika terpidana berkelakuan baik.'
      ],
      konsideransMenimbang: 'Wetboek van Strafrecht warisan kolonial sudah tidak sesuai lagi dengan perkembangan kehidupan hukum masyarakat dan falsafah Pancasila.'
    },
    sumberReferensi: 'Lembaran Negara RI Tahun 2023 No. 1 & BPHN Kementerian Hukum dan HAM'
  },
  {
    id: 'transisi-kepemimpinan-prabowo-gibran-2024',
    judul: 'Pelantikan Presiden Prabowo Subianto & Wapres Gibran Rakabuming Raka',
    subjudul: 'Estafet Kepemimpinan Nasional Menuju Indonesia Emas 2045',
    tanggalLengkap: '20 Oktober 2024',
    tahun: 2024,
    bulan: 10,
    hari: 20,
    era: 'reformasi_modern',
    kategori: 'peristiwa_sejarah_politik',
    ringkasan: 'Prabowo Subianto dan Gibran Rakabuming Raka resmi mengucapkan sumpah jabatan sebagai Presiden ke-8 dan Wakil Presiden ke-14 Republik Indonesia di Sidang Paripurna MPR RI.',
    uraianLengkap: 'Menandai pergantian kepemimpinan setelah 10 tahun pemerintahan Presiden Joko Widodo. Kabinet Merah Putih mengumumkan program prioritas nasional seperti Makanan Bergizi Gratis (MBG), swasembada pangan dan energi, penguatan pertahanan maritim, dan kelanjutan hilirisasi serta pembangunan IKN Nusantara.',
    tokohKunci: ['H. Prabowo Subianto', 'Gibran Rakabuming Raka', 'Ahmad Muzani (Ketua MPR RI)'],
    lokasi: 'Gedung Nusantara MPR/DPR RI, Senayan, Jakarta',
    dampakSejarah: 'Membuka babak baru arah kebijakan fiskal, kelembagaan kementerian yang diperluas, dan konsolidasi geopolitik luar negeri Indonesia.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'Berita Acara Pengucapan Sumpah Presiden RI & Perpres No. 139/2024 (Penataan Kementerian)',
      jenis: 'Dekrit / Keppres',
      tanggalPengesahan: '20 Oktober 2024',
      tanggalMulaiBerlaku: '20 Oktober 2024',
      status: 'masih_berlaku',
      statusDeskripsi: 'Berlaku aktif membentuk struktur Kabinet Merah Putih dan alokasi program APBN 2025/2026.'
    },
    sumberReferensi: 'Sekretariat Jenderal MPR RI & Lembaran Negara RI 2024'
  },
  {
    id: 'soeharto-wafat-2008',
    judul: 'Wafatnya Presiden ke-2 RI H.M. Soeharto',
    subjudul: 'Tutup Usia Pemimpin Era Orde Baru di RSPP Jakarta',
    tanggalLengkap: '27 Januari 2008',
    tahun: 2008,
    bulan: 1,
    hari: 27,
    era: 'reformasi_modern',
    kategori: 'tokoh_sosial',
    ringkasan: 'Jenderal Besar TNI (Purn.) H.M. Soeharto, Presiden Republik Indonesia yang memimpin selama 32 tahun, wafat pada usia 86 tahun di Rumah Sakit Pusat Pertamina (RSPP) Jakarta.',
    uraianLengkap: 'Pemerintah menetapkan hari berkabung nasional selama 7 hari dengan pengibaran bendera setengah tiang. Jenazah dimakamkan di Astana Giribangun, Karanganyar, Jawa Tengah melalui upacara militer yang dipimpin langsung oleh Presiden Susilo Bambang Yudhoyono.',
    tokohKunci: ['H.M. Soeharto', 'Susilo Bambang Yudhoyono', 'Siti Hardijanti Rukmana (Tutut)'],
    lokasi: 'RSPP Jakarta & Astana Giribangun, Solo',
    dampakSejarah: 'Menandai berakhirnya secara paripurna figur sentral penguasa rezim Orde Baru dalam memori kolektif bangsa.',
    isRegulasiKebijakan: false,
    sumberReferensi: 'Arsip Berita Nasional & Sekretariat Negara RI 2008'
  },
  {
    id: 'pelantikan-jokowi-2014',
    judul: 'Pelantikan Ir. Joko Widodo sebagai Presiden ke-7 RI',
    subjudul: 'Kemenangan Pemilu Langsung & Terobosan Presiden dari Kalangan Sipil Non-Elit',
    tanggalLengkap: '20 Oktober 2014',
    tahun: 2014,
    bulan: 10,
    hari: 20,
    era: 'reformasi_modern',
    kategori: 'politik_pemerintahan',
    ringkasan: 'Ir. H. Joko Widodo dan Drs. H.M. Jusuf Kalla resmi dilantik sebagai Presiden dan Wakil Presiden RI periode 2014–2019 di Gedung MPR/DPR RI.',
    uraianLengkap: 'Pelantikan ini dirayakan dengan pesta rakyat dan arak-arakan kereta kencana di sepanjang Jalan Sudirman-Thamrin Jakarta. Pemerintahan Jokowi meluncurkan program Nawacita dengan prioritas pembangunan infrastruktur poros maritim, bendungan, jalan tol Trans-Jawa/Trans-Sumatera, dan transformasi digital.',
    tokohKunci: ['Ir. H. Joko Widodo', 'Drs. H.M. Jusuf Kalla', 'Zulkifli Hasan (Ketua MPR RI)'],
    lokasi: 'Gedung Nusantara MPR/DPR RI, Jakarta',
    dampakSejarah: 'Membawa babak baru percepatan konektivitas infrastruktur nusantara dan hilirisasi komoditas sumber daya alam.',
    isRegulasiKebijakan: false,
    sumberReferensi: 'Sekretariat Jenderal MPR RI 2014'
  },
  {
    id: 'ruu-pprt-perlindungan-pekerja-rumah-tangga',
    judul: 'Regulasi Pelindungan Pekerja Rumah Tangga (PPRT)',
    subjudul: 'Kepastian Hukum Hubungan Kerja, Hak Upah Layak, & Jaminan Sosial PRT',
    tanggalLengkap: '18 Januari 2023',
    tahun: 2023,
    bulan: 1,
    hari: 18,
    era: 'reformasi_modern',
    kategori: 'hukum_ham',
    ringkasan: 'Presiden Joko Widodo bersama DPR RI mempercepat pengesahan regulasi payung hukum bagi perlindungan jutaan pekerja rumah tangga (PRT) di Indonesia.',
    uraianLengkap: 'Dipersiapkan sejak tahun 2004 (hampir 2 dekade diperjuangkan). Regulasi ini mengatur hak-hak dasar pekerja rumah tangga seperti upah layak, jaminan kesehatan BPJS, waktu istirahat teratur, perjanjian kerja tertulis, dan pencegahan kekerasan fisik maupun diskriminasi hukum.',
    tokohKunci: ['Ida Fauziyah (Menaker)', 'Joko Widodo', 'Willy Aditya', 'JALA PRT'],
    lokasi: 'Jakarta',
    dampakSejarah: 'Memberikan pengakuan martabat kemanusiaan dan jaminan hukum ketenagakerjaan bagi profesi domestik yang selama ini berada di sektor informal.',
    isRegulasiKebijakan: true,
    regulasi: {
      nomorRegulasi: 'RUU / Regulasi Pelindungan Pekerja Rumah Tangga (PPRT)',
      jenis: 'Undang-Undang (UU)',
      tanggalPengesahan: '18 Januari 2023 (Instruksi Percepatan Presiden)',
      tanggalMulaiBerlaku: 'Tahap Implementasi Regulasi Ketenagakerjaan Nasional',
      status: 'masa_transisi',
      statusDeskripsi: 'Masuk Prolegnas Prioritas dan dalam tahap harmonisasi regulasi nasional perlindungan hak pekerja domestik.',
      pasalKunci: [
        'Kewajiban perjanjian kerja tertulis antara pemberi kerja dan pekerja rumah tangga.',
        'Jaminan kepesertaan jaminan sosial BPJS Ketenagakerjaan dan Kesehatan bagi PRT.'
      ]
    },
    sumberReferensi: 'Kementerian Ketenagakerjaan RI & Badan Legislasi DPR RI'
  },
  {
    id: 'rilis-game-dynasty-warriors',
    judul: 'Peluncuran Game Dynasty Warriors Series / DW3 Remastered',
    subjudul: 'Tonggak Populer Budaya Game Musou Hack & Slash di Kalangan Gamer Indonesia',
    tanggalLengkap: '22 Maret 2002',
    tahun: 2002,
    bulan: 3,
    hari: 22,
    era: 'reformasi_awal',
    kategori: 'games_esports',
    ringkasan: 'Peluncuran game legendaris genre tactical action hack-and-slash Dynasty Warriors 3 (Koei) yang menjadi fenomena rental PS2 dan komunitas game di Indonesia.',
    uraianLengkap: 'Kisah Tiga Kerajaan (Samkok) yang diadaptasi Koei Tecmo menjadi salah satu judul game paling ikonik yang dimainkan jutaan anak muda Indonesia pada dekade 2000-an. Mempopulerkan karakter legendaris seperti Zhao Yun, Guan Yu, dan Lu Bu dalam memori industri video game pop.',
    tokohKunci: ['Koei Tecmo Games', 'Omega Force', 'Komunitas Gamer Indonesia'],
    lokasi: 'Tokyo & Komunitas Rental PS Indonesia',
    dampakSejarah: 'Membentuk fondasi antusiasme industri video game dan komunitas pop culture di era awal 2000-an.',
    isRegulasiKebijakan: false,
    sumberReferensi: 'Arsip Industri Video Game Global & Komunitas Gamer Nasional'
  }
];

export const HISTORY_QUIZ_DATA = [
  {
    pertanyaan: 'Kapan UUD 1945 pertama kali disahkan secara resmi oleh PPKI?',
    pilihan: [
      '17 Agustus 1945',
      '18 Agustus 1945',
      '22 Agustus 1945',
      '15 Februari 1946'
    ],
    jawabanBenar: 1,
    penjelasan: 'UUD 1945 disahkan pada sidang pertama PPKI pada 18 Agustus 1945, sehari setelah proklamasi kemerdekaan, sekaligus menetapkan Soekarno dan Hatta sebagai Presiden dan Wakil Presiden.'
  },
  {
    pertanyaan: 'Deklarasi Djuanda yang memperluas batas laut teritorial Indonesia dari 3 mil menjadi 12 mil diumumkan pada tanggal berapa?',
    pilihan: [
      '18 April 1955',
      '13 Desember 1957',
      '5 Juli 1959',
      '24 September 1960'
    ],
    jawabanBenar: 1,
    penjelasan: 'Perdana Menteri Djuanda mendeklarasikan konsep perairan kepulauan pada 13 Desember 1957, yang hingga kini diperingati setiap tahun sebagai Hari Nusantara.'
  },
  {
    pertanyaan: 'Undang-Undang Pokok Agraria (UUPA) No. 5 Tahun 1960 mulai berlaku pada tanggal 24 September 1960. Hari tersebut diperingati sebagai...',
    pilihan: [
      'Hari Maritim Nasional',
      'Hari Tani Nasional',
      'Hari Pahlawan Nasional',
      'Hari Koperasi Nasional'
    ],
    jawabanBenar: 1,
    penjelasan: 'Pengundangan UUPA No. 5 Tahun 1960 pada 24 September ditetapkan secara resmi sebagai Hari Tani Nasional untuk menghormati petani dan reforma agraria.'
  },
  {
    pertanyaan: 'Kapan Kitab Undang-Undang Hukum Pidana (KUHP) Nasional baru (UU No. 1 Tahun 2023) mulai berlaku efektif penuh di Indonesia?',
    pilihan: [
      '2 Januari 2023',
      '17 Agustus 2024',
      '2 Januari 2026',
      '1 Januari 2028'
    ],
    jawabanBenar: 2,
    penjelasan: 'Berdasarkan Pasal 624 UU No. 1 Tahun 2023, KUHP Nasional baru berlaku efektif 3 tahun setelah diundangkan, yaitu tepatnya pada 2 Januari 2026.'
  },
  {
    pertanyaan: 'Dekrit Presiden yang membubarkan Konstituante dan memberlakukan kembali UUD 1945 dikeluarkan oleh Presiden Soekarno pada...',
    pilihan: [
      '17 Agustus 1950',
      '29 September 1955',
      '5 Juli 1959',
      '11 Maret 1966'
    ],
    jawabanBenar: 2,
    penjelasan: 'Dekrit Presiden 5 Juli 1959 menghentikan berlakunya UUDS 1950 dan mengembalikan UUD 1945 sebagai konstitusi resmi Republik Indonesia.'
  }
];
