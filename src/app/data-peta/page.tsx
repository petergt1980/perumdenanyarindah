import { BarChart3, MapPin, Award, ShieldAlert } from 'lucide-react';

//Statistik Demografi Agregat (Tanpa NIK / Nama Pribadi)
const STATISTIK_USIA = [
  { label: 'Balita & Anak (0–11 Tahun)', jumlah: 185, persen: 16 },
  { label: 'Remaja & Pelajar (12–21 Tahun)', jumlah: 210, persen: 18 },
  { label: 'Usia Produktif (22–59 Tahun)', jumlah: 625, persen: 53 },
  { label: 'Lansia (60+ Tahun)', jumlah: 156, persen: 13 },
];

const FASILITAS_WILAYAH = [
  { nama: 'Balai Warga & Sekretariat RW 07', blok: 'Blok C Tengah', jenis: 'Pusat Layanan & Posyandu' },
  { nama: 'Masjid Al-Ikhlas Perum Denanyar Indah', blok: 'Blok B Utama', jenis: 'Sarana Ibadah' },
  { nama: 'Lapangan Serbaguna & Titik Kumpul Evakuasi', blok: 'Blok A Selatan', jenis: 'Fasilitas Umum & Evakuasi' },
  { nama: 'Pos Keamanan Utama (One Gate System)', blok: 'Gerbang Barat', jenis: 'Keamanan 24 Jam' },
];

export default function DataPetaPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Data Kependudukan & Peta Wilayah
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Data agregat demografi warga dan pemetaan fasilitas umum Perum Denanyar Indah, Desa Denanyar, Kec. Jombang <span className="text-amber-600 font-semibold"></span>.
        </p>
      </div>

      {/* Ringkasan Angka */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500">Total Penduduk</p>
          <p className="text-3xl font-extrabold text-emerald-700 mt-1">1.176 Jiwa</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500">Kepala Keluarga</p>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">342 KK</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500">Laki-laki / Perempuan</p>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-2">582 / 594</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-500" /> Skor SDGs Desa Denanyar
          </p>
          <p className="text-3xl font-extrabold text-amber-600 mt-1">78,4</p>
        </div>
      </div>

      {/* Grafik Komposisi Usia */}
      <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-emerald-700" />
          Komposisi Penduduk Berdasarkan Kelompok Usia
        </h2>
        <div className="space-y-4">
          {STATISTIK_USIA.map((item, i) => (
            <div key={i} className="space-y-1">
              <div className="flex justify-between text-sm font-semibold">
                <span>{item.label}</span>
                <span>{item.jumlah} Jiwa ({item.persen}%)</span>
              </div>
              <div className="w-full h-3.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${item.persen}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Peta Wilayah Perum Denanyar Indah, Jombang */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="text-xl font-bold flex items-center gap-2 px-2 pt-1">
            <MapPin className="w-5 h-5 text-rose-600" />
            Peta Lokasi Perum Denanyar Indah, Jombang
          </h2>
          <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
            <iframe
              title="Peta Perum Denanyar Indah Jombang"
              width="100%"
              height="100%"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=112.2120%2C-7.5350%2C112.2350%2C-7.5180&layer=mapnik&marker=-7.5265%2C112.2235"
            />
          </div>
          <p className="text-xs text-slate-500 px-2">
            Batas Wilayah: Utara (Jl. Raya Denanyar), Selatan (Persawahan Desa Denanyar), Barat (Sungai/Saluran Irigasi), Timur (Pemukiman Warga Denanyar).
          </p>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-600" />
            Fasilitas Umum & Titik Kumpul
          </h3>
          <div className="space-y-3">
            {FASILITAS_WILAYAH.map((f, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                <span className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                  {f.jenis}
                </span>
                <p className="font-bold text-slate-900 dark:text-white text-sm">{f.nama}</p>
                <p className="text-xs text-slate-500">Lokasi: {f.blok}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}