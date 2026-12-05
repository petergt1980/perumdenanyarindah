import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-white font-bold text-lg mb-2">
            Perum Denanyar Indah
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Lingkungan RW 07, Desa Denanyar, Kecamatan Jombang, Kabupaten Jombang, Jawa Timur 61416.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Tautan Cepat</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/profil" className="hover:text-emerald-400">Struktur Pengurus RW & RT</Link></li>
            <li><Link href="/transparansi" className="hover:text-emerald-400">Laporan Kas & Pembangunan</Link></li>
            <li><Link href="/kontak" className="hover:text-emerald-400">Kontak & Jam Layanan</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Sekretariat Warga</h3>
          <p className="text-sm text-slate-400">Balai Warga Blok C, Perum Denanyar Indah</p>
          <p className="text-sm text-slate-400 mt-1">WhatsApp Admin: 0812-3456-7890</p>
          <p className="text-sm text-slate-400 mt-1">Jam Layanan: 08.00 - 15.00 WIB</p>
        </div>
      </div>
      <div className="bg-slate-950 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Pengurus Warga Perum Denanyar Indah, Jombang.
      </div>
    </footer>
  );
}