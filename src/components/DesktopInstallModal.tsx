import React from 'react';
import { X, Monitor, Download, HardDrive, WifiOff, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface DesktopInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesktopInstallModal: React.FC<DesktopInstallModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, isInstalled, install, isIOS } = usePWAInstall();

  if (!isOpen) return null;

  const handleInstallClick = async () => {
    const success = await install();
    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/70 backdrop-blur-xs font-sans">
      <div 
        className="relative w-full max-w-lg bg-[#FCFAF6] border border-stone-300 rounded-2xl shadow-2xl overflow-hidden my-6 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Monitor className="w-5 h-5 text-amber-900" />
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Jalankan Sebagai Aplikasi Desktop PC
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 text-xs text-stone-700">
          
          <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-amber-950 font-bold text-sm font-serif">
              <ShieldCheck className="w-4 h-4 text-amber-800" />
              <span>100% Gratis Tanpa Biaya Hosting</span>
            </div>
            <p className="leading-relaxed text-stone-700">
              Aplikasi ini mendukung teknologi <strong>Progressive Web App (PWA) Desktop</strong>. Anda tidak perlu membayar hosting server atau domain.
            </p>
          </div>

          {/* 3 Keuntungan Mode Desktop PC */}
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200 shadow-xs">
              <Monitor className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-900 block">Jendela Aplikasi Mandiri</strong>
                <span className="text-stone-600">
                  Terbuka langsung di jendela aplikasi tersendiri tanpa tab browser dan memiliki ikon sendiri di desktop Windows Anda.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200 shadow-xs">
              <WifiOff className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-900 block">Bisa Dipakai Offline (Tanpa Internet)</strong>
                <span className="text-stone-600">
                  Seluruh linimasa, peta Indonesia, dan fungsi kalkulasi penanggalan hukum dapat dibuka tanpa koneksi internet.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200 shadow-xs">
              <HardDrive className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-900 block">Database Tersimpan di Harddisk PC Anda</strong>
                <span className="text-stone-600">
                  Data hukum yang Anda tambahkan atau edit tersimpan privat di komputer Anda dan bisa diekspor ke file JSON/CSV kapan saja.
                </span>
              </div>
            </div>
          </div>

          {/* Action Trigger */}
          {isInstalled ? (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Aplikasi ini sudah terpasang di komputer Anda!</span>
            </div>
          ) : isInstallable ? (
            <button
              onClick={handleInstallClick}
              className="w-full py-3 bg-amber-900 hover:bg-amber-800 text-white font-semibold rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Pasang ke Komputer / Desktop Sekarang</span>
            </button>
          ) : (
            <div className="p-4 bg-stone-100 border border-stone-200 rounded-xl space-y-2">
              <strong className="text-stone-900 block">Cara Memasang Manual di Google Chrome / Microsoft Edge:</strong>
              <ol className="list-decimal list-inside space-y-1 text-stone-600">
                <li>Lihat ke sudut kanan atas bilah alamat browser (URL bar).</li>
                <li>Klik ikon <strong>"Install / Pasang Aplikasi"</strong> (ikon komputer dengan panah bawah).</li>
                <li>Pilih <strong>"Install"</strong>. Aplikasi akan otomatis membuat shortcut di Desktop PC Anda.</li>
              </ol>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-stone-200 bg-stone-50 flex items-center justify-end text-xs">
          <button
            onClick={onClose}
            className="px-4 py-2 font-semibold text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-100"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
