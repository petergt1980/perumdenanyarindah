import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export async function POST(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return NextResponse.json({ error: 'Tidak diizinkan.' }, { status: 401 });

  const token = authHeader.replace('Bearer ', '');
  const { data: userData } = await supabaseAdmin.auth.getUser(token);
  if (!userData.user) return NextResponse.json({ error: 'Sesi tidak valid.' }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get('file') as File | null;
  const folder = (formData.get('folder') as string) || 'umum';

  if (!file) {
    return NextResponse.json({ error: 'File gambar tidak ditemukan.' }, { status: 400 });
  }

  const ext = file.name.split('.').pop() || 'png';
  const fileName = `${folder}/${Date.now()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await supabaseAdmin.storage
    .from('aset-desa')
    .upload(fileName, buffer, {
      contentType: file.type,
      upsert: true,
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data: publicUrlData } = supabaseAdmin.storage
    .from('aset-desa')
    .getPublicUrl(fileName);

  return NextResponse.json({ url: publicUrlData.publicUrl });
}