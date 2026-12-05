'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Menu, X, ArrowUpRight, Landmark } from 'lucide-react';

export default function Navbar() {
  const { t } = useApp();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [namaWilayah, setNamaWilayah] = useState<string>('');

  useEffect(() => {
    fetch('/api/admin/pengaturan')
      .then((r) => r.json())
      .then((d) => {
        if (d?.logo_url) setLogoUrl(d.logo_url);
        if (d?.nama_wilayah) setNamaWilayah(d.nama_wilayah);
      })
      .catch(() => {});
  }, []);

  const navItems = [
    { href: '/', label: t.navHome },
    { href: '/profil', label: t.navProfile },
    { href: '/layanan/surat', label: 'Layanan Surat' },
    { href: '/layanan/fasilitas', label: 'Fasilitas' },
    { href: '/transparansi', label: t.navTransparency },
    { href: '/sosial-kesehatan', label: 'Sosial' },
    { href: '/ekonomi', label: 'UMKM' },
    { href: '/darurat', label: 'Darurat' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-[#0B0F0E]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Identitas Wilayah & Logo Dinamis dari Admin */}
        <Link href="/" className="flex items-center gap-3.5 group">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt="Logo Wilayah"
              className="w-11 h-11 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shadow-sm group-hover:scale-105 transition"
            />
          ) : (
            <div className="w-11 h-11 rounded-2xl bg-emerald-900 dark:bg-emerald-800 text-amber-300 flex items-center justify-center shadow-sm group-hover:scale-105 transition">
              <Landmark className="w-5 h-5" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
                {namaWilayah || t.siteTitle}
              </span>
              <span className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                RW 07
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Desa Denanyar • Kec. Jombang
            </p>
          </div>
        </Link>

        {/* Navigasi Desktop */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/90 p-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-800">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold transition ${
                  active
                    ? 'bg-white dark:bg-slate-800 text-emerald-900 dark:text-emerald-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Tombol Admin */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-700 hover:bg-emerald-900 text-white font-semibold text-sm transition shadow-sm"
          >
            <span>Portal Pengurus</span>
            <ArrowUpRight className="w-4 h-4 text-amber-300" />
          </Link>
        </div>

        {/* Tombol Mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {open && (
        <div className="lg:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 py-5 space-y-1.5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block py-3 px-4 rounded-xl font-bold text-base ${
                pathname === item.href
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                  : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/admin/login"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-900 text-white font-bold mt-3"
          >
            Masuk Panel Pengurus
          </Link>
        </div>
      )}
    </header>
  );
}