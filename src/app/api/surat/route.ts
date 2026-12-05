import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { encryptNIK, hashNIK } from '@/lib/crypto';
import QRCode from 'qrcode';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { jenis_surat, nama_pemohon, nik, no_wa, alamat_rt_rw, keperluan } = body;

    // Validasi NIK wajib 16 digit angka
    if (!/^\d{16}$/.test(nik)) {
      return NextResponse.json(
        { error: 'NIK harus terdiri dari tepat 16 digit angka.' },
        { status: 400 }
      );
    }

    if (!nama_pemohon || !no_wa || !alamat_rt_rw || !keperluan) {
      return NextResponse.json(
        { error: 'Semua kolom wajib diisi.' },
        { status: 400 }
      );
    }

    // Generate Nomor Tiket unik (Contoh: SRT-202612-8492)
    const now = new Date();
    const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
    const rand = Math.floor(1000 + Math.random() * 9000);
    const nomor_tiket = `SRT-${ym}-${rand}`;

    const nik_encrypted = encryptNIK(nik);
    const nik_hash = hashNIK(nik);

    const { data, error } = await supabaseAdmin
      .from('pengajuan_surat')
      .insert({
        nomor_tiket,
        jenis_surat,
        nama_pemohon,
        nik_encrypted,
        nik_hash,
        no_wa,
        alamat_rt_rw,
        keperluan,
        status: 'menunggu',
      })
      .select('nomor_tiket, qr_verification_token, created_at')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Buat QR Code URL verifikasi surat
    const origin = req.headers.get('origin') || 'http://localhost:3000';
    const verifyUrl = `${origin}/verifikasi/${data.qr_verification_token}`;
    const qrDataUrl = await QRCode.toDataURL(verifyUrl, { width: 220, margin: 2 });

    return NextResponse.json({
      nomor_tiket: data.nomor_tiket,
      qrDataUrl,
      verifyUrl,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Terjadi kesalahan pada server.' },
      { status: 500 }
    );
  }
}