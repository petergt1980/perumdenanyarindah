import { PhoneCall, ShieldAlert, CloudRain, Compass } from 'lucide-react';

const NOMOR_DARURAT = [
  { nama: 'Pos Keamanan Gerbang Utama (24 Jam)', nomor: '085700001111', ket: 'Satpam Perum Denanyar Indah ' },
  { nama: 'Polsek Jombang Kota', nomor: '0321861110', ket: 'Gangguan keamanan & tindak kriminal' },
  { nama: 'Pemadam Kebakaran (Damkar) Jombang', nomor: '0321861113', ket: 'Kebakaran & evakuasi hewan berbahaya' },
  { nama: 'RSUD Kabupaten Jombang / IGD', nomor: '0321863502', ket: 'Gawat darurat medis & ambulans' },
  { nama: 'BPBD Kabupaten Jombang', nomor: '0321866669', ket: 'Banjir, angin kencang & bencana alam' },
];

const JADWAL_RONDA_CONTOH = [
  { hari: 'Senin & Kamis', regu: 'Regu Blok A & B (Koordinator: Pak Agus)' },
  { hari: 'Selasa & Jumat', regu: 'Regu Blok C & D (Koordinator: Pak Slamet)' },
  { hari: 'Rabu & Sabtu', regu: 'Regu Blok E & F (Koordinator: Pak Eko)' },
  { hari: 'Minggu Malam', regu: 'Piketan Satpam & Karang Taruna' },
];

export default function KeamananDaruratPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-rose-700 dark:text-rose-400 flex items-center gap-3">
          <ShieldAlert className="w-8 h-8" />
          Pusat Keamanan & Tanggap Darurat
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Tekan tombol panggil hijau untuk langsung terhubung ke petugas keamanan atau layanan darurat Kabupaten Jombang.
        </p>
      </div>

      {/* Tombol Panggil Cepat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {NOMOR_DARURAT.map((item, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shadow-sm"
          >
            <div>
              <h2 className="font-extrabold text-slate-900 dark:text-white">{item.nama}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{item.ket}</p>
              <p className="font-mono font-bold text-rose-600 text-sm mt-1">{item.nomor}</p>
            </div>
            <a
              href={`tel:${item.nomor}`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shrink-0 shadow"
            >
              <PhoneCall className="w-4 h-4" /> Panggil
            </a>
          </div>
        ))}
      </div>

      {/* Jadwal Ronda, Jalur Evakuasi & Cuaca */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="font-extrabold text-lg">Jadwal Ronda & Siskamling Warga </h3>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
            {JADWAL_RONDA_CONTOH.map((r, i) => (
              <div key={i} className="py-3 flex justify-between gap-2">
                <span className="font-bold text-emerald-800 dark:text-emerald-400">{r.hari}</span>
                <span className="text-slate-600 dark:text-slate-300">{r.regu}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="bg-amber-50 dark:bg-amber-950/40 p-6 rounded-3xl border border-amber-200 dark:border-amber-900 space-y-2">
            <h3 className="font-extrabold text-amber-900 dark:text-amber-300 flex items-center gap-2">
              <Compass className="w-5 h-5" /> Jalur Evakuasi & Titik Kumpul
            </h3>
            <p className="text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
              Apabila terjadi gempa bumi atau keadaan darurat, warga diarahkan menuju area terbuka di <strong>Lapangan Serbaguna Blok A Selatan</strong> atau <strong>Halaman Balai Warga Blok C</strong>.
            </p>
          </div>

          <div className="bg-sky-50 dark:bg-sky-950/40 p-6 rounded-3xl border border-sky-200 dark:border-sky-900 space-y-2">
            <h3 className="font-extrabold text-sky-900 dark:text-sky-300 flex items-center gap-2">
              <CloudRain className="w-5 h-5" /> Informasi Cuaca Wilayah Jombang
            </h3>
            <p className="text-sm text-sky-950 dark:text-sky-200 leading-relaxed">
              Waspada hujan lebat disertai angin kencang pada sore hingga malam hari. Pastikan saluran air di depan rumah bebas dari tumpukan sampah daun.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}