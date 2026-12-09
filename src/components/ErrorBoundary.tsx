import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in component tree:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetCache = () => {
    try {
      localStorage.removeItem('kronik_indonesia_database');
    } catch {
      // ignore
    }
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center p-6 text-stone-900 font-sans">
          <div className="max-w-md w-full bg-white border border-stone-200 rounded-2xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-bold font-serif text-stone-900 mb-2">
              Terjadi Kendala Memuat Aplikasi
            </h1>
            <p className="text-sm text-stone-600 mb-6 leading-relaxed">
              Aplikasi mengalami kendala teknis saat memuat tampilan. Anda dapat menyegarkan halaman atau memulihkan data bawaan.
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={this.handleReload}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-red-800 hover:bg-red-900 text-white font-medium text-sm rounded-xl transition-colors shadow-sm"
              >
                <RefreshCw className="w-4 h-4" />
                Segarkan & Muat Ulang Halaman
              </button>
              <button
                onClick={this.handleResetCache}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium text-sm rounded-xl transition-colors"
              >
                <Home className="w-4 h-4" />
                Pulihkan Database ke Versi Bawaan
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
