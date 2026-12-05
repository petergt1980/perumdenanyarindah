import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { decryptNIK } from '@/lib/crypto';

// Mengambil daftar surat (dengan NIK terdekripsi khusus Admin) & pengaduan
export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return NextResponse.json({ error: 'Tidak diizinkan.' }, { status: 401 });

  const token = authHeader.replace('Bearer ', '');
  const { data: userData, error: authErr } = await supabaseAdmin.auth.getUser(token);
  if (authErr || !userData.user) {
    return NextResponse.json({ error: 'Sesi tidak valid.' }, { status: 401 });
  }

  const [{ data: suratList }, { data: aduanList }] = await Promise.all([
    supabaseAdmin
      .from('pengajuan_surat')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(30),
    supabaseAdmin
      .from('pengaduan_warga')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(30),
  ]);

  const suratWithNik = (suratList || []).map((s) => {
    let nik_asli = 'Terenskripsi';
    try {
      nik_asli = decryptNIK(s.nik_encrypted);
    } catch {}
    return { ...s, nik_asli };
  });

  return NextResponse.json({ surat: suratWithNik, aduan: aduanList || [] });
}

// Memperbarui status surat atau tanggapan pengaduan
export async function PATCH(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return NextResponse.json({ error: 'Tidak diizinkan.' }, { status: 401 });

  const token = authHeader.replace('Bearer ', '');
  const { data: userData } = await supabaseAdmin.auth.getUser(token);
  if (!userData.user) return NextResponse.json({ error: 'Sesi tidak valid.' }, { status: 401 });

  const body = await req.json();

  if (body.tipe === 'surat') {
    const { id, status, nomor_surat_resmi, catatan_admin } = body;
    const { error } = await supabaseAdmin
      .from('pengajuan_surat')
      .update({ status, nomor_surat_resmi, catatan_admin, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  }

  if (body.tipe === 'aduan') {
    const { id, status, tanggapan_admin } = body;
    const { error } = await supabaseAdmin
      .from('pengaduan_warga')
      .update({ status, tanggapan_admin })
      .eq('id', id);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'Tipe pembaruan tidak dikenal.' }, { status: 400 });
}