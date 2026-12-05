'use client';

import { useState, useEffect } from 'react';
import { CalendarCheck, Ticket, CheckCircle2 } from 'lucide-react';

export default function FasilitasAntreanPage() {
  const [nomorAntrean, setNomorAntrean] = useState<string | null>(null);
  const [jadwal, setJadwal] = useState<any[]>([]);
  const [suksesPinjam, setSuksesPinjam] = useState(false);
  const [form, setForm] = useState({
    nama_fasilitas: 'Balai Warga Blok C',
    nama_peminjam: '',
    no_wa: '',
    tanggal_mulai: '',
    tanggal_selesai: '',
    keperluan: '',
  });

  const loadJadwal = async () => {
    const res = await fetch('/api/fasilitas');
    if (res.ok) setJadwal(await res.json());
  };

  useEffect(() => {
    loadJadwal();
  }, []);

  const ambilAntrean = () => {
    const kode = `ANT-${String(Math.floor(1 + Math.random() * 40)).padStart(2, '0')}`;
    setNomorAntrean(kode);
  };

  const handlePinjam = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/fasilitas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setSuksesPinjam(true);
      setForm({
        nama_fasilitas: 'Balai Warga Blok C',
        nama_peminjam: '',
        no_wa: '',
        tanggal_mulai: '',
        tanggal_selesai: '',
        keperluan: '',
      });
      loadJadwal();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Antrean Pelayanan & Peminjaman Fasilitas
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Ambil nomor antrean sekretariat agar tidak menunggu lama, atau ajukan peminjaman Balai Warga, tenda, dan ambulans lingkungan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Kartu Antrean Online */}
        <div className="lg:col-span-5 bg-emerald-950 text-white p-7 rounded-3xl space-y-5 h-fit shadow-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900 text-amber-300 text-xs font-bold">
            <Ticket className="w-4 h-4" /> Layanan Loket Sekretariat RW
          </div>
          <h2 className="text-2xl font-extrabold">Ambil Nomor Antrean Hari Ini</h2>
          <p className="text-sm text-emerald-200 leading-relaxed">
            Khusus warga lansia dan disabilitas mendapatkan prioritas layanan langsung tanpa antre.
          </p>

          {nomorAntrean ? (
            <div className="p-6 rounded-2xl bg-white/10 border border-white/20 text-center space-y-2">
              <p className="text-xs uppercase tracking-widest text-emerald-200">Nomor Antrean Anda</p>
              <p className="text-5xl font-mono font-extrabold text-amber-300">{nomorAntrean}</p>
              <p className="text-xs text-emerald-200">Tunjukkan layar ini ke petugas Balai Warga</p>
            </div>
          ) : (
            <button
              onClick={ambilAntrean}
              className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base transition"
            >
              Ambil Nomor Antrean Sekarang
            </button>
          )}
        </div>

        {/* Form Peminjaman Fasilitas */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-7 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <CalendarCheck className="w-6 h-6 text-emerald-700" />
            Formulir Peminjaman Fasilitas Warga
          </h2>

          {suksesPinjam && (
            <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-900 border border-emerald-200 flex items-center gap-2 text-sm font-semibold">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              Permohonan peminjaman terkirim! Pengurus akan mengonfirmasi via WhatsApp.
            </div>
          )}

          <form onSubmit={handlePinjam} className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-1">Fasilitas yang Dipinjam</label>
              <select
                value={form.nama_fasilitas}
                onChange={(e) => setForm({ ...form, nama_fasilitas: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-semibold"
              >
                <option value="Balai Warga Blok C">Balai Warga Blok C (Rapat / Hajatan Kecil)</option>
                <option value="Tenda & 50 Kursi Lipat RW">Tenda & 50 Kursi Lipat Inventaris RW</option>
                <option value="Ambulans Siaga Desa Denanyar">Ambulans Siaga Desa Denanyar (Darurat Medis)</option>
                <option value="Sound System Lingkungan">Sound System & Proyektor Lingkungan</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={form.nama_peminjam}
                onChange={(e) => setForm({ ...form, nama_peminjam: e.target.value })}
                placeholder="Nama Peminjam & Blok Rumah"
                className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
              />
              <input
                type="tel"
                required
                value={form.no_wa}
                onChange={(e) => setForm({ ...form, no_wa: e.target.value })}
                placeholder="No. WhatsApp Aktif"
                className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Tanggal Mulai</label>
                <input
                  type="datetime-local"
                  required
                  value={form.tanggal_mulai}
                  onChange={(e) => setForm({ ...form, tanggal_mulai: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Tanggal Selesai</label>
                <input
                  type="datetime-local"
                  value={form.tanggal_selesai}
                  onChange={(e) => setForm({ ...form, tanggal_selesai: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
                />
              </div>
            </div>

            <textarea
              rows={2}
              required
              value={form.keperluan}
              onChange={(e) => setForm({ ...form, keperluan: e.target.value })}
              placeholder="Keperluan peminjaman (Contoh: Acara tasyakuran keluarga Blok B)"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
            />

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold"
            >
              Ajukan Peminjaman Fasilitas
            </button>
          </form>
        </div>
      </div>

      {/* Daftar Jadwal Peminjaman Terdaftar */}
      {jadwal.length > 0 && (
        <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="font-extrabold text-lg">Jadwal Penggunaan Fasilitas Terdaftar</h3>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
            {jadwal.map((j) => (
              <div key={j.id} className="py-3 flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-bold">{j.nama_fasilitas} — {j.keperluan}</p>
                  <p className="text-xs text-slate-500">Peminjam: {j.nama_peminjam}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 uppercase h-fit">
                  {j.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}