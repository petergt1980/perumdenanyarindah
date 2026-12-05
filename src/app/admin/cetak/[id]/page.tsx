import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { decryptNIK } from '@/lib/crypto';
import QRCode from 'qrcode';
import PrintButton from './PrintButton';

export default async function CetakSuratPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [{ data: surat }, { data: profil }] = await Promise.all([
    supabaseAdmin.from('pengajuan_surat').select('*').eq('id', id).single(),
    supabaseAdmin.from('profil_lingkungan').select('*').eq('id', 1).single(),
  ]);

  if (!surat) {
    return <div className="p-10 text-center">Data surat tidak ditemukan.</div>;
  }

  let nikAsli = '****************';
  try {
    nikAsli = decryptNIK(surat.nik_encrypted);
  } catch {}

  const verifyUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/verifikasi/${surat.qr_verification_token}`;
  const qrDataUrl = await QRCode.toDataURL(verifyUrl, { width: 130, margin: 1 });

  const judulSuratMap: Record<string, string> = {
    domisili: 'SURAT KETERANGAN DOMISILI LINGKUNGAN',
    usaha: 'SURAT PENGANTAR KETERANGAN USAHA',
    sktm: 'SURAT PENGANTAR KETERANGAN TIDAK MAMPU',
    pengantar: 'SURAT PENGANTAR RT / RW',
  };

  return (
    <div className="min-h-screen bg-slate-200 py-8 px-4 print:bg-white print:p-0">
      {/* Tombol Cetak (Tersembunyi saat diprint) */}
      <div className="max-w-[210mm] mx-auto mb-4 flex justify-between items-center print:hidden">
        <span className="text-sm font-semibold text-slate-700">
          Pratinjau Cetak Dokumen A4 (Pilih &ldquo;Save as PDF&rdquo; pada tujuan printer)
        </span>
        <PrintButton />
      </div>

      {/* Lembar Kertas A4 */}
      <div className="max-w-[210mm] min-h-[297mm] mx-auto bg-white text-black p-12 shadow-xl print:shadow-none font-serif">
        {/* KOP SURAT RESMI */}
        <div className="border-b-4 border-double border-black pb-4 text-center space-y-1">
          <p className="text-sm font-bold uppercase tracking-wider">
            PEMERINTAH KABUPATEN JOMBANG • KECAMATAN JOMBANG
          </p>
          <p className="text-base font-bold uppercase">
            DESA DENANYAR — {profil?.nama_wilayah || 'RW 07 PERUM DENANYAR INDAH'}
          </p>
          <p className="text-xs italic">
            Sekretariat: {profil?.alamat_sekretariat || 'Balai Warga Perum Denanyar Indah Blok C, Desa Denanyar, Jombang 61416'}
          </p>
        </div>

        {/* JUDUL & NOMOR SURAT */}
        <div className="text-center my-8 space-y-1">
          <h1 className="text-lg font-bold underline uppercase">
            {judulSuratMap[surat.jenis_surat] || 'SURAT PENGANTAR RT / RW'}
          </h1>
          <p className="text-sm">
            Nomor: <strong>{surat.nomor_surat_resmi || '470/___/RW.05/2026'}</strong>
          </p>
        </div>

        {/* ISI SURAT */}
        <div className="space-y-4 text-sm leading-relaxed">
          <p>
            Yang bertanda tangan di bawah ini Pengurus{' '}
            <strong>{profil?.nama_wilayah || 'RW 07 Perum Denanyar Indah'}</strong>, Desa Denanyar,
            Kecamatan Jombang, Kabupaten Jombang, menerangkan dengan sebenarnya bahwa:
          </p>

          <table className="w-full my-4 text-sm">
            <tbody>
              <tr>
                <td className="py-1.5 w-44">Nama Lengkap</td>
                <td className="py-1.5 w-4">:</td>
                <td className="py-1.5 font-bold uppercase">{surat.nama_pemohon}</td>
              </tr>
              <tr>
                <td className="py-1.5">NIK</td>
                <td className="py-1.5">:</td>
                <td className="py-1.5 font-mono font-bold">{nikAsli}</td>
              </tr>
              <tr>
                <td className="py-1.5">Alamat Lingkungan</td>
                <td className="py-1.5">:</td>
                <td className="py-1.5">{surat.alamat_rt_rw}, Perum Denanyar Indah, Desa Denanyar</td>
              </tr>
              <tr>
                <td className="py-1.5">Nomor Tiket Sistem</td>
                <td className="py-1.5">:</td>
                <td className="py-1.5 font-mono">{surat.nomor_tiket}</td>
              </tr>
              <tr>
                <td className="py-1.5 align-top">Keperluan</td>
                <td className="py-1.5 align-top">:</td>
                <td className="py-1.5">{surat.keperluan}</td>
              </tr>
            </tbody>
          </table>

          <p>
            Demikian surat pengantar/keterangan ini dibuat dengan sebenarnya untuk dapat dipergunakan
            sebagaimana mestinya dan sebagai pengantar pengurusan administrasi ke tingkat Pemerintah Desa
            Denanyar maupun instansi terkait.
          </p>
        </div>

        {/* TANDA TANGAN & QR VERIFIKASI */}
        <div className="mt-14 flex justify-between items-end text-sm">
          <div className="text-center space-y-1">
            <img src={qrDataUrl} alt="QR Verifikasi" className="w-28 h-28 border border-slate-300 p-1 mx-auto" />
            <p className="text-[10px] text-slate-600">
              Pindai QR untuk verifikasi keaslian dokumen
            </p>
          </div>

          <div className="text-center space-y-16">
            <div>
              <p>
                Jombang,{' '}
                {new Date().toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
              <p className="font-bold">Ketua {profil?.nama_wilayah || 'RW 07 Perum Denanyar Indah'}</p>
            </div>
            <p className="font-bold underline uppercase">
              {profil?.nama_ketua_rw || 'H. AHMAD FAUZI, S.E.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}