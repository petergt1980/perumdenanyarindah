import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { decryptNIK, maskNIK } from '@/lib/crypto';
import { ShieldCheck, XCircle } from 'lucide-react';

export default async function VerifikasiQRPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const { data } = await supabaseAdmin
    .from('pengajuan_surat')
    .select('*')
    .eq('qr_verification_token', token)
    .single();

  if (!data) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <XCircle className="w-16 h-16 text-rose-600 mx-auto" />
        <h1 className="text-2xl font-bold">Dokumen Tidak Ditemukan</h1>
        <p className="text-slate-600">
          Kode QR verifikasi tidak valid atau tidak terdaftar di sistem Perum Denanyar Indah.
        </p>
      </div>
    );
  }

  let maskedNik = '****************';
  try {
    maskedNik = maskNIK(decryptNIK(data.nik_encrypted));
  } catch {}

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border-2 border-emerald-600 shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <ShieldCheck className="w-16 h-16 text-emerald-600 mx-auto" />
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Surat Terverifikasi Resmi
          </h1>
          <p className="text-xs text-slate-500">
            Pengurus RW/RT Perum Denanyar Indah • Desa Denanyar, Kec. Jombang
          </p>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
          <div className="py-3 flex justify-between">
            <span className="text-slate-500">Nomor Tiket</span>
            <span className="font-mono font-bold">{data.nomor_tiket}</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-slate-500">Nomor Surat Resmi</span>
            <span className="font-bold">{data.nomor_surat_resmi || 'Dalam Proses'}</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-slate-500">Nama Pemohon</span>
            <span className="font-bold">{data.nama_pemohon}</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-slate-500">NIK (Disamarkan)</span>
            <span className="font-mono font-bold">{maskedNik}</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-slate-500">Jenis Pengantar</span>
            <span className="font-bold uppercase">{data.jenis_surat}</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-slate-500">Status Validasi</span>
            <span className="font-bold text-emerald-700 uppercase">{data.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}