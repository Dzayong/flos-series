/**
 * Admin Products Management — CRUD produk + upload foto ke ImgBB
 */

import { isAdminAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getProducts } from '@/lib/sheets';
import AdminNav from '../../_components/AdminNav';
import ProductsClient from './_ProductsClient';

export const metadata = { title: 'Manajemen Produk' };

export default async function AdminProductsPage() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) redirect('/admin/login');

  const products = await getProducts().catch(() => []);

  return (
    <div className="min-h-screen bg-flos-cream dark:bg-background">
      <AdminNav />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20">
        <ProductsClient initialProducts={products} />
      </main>
    </div>
  );
}
