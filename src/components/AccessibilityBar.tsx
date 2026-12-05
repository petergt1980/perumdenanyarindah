'use client';

import { useApp, Language } from '@/context/AppContext';
import { Sun, Moon, Type, Globe, Share2 } from 'lucide-react';

export default function AccessibilityBar() {
  const { lang, setLang, largeText, setLargeText, darkMode, setDarkMode, t } = useApp();

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      if (navigator.share) {
        navigator.share({
          title: 'Portal Perum Denanyar Indah',
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Tautan halaman berhasil disalin!');
      }
    }
  };

  return (
    <div className="bg-emerald-900 text-white text-xs sm:text-sm py-2 px-4 border-b border-emerald-800">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium text-emerald-100 hidden md:inline">
          📍 {t.subTitle}
        </span>

        <div className="flex flex-wrap items-center gap-2 ml-auto">
          {/* Tombol Mode Teks Besar untuk Lansia */}
          <button
            onClick={() => setLargeText(!largeText)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-semibold transition ${
              largeText
                ? 'bg-amber-500 text-slate-950'
                : 'bg-emerald-800 hover:bg-emerald-700 text-white'
            }`}
            title="Perbesar ukuran huruf untuk kenyamanan membaca"
          >
            <Type className="w-4 h-4" />
            <span>{largeText ? t.textLarge : t.textNormal}</span>
          </button>

          {/* Pilihan Bahasa: ID / JV / EN */}
          <div className="flex items-center gap-1 bg-emerald-800 px-2 py-1 rounded-md">
            <Globe className="w-3.5 h-3.5 text-amber-300" />
            <select
              aria-label="Pilih Bahasa"
              value={lang}
              onChange={(e) => setLang(e.target.value as Language)}
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
            >
              <option value="id" className="text-slate-900">ID - Indonesia</option>
              <option value="jv" className="text-slate-900">JV - Basa Jawa</option>
              <option value="en" className="text-slate-900">EN - English</option>
            </select>
          </div>

          {/* Mode Gelap */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-1.5 rounded-md bg-emerald-800 hover:bg-emerald-700"
            aria-label="Ganti Mode Gelap/Terang"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Tombol Bagikan */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-800 hover:bg-emerald-700"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.sharePage}</span>
          </button>
        </div>
      </div>
    </div>
  );
}