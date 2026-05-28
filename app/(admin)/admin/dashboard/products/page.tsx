/**
 * app/(admin)/admin/dashboard/products/page.tsx
 * URL: /admin/dashboard/products — Manajemen produk
 */

import { isAdminAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getProducts } from '@/lib/sheets';
import ProductsClient from './ProductsClient';

export const metadata = { title: 'Manajemen Produk' };

// Cache 120 detik — produk jarang berubah
export const revalidate = 120;

export default async function AdminProductsPage() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) redirect('/admin/login');

  const products = await getProducts().catch(() => []);

  return <ProductsClient initialProducts={products} />;
}
