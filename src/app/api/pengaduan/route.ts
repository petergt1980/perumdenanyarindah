import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nama_pelapor, no_wa, kategori, judul, deskripsi, is_anonim } = body;

    if (!kategori || !judul || !deskripsi) {
      return NextResponse.json({ error: 'Kategori, judul, dan isi aduan wajib diisi.' }, { status: 400 });
    }

    const kode_aduan = `ADU-${Math.floor(100000 + Math.random() * 900000)}`;

    const { data, error } = await supabaseAdmin
      .from('pengaduan_warga')
      .insert({
        kode_aduan,
        nama_pelapor: is_anonim ? 'Warga Anonim' : nama_pelapor || 'Warga',
        no_wa: is_anonim ? null : no_wa,
        kategori,
        judul,
        deskripsi,
        is_anonim: Boolean(is_anonim),
        status: 'baru',
      })
      .select('kode_aduan')
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ kode_aduan: data.kode_aduan });
  } catch {
    return NextResponse.json({ error: 'Gagal mengirim pengaduan.' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const kode = searchParams.get('kode')?.trim().toUpperCase();

  if (!kode) {
    return NextResponse.json({ error: 'Masukkan kode aduan.' }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('pengaduan_warga')
    .select('kode_aduan, kategori, judul, deskripsi, status, tanggapan_admin, created_at')
    .eq('kode_aduan', kode)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: 'Kode aduan tidak ditemukan.' }, { status: 404 });
  }

  return NextResponse.json(data);
}