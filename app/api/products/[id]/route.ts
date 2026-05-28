/**
 * app/api/products/[id]/route.ts
 * PUT + DELETE untuk satu produk (admin only)
 *
 * PUT    /api/products/1  → Update produk
 * DELETE /api/products/1  → Hapus produk
 */

import { NextRequest, NextResponse } from 'next/server';
import { updateProduct, deleteProduct } from '@/lib/sheets';
import { isAdminAuthenticated } from '@/lib/auth';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await req.json();
    await updateProduct({ ...body, id });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[API /products PUT]', err);
    return NextResponse.json({ success: false, error: 'Gagal update produk' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    await deleteProduct(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[API /products DELETE]', err);
    return NextResponse.json({ success: false, error: 'Gagal hapus produk' }, { status: 500 });
  }
}
