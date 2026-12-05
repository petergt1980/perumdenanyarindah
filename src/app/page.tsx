'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  FileText,
  Wallet,
  PhoneCall,
  Calendar,
  ArrowRight,
  Users,
  Search,
  MessageSquareWarning,
  MapPin,
  Clock,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useState, useEffect } from 'react';

const DATA_BERITA_CONTOH = [
  {
    id: 1,
    kategori: 'Pengumuman Lingkungan',
    tanggal: '02 Des 2026',
    judul: 'Kerja Bakti Serentak Pembersihan Saluran Air Blok A hingga D',
    ringkasan:
      'Menghadapi puncak musim hujan di wilayah Jombang, pengurus mengajak seluruh kepala keluarga berpartisipasi membersihkan saluran drainase utama pada Minggu pagi pukul 06.30 WIB.',
    utama: true,
  },
  {
    id: 2,
    kategori: 'Infrastruktur',
    tanggal: '28 Nov 2026',
    judul: 'Pemasangan 12 Titik Lampu PJU Tenaga Surya Tahap II Selesai ',
    ringkasan:
      'Penerangan jalan baru kini aktif menerangi akses gerbang timur dan area taman bermain anak.',
    utama: false,
  },
  {
    id: 3,
    kategori: 'Kesehatan & PKK',
    tanggal: '10 Des 2026',
    judul: 'Jadwal Posyandu Balita & Pemeriksaan Tensi Lansia Bulan Desember ',
    ringkasan:
      'Dilaksanakan di Balai Warga Blok C mulai pukul 08.00 WIB beserta pemberian makanan tambahan.',
    utama: false,
  },
];

