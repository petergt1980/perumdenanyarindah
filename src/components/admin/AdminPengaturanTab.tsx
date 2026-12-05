'use client';

import { Upload, Save } from 'lucide-react';

export default function AdminPengaturanTab({
  profil,
  setProfil,
  uploadingField,
  handleUploadImage,
  handleSaveProfil,
}: any) {
  return (
    <form
      onSubmit={handleSaveProfil}
      className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6"
    >
      <h2 className="text-xl font-extrabold">Pengaturan Visual, Logo, Foto & Kontak Resmi</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { key: 'logo_url', label: 'Logo Wilayah / RW', folder: 'logo' },
          { key: 'hero_image_url', label: 'Foto Banner Beranda', folder: 'banner' },
          { key: 'foto_ketua_url', label: 'Foto Ketua RW', folder: 'ketua' },
        ].map((item) => (
          <div
            key={item.key}
            className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3"
          >
            <p className="text-sm font-bold">{item.label}</p>
            {profil[item.key] ? (
              <img
                src={profil[item.key]}
                alt={item.label}
                className="w-full h-32 object-cover rounded-xl border border-slate-200"
              />
            ) : (
              <div className="w-full h-32 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs text-slate-400">
                Belum ada gambar
              </div>
            )}
            <label className="inline-flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-700 hover:text-white text-xs font-bold cursor-pointer transition">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploadingField === item.folder ? 'Mengunggah...' : 'Pilih & Unggah Gambar'}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    handleUploadImage(file, item.folder, (url: string) =>
                      setProfil({ ...profil, [item.key]: url })
                    );
                  }
                }}
              />
            </label>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Nama Wilayah / Lingkungan
          </label>
          <input
            type="text"
            value={profil.nama_wilayah}
            onChange={(e) => setProfil({ ...profil, nama_wilayah: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Nama Ketua RW
          </label>
          <input
            type="text"
            value={profil.nama_ketua_rw}
            onChange={(e) => setProfil({ ...profil, nama_ketua_rw: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Nomor WhatsApp Sekretariat
          </label>
          <input
            type="text"
            value={profil.telepon_sekretariat}
            onChange={(e) => setProfil({ ...profil, telepon_sekretariat: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Nomor Darurat / Pos Keamanan 24 Jam
          </label>
          <input
            type="text"
            value={profil.no_darurat}
            onChange={(e) => setProfil({ ...profil, no_darurat: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Jam Pelayanan Sekretariat
          </label>
          <input
            type="text"
            value={profil.jam_layanan}
            onChange={(e) => setProfil({ ...profil, jam_layanan: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Alamat Sekretariat / Balai Warga
          </label>
          <input
            type="text"
            value={profil.alamat_sekretariat}
            onChange={(e) => setProfil({ ...profil, alamat_sekretariat: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
          Teks Sambutan Ketua RW
        </label>
        <textarea
          rows={3}
          value={profil.sambutan_ketua || ''}
          onChange={(e) => setProfil({ ...profil, sambutan_ketua: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm shadow"
      >
        <Save className="w-4 h-4" /> Simpan Semua Perubahan Website
      </button>
    </form>
  );
}