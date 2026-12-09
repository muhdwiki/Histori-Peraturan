import React, { useState, useEffect, useRef } from 'react';
import { X, Plus, Trash2, Download, Upload, RotateCcw, Scale, Check, AlertCircle, Save, FileText, ExternalLink, Camera, Image as ImageIcon } from 'lucide-react';
import { HistoricalEvent, EventCategory, HistoricalEra, LegalStatus } from '../types/timeline';
import { getImageDisplayUrl } from '../utils/imageUtils';

interface PersonalDatabaseManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  events: HistoricalEvent[];
  onSaveEvents: (updated: HistoricalEvent[]) => void;
  onResetToDefault: () => void;
  initialEditEvent?: HistoricalEvent | null;
  prefillDate?: { hari: number; bulan: number; tahun: number } | null;
}

export const PersonalDatabaseManagerModal: React.FC<PersonalDatabaseManagerModalProps> = ({
  isOpen,
  onClose,
  events,
  onSaveEvents,
  onResetToDefault,
  initialEditEvent,
  prefillDate,
}) => {
  const [activeTab, setActiveTab] = useState<'form' | 'list'>('form');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [judul, setJudul] = useState('');
  const [subjudul, setSubjudul] = useState('');
  const [hari, setHari] = useState(17);
  const [bulan, setBulan] = useState(8);
  const [tahun, setTahun] = useState(1945);
  const [kategori, setKategori] = useState<EventCategory>('hukum_ham');
  const [era, setEra] = useState<HistoricalEra>('revolusi_kemerdekaan');
  const [lokasi, setLokasi] = useState('Jakarta');
  const [ringkasan, setRingkasan] = useState('');
  const [uraianLengkap, setUraianLengkap] = useState('');
  const [tokohKunci, setTokohKunci] = useState('');
  const [sumberReferensi, setSumberReferensi] = useState('Arsip Nasional & JDIH');
  const [dokumenPdfUrl, setDokumenPdfUrl] = useState('');
  const [gambarUrl, setGambarUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Regulation specific fields
  const [isRegulasi, setIsRegulasi] = useState(true);
  const [nomorRegulasi, setNomorRegulasi] = useState('');
  const [jenisRegulasi, setJenisRegulasi] = useState<string>('Undang-Undang (UU)');
  const [tanggalPengesahan, setTanggalPengesahan] = useState('');
  const [tanggalMulaiBerlaku, setTanggalMulaiBerlaku] = useState('');
  const [statusRegulasi, setStatusRegulasi] = useState<LegalStatus>('masih_berlaku');
  const [statusDeskripsi, setStatusDeskripsi] = useState('');
  const [konsideransMenimbang, setKonsideransMenimbang] = useState('');
  const [pasalKunciText, setPasalKunciText] = useState('');

  const [notification, setNotification] = useState<string | null>(null);

  // Populate form if initialEditEvent or prefillDate changes
  useEffect(() => {
    if (initialEditEvent) {
      populateForm(initialEditEvent);
      setActiveTab('form');
    } else if (prefillDate) {
      handleResetForm();
      setHari(prefillDate.hari);
      setBulan(prefillDate.bulan);
      setTahun(prefillDate.tahun);
      
      // Determine era based on year
      const y = prefillDate.tahun;
      let e: HistoricalEra = 'revolusi_kemerdekaan';
      if (y >= 1950 && y <= 1959) e = 'demokrasi_liberal';
      else if (y >= 1959 && y <= 1965) e = 'demokrasi_terpimpin';
      else if (y >= 1966 && y <= 1998) e = 'orde_baru';
      else if (y >= 1999 && y <= 2004) e = 'reformasi_awal';
      else if (y >= 2004) e = 'reformasi_modern';
      setEra(e);

      const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      const dateStr = `${prefillDate.hari} ${monthNames[prefillDate.bulan - 1] || ''} ${prefillDate.tahun}`;
      setTanggalPengesahan(dateStr);
      setTanggalMulaiBerlaku(dateStr);
      setActiveTab('form');
    }
  }, [initialEditEvent, prefillDate]);

  if (!isOpen) return null;

  const populateForm = (ev: HistoricalEvent) => {
    setEditingId(ev.id);
    setJudul(ev.judul);
    setSubjudul(ev.subjudul || '');
    setHari(ev.hari);
    setBulan(ev.bulan);
    setTahun(ev.tahun);
    setKategori(ev.kategori);
    setEra(ev.era);
    setLokasi(ev.lokasi);
    setRingkasan(ev.ringkasan);
    setUraianLengkap(ev.uraianLengkap);
    setTokohKunci(ev.tokohKunci.join(', '));
    setSumberReferensi(ev.sumberReferensi);
    setDokumenPdfUrl(ev.dokumenPdfUrl || ev.regulasi?.dokumenPdfUrl || '');
    setGambarUrl(ev.gambarUrl || '');

    setIsRegulasi(ev.isRegulasiKebijakan);
    if (ev.regulasi) {
      setNomorRegulasi(ev.regulasi.nomorRegulasi);
      setJenisRegulasi(ev.regulasi.jenis);
      setTanggalPengesahan(ev.regulasi.tanggalPengesahan);
      setTanggalMulaiBerlaku(ev.regulasi.tanggalMulaiBerlaku);
      setStatusRegulasi(ev.regulasi.status);
      setStatusDeskripsi(ev.regulasi.statusDeskripsi);
      setKonsideransMenimbang(ev.regulasi.konsideransMenimbang || '');
      setPasalKunciText(ev.regulasi.pasalKunci?.join('\n') || '');
    } else {
      setNomorRegulasi('');
      setTanggalPengesahan('');
      setTanggalMulaiBerlaku('');
      setStatusRegulasi('masih_berlaku');
      setStatusDeskripsi('');
      setKonsideransMenimbang('');
      setPasalKunciText('');
    }
  };

  const handleResetForm = () => {
    setEditingId(null);
    setJudul('');
    setSubjudul('');
    setHari(17);
    setBulan(8);
    setTahun(1945);
    setKategori('undang_undang_konstitusi');
    setEra('revolusi_kemerdekaan');
    setLokasi('Jakarta');
    setRingkasan('');
    setUraianLengkap('');
    setTokohKunci('');
    setSumberReferensi('Arsip Nasional & JDIH');
    setDokumenPdfUrl('');
    setGambarUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setIsRegulasi(true);
    setNomorRegulasi('');
    setJenisRegulasi('Undang-Undang (UU)');
    setTanggalPengesahan('');
    setTanggalMulaiBerlaku('');
    setStatusRegulasi('masih_berlaku');
    setStatusDeskripsi('');
    setKonsideransMenimbang('');
    setPasalKunciText('');
  };

  // Upload image handler converting local file into base64 data url
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2.5 * 1024 * 1024) {
      alert('Ukuran file foto melebihi 2.5MB. Untuk menjaga kecepatan dan kapasitas penyimpanan offline di peramban Anda, disarankan menggunakan file di bawah 2.5MB.');
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const dataUrl = uploadEvent.target?.result as string;
      if (dataUrl) {
        setGambarUrl(dataUrl);
        setNotification('Foto arsip berhasil dimuat dari komputer.');
        setTimeout(() => setNotification(null), 3000);
      }
    };
    reader.readAsDataURL(file);
  };

  // Month names in Indonesian
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim()) {
      alert('Judul peristiwa atau undang-undang wajib diisi.');
      return;
    }

    const tanggalLengkap = `${hari} ${monthNames[bulan - 1]} ${tahun}`;
    const pasalArray = pasalKunciText
      .split('\n')
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    const eventData: HistoricalEvent = {
      id: editingId || `custom-${Date.now()}`,
      judul: judul.trim(),
      subjudul: subjudul.trim() || undefined,
      tanggalLengkap,
      tahun: Number(tahun),
      bulan: Number(bulan),
      hari: Number(hari),
      era,
      kategori,
      lokasi: lokasi.trim() || 'Jakarta',
      ringkasan: ringkasan.trim(),
      uraianLengkap: uraianLengkap.trim() || ringkasan.trim(),
      dampakSejarah: ringkasan.trim() || 'Memberikan pengaruh penting dalam sejarah ketatanegaraan dan regulasi nasional.',
      tokohKunci: tokohKunci ? tokohKunci.split(',').map((t) => t.trim()).filter(Boolean) : [],
      isRegulasiKebijakan: isRegulasi,
      sumberReferensi: sumberReferensi.trim() || 'Dokumentasi Mandiri',
      dokumenPdfUrl: dokumenPdfUrl.trim() || undefined,
      gambarUrl: gambarUrl.trim() || undefined,
      regulasi: isRegulasi
        ? {
            nomorRegulasi: nomorRegulasi.trim() || judul.trim(),
            jenis: jenisRegulasi,
            tanggalPengesahan: tanggalPengesahan.trim() || tanggalLengkap,
            tanggalMulaiBerlaku: tanggalMulaiBerlaku.trim() || tanggalLengkap,
            status: statusRegulasi,
            statusDeskripsi: statusDeskripsi.trim() || 'Berlaku sesuai ketentuan.',
            konsideransMenimbang: konsideransMenimbang.trim() || undefined,
            pasalKunci: pasalArray.length > 0 ? pasalArray : undefined,
            dokumenPdfUrl: dokumenPdfUrl.trim() || undefined,
          }
        : undefined,
    };

    let updated: HistoricalEvent[];
    if (editingId) {
      updated = events.map((ev) => (ev.id === editingId ? eventData : ev));
      setNotification(`Data "${judul}" berhasil diperbarui.`);
    } else {
      updated = [eventData, ...events];
      setNotification(`Regulasi/Peristiwa "${judul}" berhasil ditambahkan ke database.`);
    }

    onSaveEvents(updated);
    handleResetForm();
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus "${name}" dari database personal Anda?`)) {
      const updated = events.filter((e) => e.id !== id);
      onSaveEvents(updated);
      if (editingId === id) handleResetForm();
      setNotification(`Data "${name}" telah dihapus.`);
      setTimeout(() => setNotification(null), 3000);
    }
  };

  // Export database to JSON file
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(events, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `database_hukum_indonesia_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setNotification('Database berhasil diekspor sebagai file JSON ke PC Anda.');
    setTimeout(() => setNotification(null), 3000);
  };

  // Import database from JSON file
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported) && imported.length > 0) {
          onSaveEvents(imported);
          setNotification(`Berhasil mengimpor ${imported.length} data hukum & peristiwa dari file.`);
          setTimeout(() => setNotification(null), 3500);
        } else {
          alert('Format file JSON tidak valid. Pastikan berisi array data peristiwa/regulasi.');
        }
      } catch (err) {
        alert('Gagal membaca file JSON. Pastikan format file valid.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-stone-950/70 backdrop-blur-xs">
      <div 
        className="relative w-full max-w-4xl bg-[#FCFAF6] border border-stone-300 rounded-2xl shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-stone-200 bg-white flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-amber-900" />
            <div>
              <h3 className="font-serif font-bold text-lg text-stone-900 leading-tight">
                Kelola Database Hukum & Regulasi Personal
              </h3>
              <p className="text-xs text-stone-500">
                Tambah, ubah, atau hapus database hukum Anda sendiri. Tersimpan aman di PC Anda.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Utility Bar: Tab Switcher & Export/Import */}
        <div className="px-6 py-2.5 bg-stone-100/80 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('form')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                activeTab === 'form' ? 'bg-amber-900 text-white shadow-xs' : 'text-stone-700 hover:bg-stone-200'
              }`}
            >
              {editingId ? 'Edit Data Terpilih' : '+ Formulir Tambah Baru'}
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                activeTab === 'list' ? 'bg-amber-900 text-white shadow-xs' : 'text-stone-700 hover:bg-stone-200'
              }`}
            >
              Daftar Semua ({events.length})
            </button>
          </div>

          {/* Backup / Export / Import Tools */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJSON}
              className="px-2.5 py-1 bg-white border border-stone-300 rounded text-stone-700 hover:bg-stone-50 flex items-center gap-1 font-medium shadow-xs"
              title="Unduh database ini sebagai file JSON ke komputer Anda"
            >
              <Download className="w-3.5 h-3.5 text-stone-600" />
              <span>Ekspor JSON</span>
            </button>

            <label className="px-2.5 py-1 bg-white border border-stone-300 rounded text-stone-700 hover:bg-stone-50 flex items-center gap-1 font-medium cursor-pointer shadow-xs">
              <Upload className="w-3.5 h-3.5 text-stone-600" />
              <span>Impor JSON</span>
              <input
                type="file"
                accept=".json"
                onChange={handleImportJSON}
                className="hidden"
              />
            </label>

            <button
              onClick={() => {
                if (confirm('Kembalikan ke database standar nasional Republik Indonesia (35+ data awal)?')) {
                  onResetToDefault();
                  setNotification('Database telah direset ke setelan awal.');
                  setTimeout(() => setNotification(null), 3000);
                }
              }}
              className="px-2.5 py-1 text-stone-500 hover:text-stone-900 flex items-center gap-1 font-medium"
              title="Reset ke database bawaan"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Standar</span>
            </button>
          </div>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div className="px-6 py-2 bg-emerald-50 border-b border-emerald-200 text-xs text-emerald-800 flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{notification}</span>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'form' ? (
            <form onSubmit={handleSaveForm} className="space-y-5 text-xs text-stone-800">
              
              {/* Row 1: Tanggal Lengkap (Hari, Bulan, Tahun) */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
                <span className="font-mono uppercase font-bold text-stone-500 block mb-2 text-[11px]">
                  1. Waktu Kejadian / Tanggal Penetapan
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-stone-600 mb-1">Hari (Tanggal)</label>
                    <input
                      type="number"
                      min={1}
                      max={31}
                      value={hari}
                      onChange={(e) => setHari(Number(e.target.value))}
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg font-mono tabular-nums"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1">Bulan</label>
                    <select
                      value={bulan}
                      onChange={(e) => setBulan(Number(e.target.value))}
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                    >
                      {monthNames.map((name, idx) => (
                        <option key={name} value={idx + 1}>
                          {idx + 1} - {name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1">Tahun (1945–2030)</label>
                    <input
                      type="number"
                      min={1945}
                      max={2030}
                      value={tahun}
                      onChange={(e) => setTahun(Number(e.target.value))}
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg font-mono tabular-nums"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Judul & Subjudul */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs space-y-3">
                <span className="font-mono uppercase font-bold text-stone-500 block text-[11px]">
                  2. Nama & Identitas Peristiwa / Regulasi
                </span>
                <div>
                  <label className="block text-stone-600 mb-1">Judul Pokok *</label>
                  <input
                    type="text"
                    value={judul}
                    onChange={(e) => setJudul(e.target.value)}
                    placeholder="Contoh: UU No. 5 Tahun 1960 tentang Pokok-Pokok Agraria (UUPA)"
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg font-serif text-sm font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1">Subjudul / Penjelasan Singkat</label>
                  <input
                    type="text"
                    value={subjudul}
                    onChange={(e) => setSubjudul(e.target.value)}
                    placeholder="Contoh: Unifikasi Hukum Pertanahan Nasional & Hari Tani Nasional"
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Row 3: Detail Regulasi Khusus */}
              <div className="bg-amber-50/60 p-4 rounded-xl border border-amber-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono uppercase font-bold text-amber-950 text-[11px] flex items-center gap-1.5">
                    <Scale className="w-4 h-4 text-amber-900" />
                    <span>3. Data Masa Berlaku & Status Undang-Undang / Kebijakan</span>
                  </span>
                  <label className="flex items-center gap-1.5 text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isRegulasi}
                      onChange={(e) => setIsRegulasi(e.target.checked)}
                      className="rounded"
                    />
                    <span>Ini adalah Produk Hukum / Regulasi</span>
                  </label>
                </div>

                {isRegulasi && (
                  <div className="space-y-3 pt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-stone-700 mb-1">Nomor Regulasi Resmi</label>
                        <input
                          type="text"
                          value={nomorRegulasi}
                          onChange={(e) => setNomorRegulasi(e.target.value)}
                          placeholder="Contoh: UU No. 1 Tahun 2023"
                          className="w-full p-2 bg-white border border-stone-300 rounded-lg font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-700 mb-1">Bentuk / Jenis Produk Hukum</label>
                        <select
                          value={jenisRegulasi}
                          onChange={(e: any) => setJenisRegulasi(e.target.value)}
                          className="w-full p-2 bg-white border border-stone-300 rounded-lg"
                        >
                          <option value="Undang-Undang (UU)">Undang-Undang (UU)</option>
                          <option value="UUD / Konstitusi">UUD / Konstitusi</option>
                          <option value="Perpu / PP">Perpu / Peraturan Pemerintah (PP)</option>
                          <option value="Dekrit / Keppres">Dekrit / Keppres</option>
                          <option value="Kebijakan Eksekutif / Moneter">Kebijakan Eksekutif / Moneter</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-stone-700 mb-1">Tanggal Pengesahan</label>
                        <input
                          type="text"
                          value={tanggalPengesahan}
                          onChange={(e) => setTanggalPengesahan(e.target.value)}
                          placeholder="Contoh: 2 Januari 2023"
                          className="w-full p-2 bg-white border border-stone-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-amber-950 font-semibold mb-1">Tanggal Mulai Berlaku *</label>
                        <input
                          type="text"
                          value={tanggalMulaiBerlaku}
                          onChange={(e) => setTanggalMulaiBerlaku(e.target.value)}
                          placeholder="Contoh: 2 Januari 2026"
                          className="w-full p-2 bg-white border border-amber-300 rounded-lg font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-700 mb-1">Status Hukum Saat Ini</label>
                        <select
                          value={statusRegulasi}
                          onChange={(e: any) => setStatusRegulasi(e.target.value)}
                          className="w-full p-2 bg-white border border-stone-300 rounded-lg"
                        >
                          <option value="masih_berlaku">Masih Berlaku</option>
                          <option value="masa_transisi">Masa Transisi</option>
                          <option value="diamandemen_diganti">Diamandemen / Diganti</option>
                          <option value="dicabut_tidak_berlaku">Dicabut / Berakhir</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-stone-700 mb-1">Penjelasan Masa Berlaku / Riwayat Perubahan</label>
                      <input
                        type="text"
                        value={statusDeskripsi}
                        onChange={(e) => setStatusDeskripsi(e.target.value)}
                        placeholder="Contoh: Berlaku 3 tahun pasca diundangkan; berlaku penuh mulai 2 Jan 2026."
                        className="w-full p-2 bg-white border border-stone-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-700 mb-1">Pasal-Pasal Kunci (1 baris per pasal)</label>
                      <textarea
                        rows={2}
                        value={pasalKunciText}
                        onChange={(e) => setPasalKunciText(e.target.value)}
                        placeholder="Pasal 1: ...&#10;Pasal 2: ..."
                        className="w-full p-2 bg-white border border-stone-300 rounded-lg font-sans"
                      />
                    </div>

                    {/* Tautan Dokumen PDF Google Drive / Lembaran Negara */}
                    <div className="pt-2 border-t border-amber-200/60">
                      <label className="text-amber-950 font-semibold mb-1 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-amber-800" />
                          <span>Tautan Berkas PDF Naskah Resmi (Google Drive / Web)</span>
                        </span>
                        {dokumenPdfUrl && (
                          <a
                            href={dokumenPdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-amber-900 hover:underline flex items-center gap-1 text-[11px]"
                          >
                            <span>Tes Buka Tautan</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </label>
                      <input
                        type="url"
                        value={dokumenPdfUrl}
                        onChange={(e) => setDokumenPdfUrl(e.target.value)}
                        placeholder="Contoh: https://drive.google.com/file/d/1BxiMVs.../view?usp=sharing"
                        className="w-full p-2 bg-white border border-stone-300 rounded-lg text-xs font-mono"
                      />
                      <div className="mt-1.5 p-2 bg-amber-50/80 border border-amber-200 rounded text-[11px] text-stone-600 leading-relaxed">
                        <span className="font-semibold text-amber-950">💡 Panduan Google Drive:</span> Unggah file PDF Anda ke Google Drive ➔ Klik kanan &quot;Bagikan&quot; ➔ Pilih <em>&quot;Siapa saja yang memiliki link&quot;</em> ➔ Salin link dan tempel di atas. Aplikasi akan otomatis menyematkan penampil PDF di dalam modal berkas peristiwa.
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Row 4: Kategori, Era, Lokasi */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-600 mb-1">Kategori</label>
                  <select
                    value={kategori}
                    onChange={(e: any) => setKategori(e.target.value)}
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  >
                    <option value="hukum_ham">⚖️ Hukum & HAM (Peraturan, UU, Kebijakan)</option>
                    <option value="politik_pemerintahan">🏛️ Politik & Pemerintahan (Pelantikan, Presiden)</option>
                    <option value="ekonomi_bisnis">📈 Ekonomi & Bisnis (Moneter, Pasar Modal)</option>
                    <option value="entertainment_budaya">🎬 Entertainment & Budaya (Musik, Film)</option>
                    <option value="games_esports">🎮 Games & Esports (Rilis Game, Konsol)</option>
                    <option value="tokoh_sosial">🕊️ Sosial & Tokoh Bangsa (Wafat Tokoh, Bencana)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-600 mb-1">Era Sejarah</label>
                  <select
                    value={era}
                    onChange={(e: any) => setEra(e.target.value)}
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  >
                    <option value="revolusi_kemerdekaan">Revolusi (1945–1949)</option>
                    <option value="demokrasi_liberal">Demokrasi Liberal (1950–1959)</option>
                    <option value="demokrasi_terpimpin">Demokrasi Terpimpin (1959–1966)</option>
                    <option value="orde_baru">Orde Baru (1966–1998)</option>
                    <option value="reformasi_awal">Reformasi Awal (1998–2004)</option>
                    <option value="reformasi_modern">Reformasi Modern (2004–Sekarang)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-600 mb-1">Lokasi Penting</label>
                  <input
                    type="text"
                    value={lokasi}
                    onChange={(e) => setLokasi(e.target.value)}
                    placeholder="Contoh: Jakarta / Gedung Merdeka, Bandung"
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Row 5: Ringkasan & Tokoh */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs space-y-3">
                <div>
                  <label className="block text-stone-600 mb-1">Ringkasan Uraian</label>
                  <textarea
                    rows={2}
                    value={ringkasan}
                    onChange={(e) => setRingkasan(e.target.value)}
                    placeholder="Ringkasan singkat mengenai latar belakang atau substansi hukum/peristiwa ini..."
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-600 mb-1">Tokoh Kunci (Pisahkan dengan koma)</label>
                    <input
                      type="text"
                      value={tokohKunci}
                      onChange={(e) => setTokohKunci(e.target.value)}
                      placeholder="Contoh: Ir. Soekarno, Mohammad Hatta"
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-600 mb-1">Sumber Referensi Resmi</label>
                    <input
                      type="text"
                      value={sumberReferensi}
                      onChange={(e) => setSumberReferensi(e.target.value)}
                      placeholder="Contoh: Lembaran Negara RI No. 1 Tahun 2023"
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Row 6: Dokumentasi Visual / Foto Arsip Sejarah (Seperti 17 Agustus 1945) */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono uppercase font-bold text-stone-700 block text-[11px] flex items-center gap-1.5">
                      <Camera className="w-4 h-4 text-amber-900" />
                      <span>5. Dokumentasi Visual / Foto Arsip Sejarah (Opsional)</span>
                    </span>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      Tambahkan foto sejarah seperti pada peristiwa Proklamasi 17 Agustus 1945. Foto akan tampil di kartu timeline dan modal arsip.
                    </p>
                  </div>
                  {gambarUrl && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 shrink-0">
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span>Foto Terpasang</span>
                    </span>
                  )}
                </div>

                {/* Upload File Button & URL Input */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-stone-700 mb-1 font-medium text-xs">
                      Opsi A: Unggah Foto dari Komputer / HP
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      className="block w-full text-xs text-stone-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-100 file:text-amber-900 hover:file:bg-amber-200 file:cursor-pointer cursor-pointer border border-stone-200 rounded-lg p-1 bg-stone-50"
                    />
                    <span className="text-[10px] text-stone-500 mt-1 block">
                      Mendukung JPG, PNG, WebP (langsung tersimpan di database lokal komputer Anda).
                    </span>
                  </div>

                  <div>
                    <label className="block text-stone-700 mb-1 font-medium text-xs">
                      Opsi B: Tautan URL Foto (Web / Google Drive)
                    </label>
                    <input
                      type="url"
                      value={gambarUrl.startsWith('data:image') ? '' : gambarUrl}
                      onChange={(e) => setGambarUrl(e.target.value)}
                      placeholder="Contoh: https://.../foto.jpg atau link Google Drive"
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded-lg text-xs font-mono"
                    />
                    <span className="text-[10px] text-stone-500 mt-1 block">
                      Bisa menempel link file gambar Google Drive atau URL web arsip publik.
                    </span>
                  </div>
                </div>

                {/* Image Preview Box if available */}
                {gambarUrl && (
                  <div className="mt-2 p-3 bg-stone-50 border border-stone-200 rounded-xl flex flex-col sm:flex-row items-center gap-4">
                    <div className="relative w-full sm:w-48 h-32 rounded-lg overflow-hidden bg-stone-900 border border-stone-300 shrink-0">
                      <img
                        src={getImageDisplayUrl(gambarUrl)}
                        alt="Pratinjau Foto Arsip"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 w-full space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-stone-800">Pratinjau Foto Arsip</span>
                        <button
                          type="button"
                          onClick={() => {
                            setGambarUrl('');
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="px-2 py-1 text-[11px] font-medium text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus Foto</span>
                        </button>
                      </div>
                      <p className="text-stone-500 text-[11px] leading-relaxed">
                        Foto ini akan dipajang pada kartu timeline dan dokumen berkas sejarah untuk memperkaya visualisasi kronik.
                      </p>
                      {gambarUrl.startsWith('data:image') ? (
                        <span className="inline-block text-[10px] font-mono text-stone-600 bg-stone-200/60 px-2 py-0.5 rounded">
                          Sumber: Berkas lokal terunggah (Tersimpan di PC)
                        </span>
                      ) : (
                        <a
                          href={getImageDisplayUrl(gambarUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-900 hover:underline inline-flex items-center gap-1 text-[11px]"
                        >
                          <span>Buka Gambar Asli</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                {editingId && (
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-4 py-2 border border-stone-300 rounded-lg text-stone-600 hover:bg-stone-100"
                  >
                    Batal Edit
                  </button>
                )}
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-900 text-white font-semibold rounded-lg hover:bg-amber-800 transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingId ? 'Simpan Perubahan Data' : 'Tambahkan ke Database'}</span>
                </button>
              </div>

            </form>
          ) : (
            /* Tab: Daftar Semua Data di Database */
            <div className="space-y-3">
              <div className="text-xs text-stone-500 mb-2">
                Menampilkan {events.length} data yang saat ini tersimpan di database lokal komputer Anda.
              </div>

              <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="bg-white p-3.5 rounded-xl border border-stone-200 hover:border-stone-400 transition-colors flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 font-mono text-stone-500 text-[11px] flex-wrap">
                        <span className="font-semibold text-amber-950">{ev.tanggalLengkap}</span>
                        {ev.regulasi && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-bold text-stone-800">{ev.regulasi.nomorRegulasi}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{ev.lokasi}</span>
                        {ev.gambarUrl && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[10px] text-amber-900 bg-amber-50 border border-amber-200 px-1 py-0.2 rounded font-sans">
                              <Camera className="w-2.5 h-2.5 text-amber-800" />
                              <span>Foto</span>
                            </span>
                          </>
                        )}
                        {(ev.dokumenPdfUrl || ev.regulasi?.dokumenPdfUrl) && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-1 py-0.2 rounded font-sans">
                              <FileText className="w-2.5 h-2.5 text-emerald-700" />
                              <span>PDF</span>
                            </span>
                          </>
                        )}
                      </div>
                      <h4 className="font-serif font-bold text-stone-900 text-sm mt-0.5">
                        {ev.judul}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => {
                          populateForm(ev);
                          setActiveTab('form');
                        }}
                        className="px-2.5 py-1 text-stone-700 bg-stone-100 hover:bg-stone-200 rounded font-medium transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(ev.id, ev.judul)}
                        className="p-1 text-stone-400 hover:text-red-600 rounded transition-colors"
                        title="Hapus data ini"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-stone-200 bg-stone-50 flex items-center justify-between text-xs text-stone-500">
          <span>Semua perubahan tersimpan otomatis di browser/PC Anda.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 font-semibold text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-100"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
