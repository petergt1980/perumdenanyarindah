import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// Ambil data pengaturan website (bisa diakses publik maupun admin)
export async function GET() {
  const { data } = await supabaseAdmin
    .from('profil_lingkungan')
    .select('*')
    .eq('id', 1)
    .single();

  return NextResponse.json(data || {});
}

// Simpan perubahan pengaturan website (Khusus Admin)
export async function POST(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return NextResponse.json({ error: 'Tidak diizinkan.' }, { status: 401 });

  const token = authHeader.replace('Bearer ', '');
  const { data: userData } = await supabaseAdmin.auth.getUser(token);
  if (!userData.user) return NextResponse.json({ error: 'Sesi tidak valid.' }, { status: 401 });

  const body = await req.json();

  const { error } = await supabaseAdmin
    .from('profil_lingkungan')
    .upsert({
      id: 1,
      nama_wilayah: body.nama_wilayah,
      alamat_sekretariat: body.alamat_sekretariat,
      telepon_sekretariat: body.telepon_sekretariat,
      no_darurat: body.no_darurat,
      email_resmi: body.email_resmi,
      jam_layanan: body.jam_layanan,
      nama_ketua_rw: body.nama_ketua_rw,
      sambutan_ketua: body.sambutan_ketua,
      visi: body.visi,
      logo_url: body.logo_url,
      hero_image_url: body.hero_image_url,
      foto_ketua_url: body.foto_ketua_url,
    });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}