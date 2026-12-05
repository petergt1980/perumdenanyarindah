'use client';

import { useState } from 'react';
import { HeartPulse, Baby, ShieldCheck, GraduationCap, Briefcase } from 'lucide-react';

//Data Bantuan Sosial Terverifikasi (Tanpa NIK Publik)
const PENERIMA_BANSOS_CONTOH = [
  { kode: 'KPM-01', nama: 'Siti Marfuah', blok: 'Blok D No. 04', program: 'PKH & BPNT Kemensos', status: 'Tersalurkan' },
  { kode: 'KPM-02', nama: 'Mbah Karto Wijoyo', blok: 'Blok E No. 11', program: 'BLT Dana Desa Denanyar', status: 'Tersalurkan' },
  { kode: 'KPM-03', nama: 'Sri Wahyuni', blok: 'Blok F No. 09', program: 'Bantuan Pangan Beras 10 Kg', status: 'Dijadwalkan' },
];

export default function SosialKesehatanPage() {
  const [cariNama, setCariNama] = useState('');

  const hasilBansos = PENERIMA_BANSOS_CONTOH.filter((p) =>
    p.nama.toLowerCase().includes(cariNama.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Layanan Sosial, Kesehatan & Pendidikan
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Jadwal Posyandu Balita & Lansia, keterbukaan penyaluran Bansos, edukasi pencegahan stunting, serta info beasiswa & lowongan kerja warga.
        </p>
      </div>

      {/* Jadwal Posyandu & Edukasi Stunting */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg">Jadwal Posyandu Rutin </h2>
              <p className="text-xs text-slate-500">Kader PKK RW 07 & Bidan Desa Denanyar</p>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <p className="font-bold text-emerald-800 dark:text-emerald-400">Posyandu Balita & Imunisasi</p>
              <p className="mt-1">Setiap Tanggal 10 • Pukul 08.00 – 10.30 WIB di Balai Warga Blok C</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <p className="font-bold text-amber-700 dark:text-amber-400">Posyandu Lansia & Cek Tensi/Gula Darah</p>
              <p className="mt-1">Setiap Tanggal 15 • Pukul 07.30 – 09.30 WIB (Termasuk Senam Lansia)</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-100 text-amber-800">
              <Baby className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg">Gerakan Cegah Stunting Denanyar</h2>
              <p className="text-xs text-slate-500">Panduan Gizi Seimbang Ibu Hamil & Balita</p>
            </div>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
            <li>Pemberian Makanan Tambahan (PMT) berprotein hewani (telur, ikan lele/patin lokal Jombang) setiap pekan.</li>
            <li>Pemantauan kurva tinggi dan berat badan balita rutin tiap bulan di Posyandu.</li>
            <li>Konsultasi gratis ibu hamil risiko tinggi bersama Puskesmas Jelakombo / Desa Denanyar.</li>
          </ul>
        </div>
      </div>

      {/* Transparansi Penerima Bansos (Tanpa Menampilkan NIK) */}
      <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
              Daftar Penerima Bantuan Sosial
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Demi perlindungan data pribadi, NIK dan nomor KK penerima tidak ditampilkan secara publik.
            </p>
          </div>
          <input
            type="text"
            value={cariNama}
            onChange={(e) => setCariNama(e.target.value)}
            placeholder="Cari nama penerima..."
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-3">Nama Penerima</th>
                <th className="py-3">Blok</th>
                <th className="py-3">Jenis Bantuan</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {hasilBansos.map((item) => (
                <tr key={item.kode}>
                  <td className="py-3.5 font-bold">{item.nama}</td>
                  <td className="py-3.5">{item.blok}</td>
                  <td className="py-3.5">{item.program}</td>
                  <td className="py-3.5">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Info Beasiswa & Bursa Lowongan Kerja */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
          <h3 className="font-extrabold text-lg flex items-center gap-2 text-sky-800 dark:text-sky-400">
            <GraduationCap className="w-5 h-5" /> Info Beasiswa & Pendidikan 
          </h3>
          <p className="text-sm font-bold">Beasiswa Prestasi Pelajar & Mahasiswa Kab. Jombang 2026</p>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Pendaftaran dibuka hingga 20 Desember 2026. Warga yang membutuhkan surat pengantar tidak mampu (SKTM) untuk KIP-Kuliah dapat mengajukan melalui menu Layanan Surat.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
          <h3 className="font-extrabold text-lg flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <Briefcase className="w-5 h-5" /> Bursa Lowongan Kerja Lokal 
          </h3>
          <p className="text-sm font-bold">Staf Administrasi & Gudang — Toko Grosir Denanyar</p>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Diutamakan pemuda/warga berdomisili di Desa Denanyar & Perum Denanyar Indah. Kirim lamaran langsung ke Sekretariat Karang Taruna RW 07.
          </p>
        </div>
      </div>
    </div>
  );
}