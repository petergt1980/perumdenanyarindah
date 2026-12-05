import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export async function GET() {
  const { data } = await supabaseAdmin
    .from('interaksi_warga')
    .select('tipe, pilihan_atau_nilai')
    .eq('tipe', 'polling');

  const rekap: Record<string, number> = {
    'Perbaikan Saluran Air & Drainase': 0,
    'Penambahan CCTV & Lampu PJU': 0,
    'Pembangunan Taman Bermain Anak': 0,
  };

  (data || []).forEach((row) => {
    if (rekap[row.pilihan_atau_nilai] !== undefined) {
      rekap[row.pilihan_atau_nilai] += 1;
    }
  });

  return NextResponse.json({ rekap, total: (data || []).length });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { tipe, pilihan_atau_nilai, komentar } = body;

    if (!tipe || !pilihan_atau_nilai) {
      return NextResponse.json({ error: 'Pilihan wajib diisi.' }, { status: 400 });
    }

    const { error } = await supabaseAdmin.from('interaksi_warga').insert({
      tipe,
      pilihan_atau_nilai,
      komentar: komentar || null,
    });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Gagal menyimpan tanggapan.' }, { status: 500 });
  }
}