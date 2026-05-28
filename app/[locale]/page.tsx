/**
 * app/[locale]/page.tsx — Landing Page
 *
 * Sections:
 * 1. Hero — tagline, judul, animasi Lottie, 2 CTA button
 * 2. Featured Products — 6 produk terbaru dari Sheets
 * 3. Why Choose Us — 3 keunggulan
 * 4. CTA Banner — ajak ke katalog
 */

import { getTranslations } from 'next-intl/server';
import { getProducts } from '@/lib/sheets';
import HeroSection from './_components/HeroSection';
import FeaturedProducts from './_components/FeaturedProducts';
import WhyChooseUs from './_components/WhyChooseUs';
import CTABanner from './_components/CTABanner';

export const revalidate = 300;

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function LandingPage({ params }: Props) {
  const { locale } = await params;

  // Fetch 6 produk terbaru untuk featured section
  // Error jangan crash halaman, cukup tampilkan empty state
  let featuredProducts: Awaited<ReturnType<typeof getProducts>> = [];
  try {
    const all = await getProducts();
    featuredProducts = all.slice(0, 6);
  } catch {
    // Sheets belum disetup atau error koneksi, tampilkan empty
  }

  return (
    <>
      <HeroSection locale={locale} />
      <FeaturedProducts products={featuredProducts} locale={locale} />
      <WhyChooseUs locale={locale} />
      <CTABanner locale={locale} />
    </>
  );
}
