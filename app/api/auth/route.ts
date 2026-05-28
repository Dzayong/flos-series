/**
 * app/api/auth/route.ts
 * POST /api/auth/login   → Login admin
 * POST /api/auth/logout  → Logout admin
 */

import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminLogin, setAdminSession, clearAdminSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get('action') ?? 'login';

  if (action === 'logout') {
    await clearAdminSession();
    return NextResponse.json({ success: true });
  }

  // Login
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ success: false, error: 'Email dan password wajib diisi' }, { status: 400 });
    }

    const valid = await verifyAdminLogin(email, password);
    if (!valid) {
      return NextResponse.json({ success: false, error: 'Email atau password salah' }, { status: 401 });
    }

    await setAdminSession();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[API /auth POST]', err);
    return NextResponse.json({ success: false, error: 'Login gagal' }, { status: 500 });
  }
}
