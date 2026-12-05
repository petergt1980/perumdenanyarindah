'use client';

import { useState } from 'react';
import { MessageSquareWarning, CheckCircle2, Search } from 'lucide-react';

export default function PengaduanWargaPage() {
  const [form, setForm] = useState({
    nama_pelapor: '',
    no_wa: '',
    kategori: 'infrastruktur',
    judul: '',
    deskripsi: '',
    is_anonim: false,
  });
  const [kodeSukses, setKodeSukses] = useState('');
  const [kodeCek, setKodeCek] = useState('');
  const [hasilCek, setHasilCek] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/pengaduan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setKodeSukses(data.kode_aduan);
      setForm({
        nama_pelapor: '',
        no_wa: '',
        kategori: 'infrastruktur',
        judul: '',
        deskripsi: '',
        is_anonim: false,
      });
    }
  };

  const handleCekAduan = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/pengaduan?kode=${encodeURIComponent(kodeCek)}`);
    const data = await res.json();
    setHasilCek(res.ok ? data : { error: data.error });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <MessageSquareWarning className="w-8 h-8 text-amber-600" />
          Pengaduan & Aspirasi Warga
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Sampaikan laporan lampu jalan mati, saluran tersumbat, keamanan, atau usulan kegiatan di Perum Denanyar Indah.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Kirim Aduan */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-xl font-bold">Tulis Laporan / Aspirasi</h2>

          {kodeSukses && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" /> Laporan Berhasil Terkirim!
              </p>
              <p className="text-sm">
                Simpan Kode Aduan Anda: <strong className="font-mono text-base">{kodeSukses}</strong>
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="flex items-center gap-2 text-sm font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_anonim}
                onChange={(e) => setForm({ ...form, is_anonim: e.target.checked })}
                className="w-4 h-4 accent-emerald-700"
              />
              Kirim sebagai Warga Anonim (Sembunyikan nama & nomor HP saya)
            </label>

            {!form.is_anonim && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={form.nama_pelapor}
                  onChange={(e) => setForm({ ...form, nama_pelapor: e.target.value })}
                  placeholder="Nama Pelapor"
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                />
                <input
                  type="tel"
                  required
                  value={form.no_wa}
                  onChange={(e) => setForm({ ...form, no_wa: e.target.value })}
                  placeholder="No. WhatsApp"
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-bold mb-1">Kategori Laporan</label>
              <select
                value={form.kategori}
                onChange={(e) => setForm({ ...form, kategori: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="infrastruktur">Infrastruktur (Jalan, PJU, Saluran Air)</option>
                <option value="keamanan">Keamanan & Ketertiban Lingkungan</option>
                <option value="kebersihan">Kebersihan & Pengangkutan Sampah</option>
                <option value="sosial">Sosial & Pelayanan Warga</option>
              </select>
            </div>

            <input
              type="text"
              required
              value={form.judul}
              onChange={(e) => setForm({ ...form, judul: e.target.value })}
              placeholder="Judul singkat laporan (Contoh: Lampu PJU Blok B mati)"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
            />

            <textarea
              rows={4}
              required
              value={form.deskripsi}
              onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
              placeholder="Jelaskan lokasi detail dan kondisi yang dilaporkan..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
            >
              Kirim Pengaduan
            </button>
          </form>
        </div>

        {/* Cek Tindak Lanjut Aduan */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 h-fit space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Search className="w-5 h-5 text-emerald-700" />
            Cek Tindak Lanjut Aduan
          </h2>
          <form onSubmit={handleCekAduan} className="flex gap-2">
            <input
              type="text"
              required
              value={kodeCek}
              onChange={(e) => setKodeCek(e.target.value.toUpperCase())}
              placeholder="ADU-123456"
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent font-mono"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm"
            >
              Cek
            </button>
          </form>

          {hasilCek && (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm space-y-2">
              {hasilCek.error ? (
                <p className="text-rose-600 font-semibold">{hasilCek.error}</p>
              ) : (
                <>
                  <p className="font-bold text-slate-900 dark:text-white">{hasilCek.judul}</p>
                  <p className="text-xs uppercase font-bold text-emerald-700">
                    Status: {hasilCek.status}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    <strong>Tanggapan Pengurus:</strong>{' '}
                    {hasilCek.tanggapan_admin || 'Laporan telah diterima dan menunggu peninjauan lapangan.'}
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}