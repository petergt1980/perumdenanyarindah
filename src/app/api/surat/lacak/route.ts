import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import QRCode from 'qrcode';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tiket = searchParams.get('tiket')?.trim().toUpperCase();

  if (!tiket) {
    return NextResponse.json({ error: 'Nomor tiket wajib diisi.' }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('pengajuan_surat')
    .select(
      'nomor_tiket, jenis_surat, nama_pemohon, alamat_rt_rw, status, catatan_admin, nomor_surat_resmi, qr_verification_token, created_at'
    )
    .eq('nomor_tiket', tiket)
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: 'Nomor tiket tidak ditemukan. Periksa kembali kode tiket Anda.' },
      { status: 404 }
    );
  }

  const origin = req.headers.get('origin') || 'http://localhost:3000';
  const verifyUrl = `${origin}/verifikasi/${data.qr_verification_token}`;
  const qrDataUrl = await QRCode.toDataURL(verifyUrl, { width: 200, margin: 2 });

  return NextResponse.json({ ...data, qrDataUrl, verifyUrl });
}