/**
 * app/(admin)/layout.tsx — Admin Layout
 *
 * Semua halaman admin dibungkus layout ini.
 * Tidak ada locale prefix — admin hanya satu bahasa (Indonesia).
 */

import type { Metadata } from 'next';
import Toaster from '@/components/Toaster';

export const metadata: Metadata = {
  title: {
    default: 'Admin — Flos.series',
    template: '%s | Admin Flos.series',
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {children}
      <Toaster />
    </div>
  );
}
