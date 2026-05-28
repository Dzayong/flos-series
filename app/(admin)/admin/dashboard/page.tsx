/**
 * app/(admin)/admin/dashboard/page.tsx
 * URL: /admin/dashboard — Overview stats toko
 */

import { isAdminAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getProducts, getOrders } from '@/lib/sheets';
import { Package, ShoppingBag, TrendingUp, Clock, ArrowUpRight } from 'lucide-react';
import { formatRupiah } from '@/lib/whatsapp';
import Link from 'next/link';

export const metadata = { title: 'Dashboard' };

// Cache 60 detik — tidak perlu real-time untuk dashboard stats
export const revalidate = 60;

export default async function AdminDashboardPage() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) redirect('/admin/login');

  const [products, orders] = await Promise.all([
    getProducts().catch(() => []),
    getOrders().catch(() => []),
  ]);

  const totalProducts     = products.length;
  const readyProducts     = products.filter((p) => p.stock === 'Ready').length;
  const limitedProducts   = products.filter((p) => p.stock === 'Limited').length;
  const habisProducts     = products.filter((p) => p.stock === 'Habis').length;

  const totalOrders       = orders.length;
  const omsetTotal        = orders.reduce((sum, o) => sum + o.total, 0);

  const now               = new Date();
  const thisMonth         = now.toISOString().slice(0, 7);
  const lastMonth         = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString().slice(0, 7);

  const ordersThisMonth   = orders.filter((o) => o.created.startsWith(thisMonth));
  const ordersLastMonth   = orders.filter((o) => o.created.startsWith(lastMonth));
  const omsetBulanIni     = ordersThisMonth.reduce((sum, o) => sum + o.total, 0);
  const omsetLastMonth    = ordersLastMonth.reduce((sum, o) => sum + o.total, 0);

  const omsetGrowth       = omsetLastMonth > 0
    ? Math.round(((omsetBulanIni - omsetLastMonth) / omsetLastMonth) * 100)
    : null;

  const recentOrders      = [...orders].reverse().slice(0, 8);

  const stats = [
    {
      label:   'Total Produk',
      value:   totalProducts,
      sub:     `${readyProducts} ready · ${limitedProducts} limited · ${habisProducts} habis`,
      icon:    Package,
      color:   'bg-flos-pink/10',
      iconColor: 'text-flos-pink',
      href:    '/admin/dashboard/products',
    },
    {
      label:   'Total Order',
      value:   totalOrders,
      sub:     `${ordersThisMonth.length} order bulan ini`,
      icon:    ShoppingBag,
      color:   'bg-flos-sage/10',
      iconColor: 'text-flos-sage',
      href:    '/admin/dashboard/orders',
    },
    {
      label:   'Omset Bulan Ini',
      value:   formatRupiah(omsetBulanIni),
      sub:     omsetGrowth !== null
        ? `${omsetGrowth >= 0 ? '+' : ''}${omsetGrowth}% vs bulan lalu`
        : `Total: ${formatRupiah(omsetTotal)}`,
      icon:    TrendingUp,
      color:   'bg-amber-100 dark:bg-amber-900/20',
      iconColor: 'text-amber-600 dark:text-amber-400',
      href:    '/admin/dashboard/orders',
      growth:  omsetGrowth,
    },
  ];

  return (
    <div className="flex flex-col gap-8">

      {/* Page header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-flos-text">Dashboard</h1>
        <p className="text-sm text-flos-text-secondary mt-1">
          Selamat datang kembali! Ini overview toko Flos.series hari ini.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white dark:bg-card rounded-2xl border border-border p-6 flex items-start gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${stat.color}`}>
              <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-flos-text-secondary">{stat.label}</p>
              <p className="text-2xl font-bold text-flos-text mt-0.5 truncate">{stat.value}</p>
              <p className={`text-xs mt-1 ${stat.growth !== undefined && stat.growth !== null && stat.growth >= 0 ? 'text-green-600' : stat.growth !== undefined && stat.growth !== null ? 'text-red-500' : 'text-flos-text-secondary'}`}>
                {stat.sub}
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-flos-text-secondary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
          </Link>
        ))}
      </div>

      {/* Stock overview */}
      <div className="bg-white dark:bg-card rounded-2xl border border-border p-6">
        <h2 className="font-semibold text-flos-text mb-4 flex items-center justify-between">
          Status Stok Produk
          <Link href="/admin/dashboard/products" className="text-xs text-flos-pink hover:underline font-normal">
            Kelola Produk →
          </Link>
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Ready',   count: readyProducts,   color: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' },
            { label: 'Limited', count: limitedProducts, color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
            { label: 'Habis',   count: habisProducts,   color: 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400' },
          ].map(({ label, count, color }) => (
            <div key={label} className={`rounded-xl px-4 py-3 text-center ${color}`}>
              <p className="text-2xl font-bold">{count}</p>
              <p className="text-xs font-medium mt-0.5">{label}</p>
            </div>
          ))}
        </div>
        {/* Progress bar stok */}
        {totalProducts > 0 && (
          <div className="mt-4">
            <div className="h-2 rounded-full bg-muted overflow-hidden flex">
              <div className="bg-green-500 h-full" style={{ width: `${(readyProducts / totalProducts) * 100}%` }} />
              <div className="bg-amber-400 h-full" style={{ width: `${(limitedProducts / totalProducts) * 100}%` }} />
              <div className="bg-red-400 h-full" style={{ width: `${(habisProducts / totalProducts) * 100}%` }} />
            </div>
            <p className="text-xs text-flos-text-secondary mt-2">{totalProducts} produk terdaftar total</p>
          </div>
        )}
      </div>

      {/* Recent orders table */}
      <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h2 className="font-semibold text-flos-text flex items-center gap-2">
            <Clock className="h-4 w-4 text-flos-pink" />
            Order Terbaru
          </h2>
          <Link href="/admin/dashboard/orders" className="text-xs text-flos-pink hover:underline">
            Lihat Semua →
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="text-center py-12 text-flos-text-secondary">
            <ShoppingBag className="h-10 w-10 mx-auto mb-3 opacity-20" />
            <p className="text-sm">Belum ada order masuk</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-flos-cream/50 dark:bg-muted/30 text-left text-xs text-flos-text-secondary border-b border-border">
                  <th className="px-5 py-3 font-medium">ID</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium hidden md:table-cell">Items</th>
                  <th className="px-5 py-3 font-medium text-right">Total</th>
                  <th className="px-5 py-3 font-medium hidden sm:table-cell">Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-border/40 hover:bg-flos-cream/20 dark:hover:bg-muted/20 transition-colors"
                  >
                    <td className="px-5 py-3 font-mono text-xs text-flos-text-secondary">
                      #{order.id}
                    </td>
                    <td className="px-5 py-3 font-medium text-flos-text">{order.customerName}</td>
                    <td className="px-5 py-3 text-flos-text-secondary hidden md:table-cell">
                      <span className="truncate block max-w-[200px]">{order.items}</span>
                    </td>
                    <td className="px-5 py-3 font-semibold text-flos-text text-right whitespace-nowrap">
                      {formatRupiah(order.total)}
                    </td>
                    <td className="px-5 py-3 text-flos-text-secondary text-xs hidden sm:table-cell whitespace-nowrap">
                      {order.created}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
