/**
 * app/api/orders/route.ts
 * POST (publik — dari checkout) + GET (admin only)
 *
 * GET  /api/orders  → Lihat semua order (admin)
 * POST /api/orders  → Buat order baru (dari checkout page)
 */

import { NextRequest, NextResponse } from 'next/server';
import { getOrders, createOrder } from '@/lib/sheets';
import { isAdminAuthenticated } from '@/lib/auth';

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const orders = await getOrders();
    return NextResponse.json({ success: true, data: orders });
  } catch (err) {
    console.error('[API /orders GET]', err);
    return NextResponse.json({ success: false, error: 'Gagal mengambil orders' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const order = await createOrder(body);
    return NextResponse.json({ success: true, data: order }, { status: 201 });
  } catch (err) {
    console.error('[API /orders POST]', err);
    return NextResponse.json({ success: false, error: 'Gagal membuat order' }, { status: 500 });
  }
}