export default function HomePage() {
  const { t } = useApp();
  const router = useRouter();
  const [tiketCepat, setTiketCepat] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // State data dinamis dari Panel Admin
  const [profil, setProfil] = useState({
    nama_wilayah: 'RW 07 Perum Denanyar Indah',
    nama_ketua_rw: 'H. Ahmad Fauzi, S.E.',
    sambutan_ketua:
      'Assalamu’alaikum Wr. Wb. Portal warga ini kami hadirkan agar pelayanan surat pengantar RT/RW menjadi lebih cepat tanpa harus menunggu lama, sekaligus menjadi sarana keterbukaan laporan kas dan pembangunan di lingkungan Perum Denanyar Indah, Desa Denanyar.',
    jam_layanan: '08.00 – 15.00 WIB',
    no_darurat: '0857-0000-1111',
    foto_ketua_url: '',
    hero_image_url: '',
  });

  useEffect(() => {
    fetch('/api/admin/pengaturan')
      .then((r) => r.json())
      .then((d) => {
        if (d && d.nama_wilayah) {
          setProfil((prev) => ({
            ...prev,
            ...d,
            sambutan_ketua: d.sambutan_ketua || prev.sambutan_ketua,
          }));
        }
      })
      .catch(() => {});
  }, []);

  const handleCekTiketCepat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tiketCepat.trim()) return;
    router.push(`/layanan/lacak?tiket=${encodeURIComponent(tiketCepat.trim().toUpperCase())}`);
  };

  const beritaUtama = DATA_BERITA_CONTOH[0];
  const beritaLainnya = DATA_BERITA_CONTOH.slice(1).filter(
    (b) =>
      b.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.ringkasan.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-12">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0E1412]">
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#047857 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Kolom Kiri */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 text-xs font-bold">
                <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                <span>Desa Denanyar, Kec. Jombang, Kab. Jombang</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                {t.heroTitle}
              </h1>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                {t.heroDesc}
              </p>

              {/* CTA Utama */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/layanan/surat"
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-950/15 transition"
                >
                  <FileText className="w-5 h-5 text-amber-300" />
                  <span>{t.btnSurat}</span>
                </Link>
                <Link
                  href="/transparansi"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm sm:text-base transition"
                >
                  <span>{t.btnTransparansi}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Widget Lacak Tiket Cepat */}
              <form onSubmit={handleCekTiketCepat} className="pt-3 max-w-lg">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Sudah mengajukan surat? Lacak status tiket Anda:
                </label>
                <div className="flex items-center bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-2xl p-1.5 focus-within:ring-2 focus-within:ring-emerald-700">
                  <input
                    type="text"
                    value={tiketCepat}
                    onChange={(e) => setTiketCepat(e.target.value)}
                    placeholder="Ketik kode tiket (misal: SRT-202612-8492)"
                    className="flex-1 bg-transparent px-3.5 py-2 text-sm font-mono focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shrink-0"
                  >
                    Lacak Tiket
                  </button>
                </div>
              </form>
            </div>

            {/* Kolom Kanan: Kartu Visual / Foto Banner dari Admin */}
            <div className="lg:col-span-5">
              <div className="bg-emerald-950 text-white rounded-3xl p-7 sm:p-8 shadow-2xl relative overflow-hidden border border-emerald-800">
                {profil.hero_image_url && (
                  <img
                    src={profil.hero_image_url}
                    alt="Foto Wilayah"
                    className="w-full h-40 object-cover rounded-2xl mb-5 border border-emerald-800"
                  />
                )}

                <div className="flex items-center justify-between pb-5 border-b border-emerald-800/80">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-emerald-300 font-bold">
                      Papan Informasi Digital
                    </p>
                    <h2 className="text-xl font-extrabold mt-0.5">{profil.nama_wilayah}</h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-900 border border-emerald-700 text-amber-300 text-xs font-bold">
                    2026
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 my-6">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-xs text-emerald-200">Cakupan Wilayah</p>
                    <p className="text-2xl sm:text-3xl font-extrabold mt-1">8 RT</p>
                    <p className="text-[11px] text-emerald-300/80 mt-1">Blok A sampai Blok H</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-xs text-emerald-200">Warga Terdaftar</p>
                    <p className="text-2xl sm:text-3xl font-extrabold mt-1">342 KK</p>
                    <p className="text-[11px] text-emerald-300/80 mt-1">1.176 Jiwa</p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-900 border border-emerald-700/70 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-emerald-200">Saldo Kas Lingkungan Aktif</p>
                    <p className="text-2xl font-extrabold text-amber-300 mt-0.5">
                      Rp 48.500.000
                    </p>
                  </div>
                  <Link
                    href="/transparansi"
                    className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition"
                    title="Lihat rincian kas"
                  >
                    <ArrowRight className="w-5 h-5 text-white" />
                  </Link>
                </div>

                <div className="mt-5 pt-4 border-t border-emerald-800/80 flex items-center justify-between text-xs text-emerald-200">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-300" />
                    {profil.jam_layanan}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-300 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Online 24 Jam
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MENU LAYANAN MANDIRI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
              Akses Mandiri Warga
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              {t.quickServices}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              href: '/layanan/surat',
              title: 'Surat Pengantar RT/RW',
              desc: 'Ajukan surat domisili, SKTM, usaha, atau pengantar KTP/KK secara online.',
              icon: FileText,
              accent: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
            },
            {
              href: '/layanan/pengaduan',
              title: 'Lapor & Aspirasi Warga',
              desc: 'Sampaikan keluhan lampu PJU, saluran air, atau usulan perbaikan lingkungan.',
              icon: MessageSquareWarning,
              accent: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
            },
            {
              href: '/transparansi',
              title: 'Laporan Kas & Proyek',
              desc: 'Pantau pemasukan iuran, pengeluaran rutin, dan progres pembangunan fisik.',
              icon: Wallet,
              accent: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300',
            },
            {
              href: '/data-peta',
              title: 'Statistik & Peta Wilayah',
              desc: 'Lihat demografi warga, lokasi fasilitas umum, dan titik kumpul evakuasi.',
              icon: Users,
              accent: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                href={item.href}
                className="group bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/90 dark:border-slate-800 hover:border-emerald-700 dark:hover:border-emerald-500 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl ${item.accent} flex items-center justify-center mb-5`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-800 dark:text-emerald-400">
                  <span>Buka Layanan</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SAMBUTAN KETUA RW (Foto & Nama Dinamis dari Admin) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-7 sm:p-10 border border-slate-200/90 dark:border-slate-800 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex flex-col items-center text-center">
            {profil.foto_ketua_url ? (
              <img
                src={profil.foto_ketua_url}
                alt={profil.nama_ketua_rw}
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl object-cover shadow-lg border-2 border-emerald-700"
              />
            ) : (
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-amber-300 flex flex-col items-center justify-center p-4 shadow-lg">
                <Sparkles className="w-8 h-8 mb-2 opacity-80" />
                <span className="text-xs font-bold tracking-wide">FOTO KETUA RW</span>
                <span className="text-[10px] text-emerald-200 mt-1">[Unggah di Admin]</span>
              </div>
            )}
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white mt-4">
              {profil.nama_ketua_rw}
            </h3>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Ketua {profil.nama_wilayah}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block px-3 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 text-xs font-bold">
              {t.sambutanTitle}
            </span>
            <blockquote className="text-lg sm:text-xl font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
              &ldquo;{profil.sambutan_ketua}&rdquo;
            </blockquote>
            <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-500">
              <span>• Transparansi Kas Bulanan</span>
              <span>• Pelayanan Ramah Lansia</span>
              <span>• Keamanan Lingkungan Terpadu</span>
            </div>
          </div>
        </div>
      </section>

      {/* KABAR LINGKUNGAN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
              Warta & Agenda Warga
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              {t.latestNews}
            </h2>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kabar atau jadwal kegiatan..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <article className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-7 sm:p-8 border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-emerald-900 text-white font-bold">
                  {beritaUtama.kategori}
                </span>
                <span className="text-slate-500 flex items-center gap-1 font-medium">
                  <Calendar className="w-3.5 h-3.5" /> {beritaUtama.tanggal}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                {beritaUtama.judul}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {beritaUtama.ringkasan}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 font-bold text-sm text-emerald-800 dark:text-emerald-400 hover:underline"
              >
                Baca pengumuman selengkapnya <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>

          <div className="lg:col-span-5 space-y-5">
            {beritaLainnya.map((item) => (
              <article
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 font-bold">
                    {item.kategori}
                  </span>
                  <span className="text-slate-500">{item.tanggal}</span>
                </div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white leading-snug">
                  {item.judul}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.ringkasan}
                </p>
              </article>
            ))}

            {/* Kartu Panggilan Darurat Dinamis dari Admin */}
            <div className="p-5 rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase text-rose-700 dark:text-rose-400">
                  Keamanan & Darurat 24 Jam
                </p>
                <p className="font-extrabold text-slate-900 dark:text-white text-base mt-0.5">
                  Pos Satpam ({profil.no_darurat})
                </p>
              </div>
              <a
                href={`tel:${profil.no_darurat.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shrink-0 shadow"
              >
                <PhoneCall className="w-4 h-4" /> Panggil
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}