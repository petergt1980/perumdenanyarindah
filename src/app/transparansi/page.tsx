import { Wallet, TrendingUp, Hammer } from 'lucide-react';

//Laporan Kas & Anggaran Lingkungan
const ANGGARAN_CONTOH = [
  { bidang: 'Iuran Kebersihan & Pengangkutan Sampah', anggaran: 36000000, realisasi: 33000000 },
  { bidang: 'Honorarium & Operasional Keamanan (Satpam)', anggaran: 60000000, realisasi: 55000000 },
  { bidang: 'Pemeliharaan Penerangan Jalan (PJU) & Taman', anggaran: 15000000, realisasi: 12750000 },
  { bidang: 'Kegiatan Sosial, PKK, Posyandu & Karang Taruna', anggaran: 12000000, realisasi: 9600000 },
];

const PROYEK_CONTOH = [
  {
    nama: 'Pavingisasi Jalan Lingkungan Blok C2 - C4',
    anggaran: 'Rp 24.500.000',
    sumber: 'Swadaya Warga & Bantuan Desa Denanyar',
    progres: 100,
    status: 'Selesai',
  },
  {
    nama: 'Perbaikan Pos Keamanan & Pemasangan CCTV Gerbang Utama',
    anggaran: 'Rp 14.000.000',
    sumber: 'Kas RW 07',
    progres: 75,
    status: 'Dalam Pengerjaan',
  },
];

const formatRupiah = (angka: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(angka);

export default function TransparansiPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Keterbukaan Informasi Keuangan
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
          Transparansi Anggaran & Pembangunan
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Laporan realisasi pengelolaan dana lingkungan dan progres pekerjaan fisik di Perum Denanyar Indah Tahun 2026 <span className="text-amber-600 font-semibold"></span>.
        </p>
      </div>

      {/* Ringkasan Kartu Keuangan */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-700 text-white p-6 rounded-2xl shadow">
          <p className="text-sm text-emerald-100 flex items-center gap-2">
            <Wallet className="w-4 h-4" /> Total Penerimaan (2026)
          </p>
          <p className="text-3xl font-extrabold mt-2">Rp 158.850.000</p>
          <p className="text-xs text-emerald-200 mt-1">Iuran Warga, Kas Awal & Bantuan Desa</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-sm text-slate-500 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-600" /> Total Realisasi Pengeluaran
          </p>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">Rp 110.350.000</p>
          <p className="text-xs text-slate-500 mt-1">Serapan anggaran 89,7%</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-sm text-slate-500">Saldo Kas Saat Ini</p>
          <p className="text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 mt-2">Rp 48.500.000</p>
          <p className="text-xs text-slate-500 mt-1">Tersimpan di Rekening Bersama RW</p>
        </div>
      </div>

      {/* Tabel & Grafik Batang Sederhana (Ringan Tanpa Library Berat) */}
      <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Rincian Realisasi Belanja Lingkungan
        </h2>
        <div className="space-y-5">
          {ANGGARAN_CONTOH.map((item, idx) => {
            const persen = Math.round((item.realisasi / item.anggaran) * 100);
            return (
              <div key={idx} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:justify-between text-sm font-semibold">
                  <span className="text-slate-800 dark:text-slate-200">{item.bidang}</span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {formatRupiah(item.realisasi)} / {formatRupiah(item.anggaran)} ({persen}%)
                  </span>
                </div>
                <div className="w-full h-3.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full"
                    style={{ width: `${persen}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Progres Pembangunan Fisik */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Hammer className="w-6 h-6 text-amber-600" />
          Progres Pembangunan & Perbaikan Fasilitas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROYEK_CONTOH.map((p, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                  {p.status}
                </span>
                <span className="font-bold text-emerald-700">{p.progres}%</span>
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">{p.nama}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Anggaran: <strong>{p.anggaran}</strong> • Sumber: {p.sumber}
              </p>
              <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: `${p.progres}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}