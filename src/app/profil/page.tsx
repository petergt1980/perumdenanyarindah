import { Users, CheckCircle2, FileDown, Building2 } from 'lucide-react';

//Struktur Pengurus RW & RT Perum Denanyar Indah
const PENGURUS_CONTOH = [
  { jabatan: 'Ketua RW 07', nama: 'H. Ahmad Fauzi, S.E.', kontak: 'Blok A No. 01' },
  { jabatan: 'Sekretaris RW', nama: 'Budi Santoso, S.Kom.', kontak: 'Blok B No. 14' },
  { jabatan: 'Bendahara RW', nama: 'Drs. H. Sulaiman', kontak: 'Blok C No. 08' },
  { jabatan: 'Ketua RT 01', nama: 'Agus Setiawan', kontak: 'Blok A' },
  { jabatan: 'Ketua RT 02', nama: 'Eko Prasetyo', kontak: 'Blok B' },
  { jabatan: 'Ketua RT 03', nama: 'Slamet Riyadi', kontak: 'Blok C' },
  { jabatan: 'Ketua PKK RW 07', nama: 'Hj. Siti Aminah, S.Pd.', kontak: 'Pokja Kesehatan & Posyandu' },
  { jabatan: 'Ketua Karang Taruna', nama: 'Dimas Pratama', kontak: 'Pemuda & Olahraga' },
];

export default function ProfilPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Informasi Publik Lingkungan
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
          Profil Perum Denanyar Indah
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Wilayah Administratif Desa Denanyar, Kecamatan Jombang, Kabupaten Jombang, Jawa Timur.
        </p>
      </div>

      {/* Sejarah Singkat & Visi Misi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-emerald-800 dark:text-emerald-400">
            <Building2 className="w-5 h-5" />
            Sejarah & Gambaran Wilayah
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            Perum Denanyar Indah merupakan kawasan hunian warga yang terletak strategis di Desa Denanyar, Kecamatan Jombang. Seiring bertambahnya jumlah kepala keluarga, warga membentuk kepengurusan Rukun Warga (RW) dan Rukun Tetangga (RT) untuk mengelola kebersihan, keamanan satu pintu (*one gate system*), fasilitas sosial, serta pelayanan administrasi pengantar ke tingkat Pemerintah Desa Denanyar. <span className="text-amber-600 font-semibold"></span>
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-xl font-bold text-emerald-800 dark:text-emerald-400">
            Visi & Misi Lingkungan
          </h2>
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800">
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase">Visi</p>
            <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">
              &ldquo;Terwujudnya Lingkungan Perum Denanyar Indah yang Guyub Rukun, Aman, Bersih, Transparan, dan Mandiri.&rdquo;
            </p>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
              <span>Mempermudah layanan surat pengantar RT/RW berbasis digital.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
              <span>Transparansi pengelolaan kas warga dan pemeliharaan fasilitas umum.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
              <span>Memperkuat kegiatan sosial PKK, Posyandu, dan Karang Taruna.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Struktur Organisasi Pengurus RW, RT, PKK & Karang Taruna */}
      <section>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Users className="w-6 h-6 text-emerald-700" />
          Struktur Pengurus RW, RT & Lembaga Warga
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PENGURUS_CONTOH.map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <span className="inline-block px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 mb-2">
                {item.jabatan}
              </span>
              <h3 className="font-bold text-slate-900 dark:text-white">{item.nama}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Wilayah: {item.kontak}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Produk Hukum / Tata Tertib Lingkungan & Unduhan */}
      <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
          Tata Tertib Warga & Unduhan Dokumen 
        </h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {[
            { nama: 'Kesepakatan Bersama Tata Tertib Lingkungan & Tamu Wajib Lapor 1x24 Jam', ukuran: 'PDF • 420 KB' },
            { nama: 'SK Susunan Pengurus RW 07 Perum Denanyar Indah Masa Bakti 2025–2028', ukuran: 'PDF • 610 KB' },
            { nama: 'Formulir Kosong Surat Keterangan Domisili / Pengantar RT-RW', ukuran: 'PDF • 215 KB' },
          ].map((dok, i) => (
            <div key={i} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{dok.nama}</p>
                <p className="text-xs text-slate-500">{dok.ukuran}</p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-700 hover:text-white text-sm font-semibold transition w-fit"
              >
                <FileDown className="w-4 h-4" /> Unduh
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}