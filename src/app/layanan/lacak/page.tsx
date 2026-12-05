'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, QrCode } from 'lucide-react';

function LacakContent() {
  const searchParams = useSearchParams();
  const [tiket, setTiket] = useState(searchParams.get('tiket') || '');
  const [hasil, setHasil] = useState<any>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const cekStatus = async (kode: string) => {
    if (!kode) return;
    setLoading(true);
    setError('');
    setHasil(null);

    const res = await fetch(`/api/surat/lacak?tiket=${encodeURIComponent(kode)}`);
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error);
    } else {
      setHasil(data);
    }
  };

  useEffect(() => {
    const initial = searchParams.get('tiket');
    if (initial) cekStatus(initial);
  }, [searchParams]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Lacak Status Surat Pengantar
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Masukkan nomor tiket pengajuan Anda (Contoh: <code>SRT-202612-8492</code>).
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          cekStatus(tiket);
        }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          required
          value={tiket}
          onChange={(e) => setTiket(e.target.value.toUpperCase())}
          placeholder="Masukkan Nomor Tiket (SRT-XXXXXX-XXXX)"
          className="flex-1 px-4 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-base"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
        >
          <Search className="w-5 h-5" />
          {loading ? 'Mencari...' : 'Cek Status'}
        </button>
      </form>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-center font-medium">
          {error}
        </div>
      )}

      {hasil && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <span className="text-xs text-slate-500">Nomor Tiket</span>
              <h2 className="text-xl font-mono font-extrabold text-emerald-700">
                {hasil.nomor_tiket}
              </h2>
            </div>
            <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-900">
              Status: {hasil.status.replace('_', ' ')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-500">Nama Pemohon</p>
              <p className="font-bold">{hasil.nama_pemohon}</p>
            </div>
            <div>
              <p className="text-slate-500">Alamat RT/RW</p>
              <p className="font-bold">{hasil.alamat_rt_rw}</p>
            </div>
            <div>
              <p className="text-slate-500">Nomor Surat Resmi</p>
              <p className="font-bold">{hasil.nomor_surat_resmi || 'Belum diterbitkan'}</p>
            </div>
            <div>
              <p className="text-slate-500">Catatan Pengurus</p>
              <p className="font-bold">{hasil.catatan_admin || 'Menunggu verifikasi pengurus'}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-4">
            <img
              src={hasil.qrDataUrl}
              alt="QR Verifikasi"
              className="w-32 h-32 rounded-xl border border-slate-200 p-1.5 bg-white"
            />
            <div className="text-sm space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-emerald-700" /> Kode QR Verifikasi Surat
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Pindai QR ini untuk membuktikan bahwa pengajuan surat tercatat resmi di sistem lingkungan Perum Denanyar Indah, Desa Denanyar, Jombang.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LacakSuratPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Memuat halaman pelacakan...</div>}>
      <LacakContent />
    </Suspense>
  );
}