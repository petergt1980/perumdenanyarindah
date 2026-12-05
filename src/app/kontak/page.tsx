'use client';

import { useState, useEffect } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageSquare,
  HelpCircle,
  Vote,
  Star,
  CheckCircle2,
} from 'lucide-react';

export default function KontakPage() {
  const [rekapPolling, setRekapPolling] = useState<Record<string, number>>({});
  const [totalVote, setTotalVote] = useState(0);
  const [pilihanVote, setPilihanVote] = useState('Perbaikan Saluran Air & Drainase');
  const [sudahVote, setSudahVote] = useState(false);

  const [ratingSurvei, setRatingSurvei] = useState('Sangat Puas');
  const [saranSurvei, setSaranSurvei] = useState('');
  const [sudahSurvei, setSudahSurvei] = useState(false);

  const loadPolling = async () => {
    const res = await fetch('/api/interaksi');
    if (res.ok) {
      const data = await res.json();
      setRekapPolling(data.rekap || {});
      setTotalVote(data.total || 0);
    }
  };

  useEffect(() => {
    loadPolling();
  }, []);

  const kirimVote = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/interaksi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipe: 'polling', pilihan_atau_nilai: pilihanVote }),
    });
    if (res.ok) {
      setSudahVote(true);
      loadPolling();
    }
  };

  const kirimSurvei = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/interaksi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tipe: 'survei',
        pilihan_atau_nilai: ratingSurvei,
        komentar: saranSurvei,
      }),
    });
    if (res.ok) {
      setSudahSurvei(true);
      setSaranSurvei('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Kontak, Interaksi & Survei Warga
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Hubungi pengurus RT/RW Perum Denanyar Indah, ikuti jajak pendapat pembangunan, atau beri penilaian layanan.
        </p>
      </div>

      {/* Bagian 1: Kontak Sekretariat & FAQ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-white">Alamat Balai Warga</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Perum Denanyar Indah Blok C, Desa Denanyar, Kec. Jombang, Kabupaten Jombang, Jawa Timur 61416
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-amber-100 text-amber-800">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-white">Jam Pelayanan Sekretariat</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Senin – Sabtu: 08.00 – 15.00 WIB<br />
                Layanan Malam Pengurus: 19.30 – 21.00 WIB
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-sky-100 text-sky-800">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-white">Kontak Cepat</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                WhatsApp Sekretariat: 0812-3456-7890<br />
                Pos Keamanan 24 Jam: 0857-0000-1111
              </p>
              <a
                href="https://wa.me/6281234567890?text=Assalamualaikum%20Pengurus%20Perum%20Denanyar%20Indah"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-bold"
              >
                <MessageSquare className="w-4 h-4" /> Chat WhatsApp Sekretariat
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-700" />
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <div className="space-y-4 text-sm">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <p className="font-bold">Apa syarat mengurus Surat Pengantar RT/RW?</p>
              <p className="text-slate-600 dark:text-slate-300 mt-1">
                Cukup isi formulir di menu Layanan Surat, lalu tunjukkan fotokopi KTP & KK saat mengambil surat di Balai Warga.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <p className="font-bold">Bagaimana aturan tamu wajib lapor?</p>
              <p className="text-slate-600 dark:text-slate-300 mt-1">
                Tamu yang menginap lebih dari 1x24 jam wajib dilaporkan tuan rumah kepada Ketua RT atau Pos Keamanan gerbang utama.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bagian 2: Jajak Pendapat (Polling) & Survei Kepuasan Masyarakat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Jajak Pendapat Warga */}
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <Vote className="w-6 h-6 text-emerald-700" />
            Jajak Pendapat Prioritas Lingkungan 2027
          </h2>

          {sudahVote ? (
            <div className="space-y-3">
              <p className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Terima kasih, suara Anda telah tercatat ({totalVote} suara):
              </p>
              {Object.entries(rekapPolling).map(([opsi, jumlah]) => {
                const persen = totalVote > 0 ? Math.round((jumlah / totalVote) * 100) : 0;
                return (
                  <div key={opsi} className="space-y-1 text-sm">
                    <div className="flex justify-between font-semibold">
                      <span>{opsi}</span>
                      <span>{persen}% ({jumlah})</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-700" style={{ width: `${persen}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <form onSubmit={kirimVote} className="space-y-3">
              {[
                'Perbaikan Saluran Air & Drainase',
                'Penambahan CCTV & Lampu PJU',
                'Pembangunan Taman Bermain Anak',
              ].map((opsi) => (
                <label
                  key={opsi}
                  className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-emerald-700"
                >
                  <input
                    type="radio"
                    name="polling"
                    checked={pilihanVote === opsi}
                    onChange={() => setPilihanVote(opsi)}
                    className="w-4 h-4 accent-emerald-700"
                  />
                  <span className="text-sm font-semibold">{opsi}</span>
                </label>
              ))}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm"
              >
                Kirim Pilihan Saya
              </button>
            </form>
          )}
        </div>

        {/* Survei Kepuasan Pelayanan */}
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <Star className="w-6 h-6 text-amber-500" />
            Survei Kepuasan Pelayanan Pengurus
          </h2>

          {sudahSurvei ? (
            <div className="p-5 rounded-2xl bg-emerald-50 text-emerald-900 border border-emerald-200 text-sm font-semibold">
              Terima kasih atas penilaian dan masukan Anda demi peningkatan pelayanan Perum Denanyar Indah!
            </div>
          ) : (
            <form onSubmit={kirimSurvei} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                  Tingkat Kepuasan Anda
                </label>
                <select
                  value={ratingSurvei}
                  onChange={(e) => setRatingSurvei(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-semibold text-sm"
                >
                  <option value="Sangat Puas">⭐⭐⭐⭐⭐ Sangat Puas</option>
                  <option value="Puas">⭐⭐⭐⭐ Puas</option>
                  <option value="Cukup">⭐⭐⭐ Cukup</option>
                  <option value="Perlu Perbaikan">⭐⭐ Perlu Perbaikan</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                  Kritik & Saran Membangun
                </label>
                <textarea
                  rows={3}
                  value={saranSurvei}
                  onChange={(e) => setSaranSurvei(e.target.value)}
                  placeholder="Tuliskan masukan Anda untuk pengurus..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm"
              >
                Kirim Penilaian
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}