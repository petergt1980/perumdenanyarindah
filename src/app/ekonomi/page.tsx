'use client';

import { useState } from 'react';
import { Store, MessageCircle, Sprout, Award } from 'lucide-react';

//Katalog UMKM Warga Perum Denanyar Indah
const PRODUK_UMKM_CONTOH = [
  {
    id: 1,
    nama: 'Katering Nasi Kotak & Kue Basah Bu Rina ',
    kategori: 'Kuliner',
    blok: 'Blok B No. 07',
    harga: 'Mulai Rp 15.000 / box',
    wa: '6281234567891',
    deskripsi: 'Menerima pesanan nasi kotak syukuran, pengajian, rapat RT, dan aneka kue jajanan pasar.',
  },
  {
    id: 2,
    nama: 'Servis AC & Perbaikan Elektronik Mas Hendra ',
    kategori: 'Jasa',
    blok: 'Blok D No. 15',
    harga: 'Cuci AC Rp 65.000',
    wa: '6281234567892',
    deskripsi: 'Panggilan cepat khusus warga Perum Denanyar Indah dan Desa Denanyar. Bergaransi.',
  },
  {
    id: 3,
    nama: 'Laundry Kiloan & Setrika Uap Bersih Wangi',
    kategori: 'Jasa',
    blok: 'Blok A No. 21',
    harga: 'Rp 6.000 / kg',
    wa: '6281234567893',
    deskripsi: 'Gratis antar-jemput dalam area perumahan. Paket ekspres 6 jam selesai.',
  },
  {
    id: 4,
    nama: 'Keripik Tempe & Sambel Pecel Khas Jombang',
    kategori: 'Oleh-oleh',
    blok: 'Blok C No. 19',
    harga: 'Rp 18.000 / kemasan',
    wa: '6281234567894',
    deskripsi: 'Produksi rumahan higienis tanpa pengawet, cocok untuk buah tangan tamu luar kota.',
  },
];

export default function EkonomiUmkmPage() {
  const [filter, setFilter] = useState('Semua');

  const produkTampil =
    filter === 'Semua'
      ? PRODUK_UMKM_CONTOH
      : PRODUK_UMKM_CONTOH.filter((p) => p.kategori === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Ekonomi Warga, UMKM & Potensi Lokal
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Belanja dan dukung usaha tetangga sendiri di Perum Denanyar Indah & BUMDes Denanyar.
        </p>
      </div>

      {/* Filter Kategori UMKM */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {['Semua', 'Kuliner', 'Jasa', 'Oleh-oleh'].map((kat) => (
            <button
              key={kat}
              onClick={() => setFilter(kat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                filter === kat
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {/* Katalog UMKM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {produkTampil.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                  {item.kategori}
                </span>
                <span className="text-xs font-semibold text-slate-500">{item.blok}</span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {item.nama}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.deskripsi}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">Estimasi Harga</p>
                <p className="font-extrabold text-emerald-800 dark:text-emerald-400">
                  {item.harga}
                </p>
              </div>
              <a
                href={`https://wa.me/${item.wa}?text=${encodeURIComponent(
                  `Halo, saya warga Perum Denanyar Indah tertarik memesan: ${item.nama}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow"
              >
                <MessageCircle className="w-4 h-4" /> Pesan WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Info BUMDes, Harga Tani/Ternak Jombang & Pelatihan */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-2">
          <h3 className="font-extrabold flex items-center gap-2 text-emerald-800 dark:text-emerald-400">
            <Store className="w-5 h-5" /> Unit Usaha BUMDes Denanyar
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Pengelolaan air bersih lingkungan, bank sampah terpadu, dan penyewaan kios pasar desa Denanyar <span className="text-amber-600 font-semibold"></span>.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-2">
          <h3 className="font-extrabold flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <Sprout className="w-5 h-5" /> Info Harga Tani & Ternak
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Gabah Kering Panen: Rp 6.800/kg • Telur Ayam Ras: Rp 27.500/kg • Beras Medium Jombang: Rp 13.000/kg <span className="text-amber-600 font-semibold"></span>.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-2">
          <h3 className="font-extrabold flex items-center gap-2 text-sky-700 dark:text-sky-400">
            <Award className="w-5 h-5" /> Pelatihan UMKM Warga
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Pelatihan pembuatan Nomor Induk Berusaha (NIB), sertifikasi Halal gratis, dan foto produk memakai HP di Balai Warga.
          </p>
        </div>
      </div>
    </div>
  );
}