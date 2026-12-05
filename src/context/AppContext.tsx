'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'id' | 'jv' | 'en';

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  largeText: boolean;
  setLargeText: (val: boolean) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  t: Record<string, string>;
}

const dictionary: Record<Language, Record<string, string>> = {
  id: {
    siteTitle: 'Perum Denanyar Indah',
    subTitle: 'Desa Denanyar, Kec. Jombang, Kab. Jombang',
    navHome: 'Beranda',
    navProfile: 'Informasi Publik',
    navTransparency: 'Transparansi',
    navContact: 'Kontak',
    navAdmin: 'Admin',
    heroBadge: 'Portal Resmi Warga RT & RW',
    heroTitle: 'Guyub Rukun, Transparan, dan Melayani Warga',
    heroDesc: 'Pusat informasi kegiatan lingkungan, pengajuan surat pengantar RT/RW online, serta laporan transparansi kas dan pembangunan Perum Denanyar Indah.',
    btnSurat: 'Ajukan Surat Pengantar',
    btnTransparansi: 'Lihat Kas & Pembangunan',
    quickServices: 'Layanan Cepat Warga',
    sambutanTitle: 'Sambutan Ketua RW',
    latestNews: 'Berita & Pengumuman Terbaru',
    textNormal: 'Teks Normal',
    textLarge: 'Teks Besar (Lansia)',
    sharePage: 'Bagikan Halaman',
  },
  jv: {
    siteTitle: 'Perum Denanyar Indah',
    subTitle: 'Desa Denanyar, Kec. Jombang, Kab. Jombang',
    navHome: 'Ngarep',
    navProfile: 'Profil Lingkungan',
    navTransparency: 'Transparansi Kas',
    navContact: 'Kontak',
    navAdmin: 'Admin',
    heroBadge: 'Portal Resmi Warga RT & RW',
    heroTitle: 'Guyub Rukun, Transparan, lan Ngladosi Warga',
    heroDesc: 'Pusat informasi kegiatan warga, damel surat pengantar RT/RW online, saha laporan transparansi kas lan pembangunan Perum Denanyar Indah.',
    btnSurat: 'Damel Surat Pengantar',
    btnTransparansi: 'Pirsani Kas & Pembangunan',
    quickServices: 'Layanan Cepet Warga',
    sambutanTitle: 'Atur Pambagyaharja Ketua RW',
    latestNews: 'Warta & Pengumuman Anyar',
    textNormal: 'Tulisan Biasa',
    textLarge: 'Tulisan Ageng (Lansia)',
    sharePage: 'Bagikaken Kaca',
  },
  en: {
    siteTitle: 'Perum Denanyar Indah',
    subTitle: 'Denanyar Village, Jombang District, Jombang Regency',
    navHome: 'Home',
    navProfile: 'Public Info',
    navTransparency: 'Transparency',
    navContact: 'Contact',
    navAdmin: 'Admin',
    heroBadge: 'Official Neighborhood Portal (RT/RW)',
    heroTitle: 'Harmonious, Transparent, and Serving Residents',
    heroDesc: 'Information hub for neighborhood activities, online RT/RW introductory letters, and financial & infrastructure transparency of Perum Denanyar Indah.',
    btnSurat: 'Request Official Letter',
    btnTransparansi: 'View Budget & Projects',
    quickServices: 'Quick Resident Services',
    sambutanTitle: 'Welcome Message from RW Head',
    latestNews: 'Latest News & Announcements',
    textNormal: 'Normal Text',
    textLarge: 'Large Text (Senior)',
    sharePage: 'Share Page',
  },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('id');
  const [largeText, setLargeText] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  useEffect(() => {
    const html = document.documentElement;
    if (largeText) {
      html.style.fontSize = '19px'; // Memperbesar seluruh skala rem Tailwind secara proporsional
    } else {
      html.style.fontSize = '16px';
    }
  }, [largeText]);

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        largeText,
        setLargeText,
        darkMode,
        setDarkMode,
        t: dictionary[lang],
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp harus digunakan di dalam AppProvider');
  return context;
}