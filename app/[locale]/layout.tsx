/**
 * app/[locale]/layout.tsx — Locale Layout
 *
 * Layout untuk semua halaman customer yang punya prefix locale (/id/... atau /en/...).
 * Di sini kita setup NextIntlClientProvider agar komponen bisa pakai useTranslations().
 */

import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Toaster from '@/components/Toaster';

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

// Generate metadata berdasarkan locale
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });

  return {
    title: 'Flos.series — Toko Bunga Premium',
    description: t('subtitle'),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Jika locale tidak valid, tampilkan 404
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Ambil semua pesan terjemahan untuk locale ini
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster />
      </div>
    </NextIntlClientProvider>
  );
}
