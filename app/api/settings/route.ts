/**
 * app/api/settings/route.ts
 * GET (publik) + PATCH (admin)
 *
 * GET   /api/settings         → Ambil semua settings
 * PATCH /api/settings         → Update satu atau beberapa setting
 */

import { NextRequest, NextResponse } from 'next/server';
import { getSettings, updateSetting } from '@/lib/sheets';
import { isAdminAuthenticated } from '@/lib/auth';

export const revalidate = 300; // cache 5 menit

export async function GET() {
  try {
    const settings = await getSettings();
    return NextResponse.json({ success: true, data: settings });
  } catch (err) {
    console.error('[API /settings GET]', err);
    return NextResponse.json({ success: false, error: 'Gagal mengambil settings' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json() as Record<string, string>;
    // Update setiap key-value yang dikirim
    await Promise.all(
      Object.entries(body).map(([key, value]) => updateSetting(key, value))
    );
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[API /settings PATCH]', err);
    return NextResponse.json({ success: false, error: 'Gagal update settings' }, { status: 500 });
  }
}
