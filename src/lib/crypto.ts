import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';

function getKey(): Buffer {
  const hexKey = process.env.NIK_ENCRYPTION_KEY;
  if (!hexKey || hexKey.length !== 64) {
    throw new Error('NIK_ENCRYPTION_KEY harus berupa 64 karakter hex (32 byte).');
  }
  return Buffer.from(hexKey, 'hex');
}

// Mengenkripsi NIK sebelum masuk ke database
export function encryptNIK(nik: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGORITHM, getKey(), iv);
  const encrypted = Buffer.concat([cipher.update(nik, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
}

// Mendekripsi NIK (HANYA dipanggil di API Admin yang terautentikasi)
export function decryptNIK(payload: string): string {
  const [ivHex, authTagHex, encryptedHex] = payload.split(':');
  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    getKey(),
    Buffer.from(ivHex, 'hex')
  );
  decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encryptedHex, 'hex')),
    decipher.final(),
  ]);
  return decrypted.toString('utf8');
}

// Hash satu arah untuk pencarian tanpa membuka NIK asli
export function hashNIK(nik: string): string {
  return crypto.createHash('sha256').update(nik).digest('hex');
}

// Sensor NIK untuk tampilan publik/verifikasi QR (Contoh: 351709******0004)
export function maskNIK(nik: string): string {
  if (nik.length < 10) return '****************';
  return `${nik.slice(0, 6)}******${nik.slice(-4)}`;
}