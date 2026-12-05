import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return NextResponse.json({ error: 'Tidak diizinkan.' }, { status: 401 });

  const token = authHeader.replace('Bearer ', '');
  const { data: userData } = await supabaseAdmin.auth.getUser(token);
  if (!userData.user) return NextResponse.json({ error: 'Sesi tidak valid.' }, { status: 401 });

  const [{ data: surat }, { data: aduan }, { data: fasilitas }] = await Promise.all([
    supabaseAdmin
      .from('pengajuan_surat')
      .select('nomor_tiket, jenis_surat, nama_pemohon, alamat_rt_rw, keperluan, status, nomor_surat_resmi, created_at')
      .order('created_at', { ascending: false }),
    supabaseAdmin
      .from('pengaduan_warga')
      .select('kode_aduan, kategori, judul, status, tanggapan_admin, created_at')
      .order('created_at', { ascending: false }),
    supabaseAdmin
      .from('peminjaman_fasilitas')
      .select('nama_fasilitas, nama_peminjam, tanggal_mulai, keperluan, status')
      .order('tanggal_mulai', { ascending: false }),
  ]);

  return NextResponse.json({
    surat: surat || [],
    aduan: aduan || [],
    fasilitas: fasilitas || [],
  });
}