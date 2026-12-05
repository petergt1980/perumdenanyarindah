'use client';

import { useState } from 'react';
import { Check, Printer, Send } from 'lucide-react';

export default function AdminLayananTab({
  mode,
  suratList,
  aduanList,
  updateSurat,
  updateAduan,
}: any) {
  const [nomorSuratInput, setNomorSuratInput] = useState<Record<string, string>>({});
  const [tanggapanInput, setTanggapanInput] = useState<Record<string, string>>({});

  if (mode === 'surat') {
    return (
      <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <h2 className="text-xl font-extrabold">Verifikasi Pengajuan Surat Pengantar</h2>
        {suratList.length === 0 && (
          <p className="text-sm text-slate-500">Belum ada pengajuan surat masuk.</p>
        )}
        <div className="space-y-4">
          {suratList.map((s: any) => (
            <div
              key={s.id}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between gap-4"
            >
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-emerald-700">{s.nomor_tiket}</span>
                  <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-900 uppercase">
                    {s.status}
                  </span>
                </div>
                <p className="font-bold text-base">
                  {s.nama_pemohon} — ({s.alamat_rt_rw})
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  NIK: <strong className="font-mono">{s.nik_asli}</strong> • WA: {s.no_wa}
                </p>
                <p className="text-slate-600 dark:text-slate-400">Keperluan: {s.keperluan}</p>
              </div>

              <div className="flex flex-col gap-2 min-w-[260px]">
                <input
                  type="text"
                  placeholder="Nomor Surat Resmi (Opsional)"
                  value={nomorSuratInput[s.id] || ''}
                  onChange={(e) =>
                    setNomorSuratInput({ ...nomorSuratInput, [s.id]: e.target.value })
                  }
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-xs"
                />
                <button
                  onClick={() => updateSurat(s.id, 'siap_diambil', nomorSuratInput[s.id])}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold"
                >
                  <Check className="w-4 h-4" /> Setujui & Siap Diambil
                </button>
                <div className="flex gap-2">
                  <a
                    href={`/admin/cetak/${s.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold"
                  >
                    <Printer className="w-3.5 h-3.5" /> Cetak PDF
                  </a>
                  <a
                    href={`https://wa.me/${(s.no_wa || '')
                      .replace(/^0/, '62')
                      .replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                      `Assalamualaikum Bapak/Ibu ${s.nama_pemohon}, pengajuan surat dengan nomor tiket ${s.nomor_tiket} telah berstatus: ${s.status.toUpperCase()}. Silakan diambil di Sekretariat Perum Denanyar Indah.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold"
                  >
                    <Send className="w-3.5 h-3.5" /> Notif WA
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
      <h2 className="text-xl font-extrabold">Pengaduan & Aspirasi Masuk</h2>
      {aduanList.length === 0 && (
        <p className="text-sm text-slate-500">Belum ada pengaduan warga.</p>
      )}
      <div className="space-y-4">
        {aduanList.map((a: any) => (
          <div
            key={a.id}
            className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between gap-4"
          >
            <div className="space-y-1 text-sm">
              <span className="font-mono font-bold text-amber-700">{a.kode_aduan}</span> •{' '}
              <span className="uppercase text-xs font-bold">{a.status}</span>
              <p className="font-bold text-base">{a.judul}</p>
              <p className="text-slate-600 dark:text-slate-400">{a.deskripsi}</p>
            </div>

            <div className="flex flex-col gap-2 min-w-[240px]">
              <input
                type="text"
                placeholder="Tulis balasan pengurus..."
                value={tanggapanInput[a.id] || ''}
                onChange={(e) => setTanggapanInput({ ...tanggapanInput, [a.id]: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-xs"
              />
              <button
                onClick={() => updateAduan(a.id, 'selesai', tanggapanInput[a.id])}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold"
              >
                Tandai Selesai & Balas
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}