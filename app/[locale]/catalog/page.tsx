/**
 * app/[locale]/catalog/page.tsx — Halaman Katalog
 *
 * Fitur:
 * - Grid produk 3 kolom (desktop) / 2 (tablet) / 1 (mobile)
 * - Filter: ukuran (S/M/L), stok (Ready/Limited/Habis)
 * - Sort: terbaru, harga terendah, harga tertinggi
 * - Search by nama
 * - Skeleton loading
 */

import { getTranslations } from 'next-intl/server';
import { getProducts } from '@/lib/sheets';
import CatalogClient from './_CatalogClient';

interface Props {
  params: Promise<{ locale: string }>;
}

export const revalidate = 300;

export const metadata = {
  title: 'Katalog Produk',
};

export default async function CatalogPage({ params }: Props) {
  const { locale } = await params;

  let products: Awaited<ReturnType<typeof getProducts>> = [];
  try {
    products = await getProducts();
  } catch {
    // Error handled di client
  }

  return <CatalogClient products={products} locale={locale} />;
}
