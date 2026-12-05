'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { LogOut, FileCheck2, MessageSquare, Download, Settings, Newspaper } from 'lucide-react';
import AdminPengaturanTab from '@/components/admin/AdminPengaturanTab';
import AdminLayananTab from '@/components/admin/AdminLayananTab';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'pengaturan' | 'konten' | 'surat' | 'aduan'>('pengaturan');
  const [notif, setNotif] = useState('');
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const [profil, setProfil] = useState({
    nama_wilayah: 'RW 07 Perum Denanyar Indah',
    alamat_sekretariat: 'Balai Warga Perum Denanyar Indah Blok C, Desa Denanyar, Kec. Jombang',
    telepon_sekretariat: '0812-3456-7890',
    no_darurat: '0857-0000-1111',
    email_resmi: 'sekretariat@denanyarindah.id',
    jam_layanan: 'Senin - Sabtu: 08.00 - 15.00 WIB',
    nama_ketua_rw: 'H. Ahmad Fauzi, S.E.',
    sambutan_ketua: '',
    logo_url: '',
    hero_image_url: '',
    foto_ketua_url: '',
  });

  const [beritaForm, setBeritaForm] = useState({
    judul: '',
    kategori: 'berita',
    ringkasan: '',
    gambar_url: '',
  });

  const [suratList, setSuratList] = useState<any[]>([]);
  const [aduanList, setAduanList] = useState<any[]>([]);

  const loadAllData = async (accessToken: string) => {
    const [resLayanan, resProfil] = await Promise.all([
      fetch('/api/admin/layanan', { headers: { Authorization: `Bearer ${accessToken}` } }),
      fetch('/api/admin/pengaturan'),
    ]);
    if (resLayanan.ok) {
      const data = await resLayanan.json();
      setSuratList(data.surat || []);
      setAduanList(data.aduan || []);
    }
    if (resProfil.ok) {
      const p = await resProfil.json();
      if (p?.nama_wilayah) setProfil((prev) => ({ ...prev, ...p }));
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.push('/admin/login');
      else {
        setToken(data.session.access_token);
        setUserEmail(data.session.user.email ?? 'Pengurus');
        loadAllData(data.session.access_token);
      }
    });
  }, [router]);

  const handleUploadImage = async (file: File, folder: string, onSuccess: (url: string) => void) => {
    if (!token) return;
    setUploadingField(folder);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    setUploadingField(null);

    if (res.ok && data.url) {
      onSuccess(data.url);
      setNotif('Gambar berhasil diunggah! Klik Simpan Semua Perubahan Website.');
    } else {
      setNotif(`Gagal unggah: ${data.error || 'Pastikan bucket aset-desa sudah dibuat'}`);
    }
  };

  const handleSaveProfil = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const res = await fetch('/api/admin/pengaturan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(profil),
    });
    setNotif(res.ok ? 'Pengaturan website berhasil disimpan!' : 'Gagal menyimpan pengaturan.');
  };

  const handleTambahBerita = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = `${beritaForm.judul.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const { error } = await supabase.from('konten_publik').insert({
      judul: beritaForm.judul,
      slug,
      kategori: beritaForm.kategori,
      ringkasan: beritaForm.ringkasan,
      isi_konten: beritaForm.ringkasan,
      gambar_url: beritaForm.gambar_url || null,
      is_published: true,
    });
    if (!error) {
      setNotif('Berita / Pengumuman baru berhasil diterbitkan!');
      setBeritaForm({ judul: '', kategori: 'berita', ringkasan: '', gambar_url: '' });
    } else {
      setNotif(`Gagal menerbitkan: ${error.message}`);
    }
  };

  const updateSurat = async (id: string, status: string, nomorResmi?: string) => {
    if (!token) return;
    await fetch('/api/admin/layanan', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        tipe: 'surat',
        id,
        status,
        nomor_surat_resmi: nomorResmi || `470/${Math.floor(100 + Math.random() * 899)}/RW.05/2026`,
        catatan_admin: 'Surat sudah disetujui & ditandatangani pengurus.',
      }),
    });
    setNotif('Status surat diperbarui!');
    loadAllData(token);
  };

  const updateAduan = async (id: string, status: string, tanggapan?: string) => {
    if (!token) return;
    await fetch('/api/admin/layanan', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        tipe: 'aduan',
        id,
        status,
        tanggapan_admin: tanggapan || 'Laporan sudah ditindaklanjuti pengurus.',
      }),
    });
    setNotif('Tanggapan pengaduan disimpan!');
    loadAllData(token);
  };

  const handleExportExcel = async () => {
    if (!token) return;
    const res = await fetch('/api/admin/ekspor', { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) return;
    const data = await res.json();
    const XLSX = await import('xlsx');
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data.surat), 'Pengajuan_Surat');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data.aduan), 'Pengaduan_Warga');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data.fasilitas), 'Peminjaman_Fasilitas');
    XLSX.writeFile(wb, `Laporan_Denanyar_Indah_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  if (!userEmail) return <div className="p-10 text-center">Memuat panel pengurus...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold">Panel Pengurus Perum Denanyar Indah</h1>
          <p className="text-xs text-slate-500 mt-0.5">Akun aktif: {userEmail}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button onClick={handleExportExcel} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold">
            <Download className="w-4 h-4" /> Ekspor Excel
          </button>
          <button onClick={async () => { await supabase.auth.signOut(); router.push('/admin/login'); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">
            <LogOut className="w-4 h-4" /> Keluar
          </button>
        </div>
      </div>

      {notif && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-semibold flex justify-between items-center">
          <span>{notif}</span>
          <button onClick={() => setNotif('')} className="text-xs underline">Tutup</button>
        </div>
      )}

      <div className="flex flex-wrap gap-2 bg-slate-200/70 dark:bg-slate-900 p-1.5 rounded-2xl w-fit">
        {[
          { id: 'pengaturan', label: 'Logo, Foto, Nomor & Profil', icon: Settings },
          { id: 'konten', label: 'Berita & Pengumuman', icon: Newspaper },
          { id: 'surat', label: `Surat Warga (${suratList.length})`, icon: FileCheck2 },
          { id: 'aduan', label: `Pengaduan (${aduanList.length})`, icon: MessageSquare },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${activeTab === tab.id ? 'bg-white dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'}`}>
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'pengaturan' && (
        <AdminPengaturanTab profil={profil} setProfil={setProfil} uploadingField={uploadingField} handleUploadImage={handleUploadImage} handleSaveProfil={handleSaveProfil} />
      )}

      {activeTab === 'konten' && (
        <form onSubmit={handleTambahBerita} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-xl font-extrabold">Terbitkan Berita, Pengumuman, atau Agenda Baru</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input type="text" required value={beritaForm.judul} onChange={(e) => setBeritaForm({ ...beritaForm, judul: e.target.value })} placeholder="Judul Kabar" className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm" />
            <select value={beritaForm.kategori} onChange={(e) => setBeritaForm({ ...beritaForm, kategori: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm">
              <option value="berita">Berita Lingkungan</option>
              <option value="pengumuman">Pengumuman Penting</option>
              <option value="agenda">Agenda Kegiatan</option>
            </select>
          </div>
          <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUploadImage(f, 'berita', (url) => setBeritaForm({ ...beritaForm, gambar_url: url })); }} className="text-xs" />
          <textarea rows={4} required value={beritaForm.ringkasan} onChange={(e) => setBeritaForm({ ...beritaForm, ringkasan: e.target.value })} placeholder="Isi Berita / Pengumuman..." className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm" />
          <button type="submit" className="px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm">Publikasikan Sekarang</button>
        </form>
      )}

      {(activeTab === 'surat' || activeTab === 'aduan') && (
        <AdminLayananTab mode={activeTab} suratList={suratList} aduanList={aduanList} updateSurat={updateSurat} updateAduan={updateAduan} />
      )}
    </div>
  );
}