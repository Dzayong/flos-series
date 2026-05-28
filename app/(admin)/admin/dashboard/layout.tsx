/**
 * app/(admin)/admin/dashboard/layout.tsx
 * Layout untuk semua halaman dashboard admin.
 * Menambahkan sidebar kiri + padding konten.
 *
 * Login page TIDAK pakai layout ini (ada di /admin/login di luar folder ini).
 */

import AdminSidebar from '../../_components/AdminSidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-flos-cream dark:bg-background">
      <AdminSidebar />

      {/* Konten — di desktop: geser kanan sejauh lebar sidebar (240px = lg:ml-60) */}
      <main className="lg:ml-60 pt-14 lg:pt-0 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
