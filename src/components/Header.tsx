import React from 'react';
import { Bookmark, Scale, BookOpen, Clock, HelpCircle, Monitor, Database, Map } from 'lucide-react';

interface HeaderProps {
  activeView: 'timemap' | 'vertical' | 'registry' | 'comparison' | 'quiz';
  onSelectView: (view: 'timemap' | 'vertical' | 'registry' | 'comparison' | 'quiz') => void;
  savedCount: number;
  onOpenSaved: () => void;
  onOpenDatabaseManager: () => void;
  onOpenDesktopInstall: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onSelectView,
  savedCount,
  onOpenSaved,
  onOpenDatabaseManager,
  onOpenDesktopInstall,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Single text element wordmark */}
          <button 
            onClick={() => onSelectView('timemap')}
            className="text-left group cursor-pointer focus-visible:outline-none"
          >
            <span className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-stone-900 group-hover:text-amber-900 transition-colors whitespace-nowrap shrink-0">
              Kronik Indonesia 1945
            </span>
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600">
            <button
              onClick={() => onSelectView('timemap')}
              className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 cursor-pointer ${
                activeView === 'timemap' ? 'text-amber-900 font-semibold border-b-2 border-amber-900 pb-0.5' : ''
              }`}
            >
              <Map className="w-4 h-4 text-amber-800" />
              <span>Garis Waktu & Peta</span>
            </button>
            <button
              onClick={() => onSelectView('vertical')}
              className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 cursor-pointer ${
                activeView === 'vertical' ? 'text-amber-900 font-semibold border-b-2 border-amber-900 pb-0.5' : ''
              }`}
            >
              <Clock className="w-4 h-4 text-stone-500" />
              <span>Linimasa Bab</span>
            </button>
            <button
              onClick={() => onSelectView('registry')}
              className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 cursor-pointer ${
                activeView === 'registry' ? 'text-amber-900 font-semibold border-b-2 border-amber-900 pb-0.5' : ''
              }`}
            >
              <Scale className="w-4 h-4 text-stone-500" />
              <span>Buku Putih Regulasi</span>
            </button>
            <button
              onClick={() => onSelectView('comparison')}
              className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 cursor-pointer ${
                activeView === 'comparison' ? 'text-amber-900 font-semibold border-b-2 border-amber-900 pb-0.5' : ''
              }`}
            >
              <BookOpen className="w-4 h-4 text-stone-500" />
              <span>Komparasi Regulasi</span>
            </button>
            <button
              onClick={() => onSelectView('quiz')}
              className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 cursor-pointer ${
                activeView === 'quiz' ? 'text-amber-900 font-semibold border-b-2 border-amber-900 pb-0.5' : ''
              }`}
            >
              <HelpCircle className="w-4 h-4 text-stone-500" />
              <span>Uji Pengetahuan</span>
            </button>
          </nav>

          {/* Zone 3: 1 primary action cluster */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Personal Database Manager Action */}
            <button
              onClick={onOpenDatabaseManager}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-950 bg-amber-100 border border-amber-300 rounded-lg hover:bg-amber-200 transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
              title="Tambah, edit, ekspor atau impor database hukum Anda sendiri"
            >
              <Database className="w-3.5 h-3.5 text-amber-900" />
              <span className="hidden sm:inline">Database Personal</span>
              <span className="sm:hidden">Database</span>
            </button>

            {/* Desktop PC Install Action */}
            <button
              onClick={onOpenDesktopInstall}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-800 bg-white border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
              title="Gunakan sebagai aplikasi Desktop PC secara offline tanpa hosting"
            >
              <Monitor className="w-3.5 h-3.5 text-stone-700" />
              <span className="hidden md:inline">Mode Desktop PC</span>
            </button>

            {/* Bookmarks */}
            <button
              onClick={onOpenSaved}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
              title="Koleksi tersimpan"
            >
              <Bookmark className="w-3.5 h-3.5 text-amber-800" />
              {savedCount > 0 && (
                <span className="font-mono text-xs px-1.5 py-0.2 bg-amber-100 text-amber-900 rounded-md">
                  {savedCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
