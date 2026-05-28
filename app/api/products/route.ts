/**
 * app/api/products/route.ts
 * REST API untuk Products — GET (publik) + POST (admin)
 *
 * GET  /api/products        → Ambil semua produk
 * GET  /api/products?id=1   → Ambil satu produk
 * POST /api/products        → Buat produk baru (admin only)
 */

import { NextRequest, NextResponse } from 'next/server';
import { getProducts, getProductById, createProduct } from '@/lib/sheets';
import { isAdminAuthenticated } from '@/lib/auth';

// Cache di server selama 5 menit (sesuai rate limit Google Sheets)
export const revalidate = 300;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (id) {
      const product = await getProductById(id);
      if (!product) {
        return NextResponse.json({ success: false, error: 'Produk tidak ditemukan' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: product });
    }

    const products = await getProducts();
    return NextResponse.json({ success: true, data: products });
  } catch (err) {
    console.error('[API /products GET]', err);
    return NextResponse.json({ success: false, error: 'Gagal mengambil data produk' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  // Hanya admin yang boleh buat produk
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const product = await createProduct(body);
    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (err) {
    console.error('[API /products POST]', err);
    return NextResponse.json({ success: false, error: 'Gagal membuat produk' }, { status: 500 });
  }
}
