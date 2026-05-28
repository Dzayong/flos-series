/** TEMPORARY DEBUG — hapus setelah login berhasil */
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

export async function GET() {
  const email  = (process.env.ADMIN_EMAIL ?? '').trim();
  const b64    = (process.env.ADMIN_PASSWORD_HASH_B64 ?? '').trim();
  const hash   = Buffer.from(b64, 'base64').toString('utf8').trim();

  let verify = false;
  try { verify = await bcrypt.compare('flos2025admin', hash); } catch {}

  return NextResponse.json({
    email, emailLen: email.length,
    b64Len: b64.length,
    hashLen: hash.length,
    hashFirst7: hash.slice(0, 7),
    verifyResult: verify,
  });
}
