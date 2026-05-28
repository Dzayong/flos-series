/**
 * lib/auth.ts
 * Admin authentication — simple email + password
 *
 * Kenapa tidak pakai OAuth/NextAuth?
 * → MVP sederhana, hanya 1 admin, tidak perlu kompleks
 *
 * Cara kerja:
 * - Kredensial disimpan di .env (ADMIN_EMAIL + ADMIN_PASSWORD_HASH)
 * - Password di-hash dengan bcrypt sebelum disimpan ke .env
 * - Session disimpan di httpOnly cookie (server-side)
 */

import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

// .trim() untuk handle Windows \r\n line endings di .env.local
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL ?? '').trim();

// Hash disimpan sebagai Base64 di env agar karakter $ tidak di-expand oleh dotenv parser
// Decode: base64 → string bcrypt hash asli
const ADMIN_PASSWORD_HASH = Buffer.from(
  (process.env.ADMIN_PASSWORD_HASH_B64 ?? '').trim(),
  'base64'
).toString('utf8').trim();
const SESSION_COOKIE = 'flos_admin_session';
const SESSION_SECRET = process.env.SESSION_SECRET ?? 'flos-series-secret-change-this';

/**
 * Verifikasi login admin
 * Return true jika email + password cocok
 */
export async function verifyAdminLogin(
  email: string,
  password: string
): Promise<boolean> {
  if (email !== ADMIN_EMAIL) return false;
  const isValid = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
  return isValid;
}

/**
 * Set session cookie setelah login berhasil
 * httpOnly = tidak bisa diakses JavaScript → lebih aman
 */
export async function setAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  // Session token sederhana: timestamp + secret hash
  const token = Buffer.from(`${Date.now()}:${SESSION_SECRET}`).toString('base64');
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24, // 24 jam
    path: '/',
  });
}

/**
 * Cek apakah request dari admin yang sudah login
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return false;

  try {
    const decoded = Buffer.from(token, 'base64').toString('utf8');
    const [timestamp] = decoded.split(':');
    const sessionAge = Date.now() - Number(timestamp);
    // Session expire setelah 24 jam
    return sessionAge < 1000 * 60 * 60 * 24;
  } catch {
    return false;
  }
}

/**
 * Hapus session (logout)
 */
export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

/**
 * UTILITY: Hash password untuk pertama kali setup
 * Jalankan sekali di terminal: node -e "require('./lib/auth').hashPassword('password123').then(console.log)"
 * Simpan hasilnya ke .env sebagai ADMIN_PASSWORD_HASH
 */
export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}
