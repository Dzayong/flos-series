/**
 * app/layout.tsx — Root Layout
 *
 * Ini adalah layout paling luar yang membungkus seluruh aplikasi.
 * Di sini kita setup:
 * - Google Fonts (Playfair Display, DM Sans, Great Vibes)
 * - ThemeProvider (untuk dark/light mode toggle)
 * - Metadata default
 *
 * Catatan: i18n (NextIntlClientProvider) ada di app/[locale]/layout.tsx,
 * karena tiap locale bisa punya metadata berbeda.
 */

import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans, Great_Vibes } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import './globals.css';

// Playfair Display — untuk heading (elegan, serif)
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
});

// DM Sans — untuk body text (modern, clean)
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

// Great Vibes — hanya untuk tagline/accent (kursif mewah)
const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-great-vibes',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Flos.series — Toko Bunga Premium',
    template: '%s | Flos.series',
  },
  description: 'Toko bunga premium online untuk Bandung & Cimahi. Fresh flowers, delivered with love.',
  keywords: ['toko bunga', 'bunga bandung', 'florist bandung', 'bunga segar', 'bouquet'],
  openGraph: {
    type: 'website',
    siteName: 'Flos.series',
    title: 'Flos.series — Toko Bunga Premium',
    description: 'Toko bunga premium online untuk Bandung & Cimahi.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning           // Wajib untuk next-themes
      className={`${playfair.variable} ${dmSans.variable} ${greatVibes.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        {/*
          ThemeProvider dari next-themes
          - attribute="class"  → tambahkan class "dark" ke <html>
          - defaultTheme="light" → default light mode (sesuai requirement)
          - disableTransitionOnChange → cegah flash saat ganti theme
        */}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
