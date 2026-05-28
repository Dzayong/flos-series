/**
 * app/[locale]/product/[id]/page.tsx — Product Detail Page
 */

import { getProductById, getProducts } from '@/lib/sheets';
import { notFound } from 'next/navigation';
import ProductDetailClient from './_ProductDetailClient';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await getProductById(id);
    if (!product) return { title: 'Produk tidak ditemukan' };
    return {
      title: product.nama,
      description: product.deskripsi,
      openGraph: { images: [product.foto_url] },
    };
  } catch {
    return { title: 'Produk' };
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { id, locale } = await params;

  let product = null;
  try {
    product = await getProductById(id);
  } catch {
    // Sheet error
  }

  if (!product) notFound();

  return <ProductDetailClient product={product} locale={locale} />;
}
