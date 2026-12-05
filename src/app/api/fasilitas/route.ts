import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export async function GET() {
  const { data } = await supabaseAdmin
    .from('peminjaman_fasilitas')
    .select('id, nama_fasilitas, nama_peminjam, tanggal_mulai, tanggal_selesai, keperluan, status')
    .order('tanggal_mulai', { ascending: false })
    .limit(20);

  return NextResponse.json(data || []);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nama_fasilitas, nama_peminjam, no_wa, tanggal_mulai, tanggal_selesai, keperluan } = body;

    if (!nama_fasilitas || !nama_peminjam || !no_wa || !tanggal_mulai || !keperluan) {
      return NextResponse.json({ error: 'Lengkapi semua kolom peminjaman.' }, { status: 400 });
    }

    const { error } = await supabaseAdmin.from('peminjaman_fasilitas').insert({
      nama_fasilitas,
      nama_peminjam,
      no_wa,
      tanggal_mulai,
      tanggal_selesai: tanggal_selesai || tanggal_mulai,
      keperluan,
      status: 'pending',
    });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Gagal mengirim permohonan peminjaman.' }, { status: 500 });
  }
}