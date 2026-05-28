/**
 * app/api/upload/route.ts
 * POST /api/upload — Upload gambar ke ImgBB (admin only)
 *
 * Kenapa lewat API route, bukan langsung dari browser?
 * → API key ImgBB harus di server, tidak boleh expose ke client
 */

import { NextRequest, NextResponse } from 'next/server';
import { uploadToImgBB } from '@/lib/imgbb';
import { isAdminAuthenticated } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('image') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'Tidak ada file yang dikirim' }, { status: 400 });
    }

    // Validasi ukuran: max 32MB
    if (file.size > 32 * 1024 * 1024) {
      return NextResponse.json({ success: false, error: 'File terlalu besar (max 32MB)' }, { status: 400 });
    }

    // Validasi tipe file
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ success: false, error: 'Format file tidak didukung' }, { status: 400 });
    }

    const result = await uploadToImgBB(file, file.name);
    return NextResponse.json({ success: true, data: result });
  } catch (err) {
    console.error('[API /upload POST]', err);
    return NextResponse.json({ success: false, error: 'Gagal upload gambar' }, { status: 500 });
  }
}
