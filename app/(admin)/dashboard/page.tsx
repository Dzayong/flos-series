/**
 * app/(admin)/dashboard/page.tsx — Admin Dashboard
 * Stats overview: total produk, total order, omset bulan ini
 */

import { isAdminAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getProducts, getOrders } from '@/lib/sheets';
import AdminNav from '../_components/AdminNav';
import { Package, ShoppingBag, TrendingUp, Flower2 } from 'lucide-react';
import { formatRupiah } from '@/lib/whatsapp';

export default async function DashboardPage() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) redirect('/admin/login');

  // Fetch data stats
  const [products, orders] = await Promise.all([
    getProducts().catch(() => []),
    getOrders().catch(() => []),
  ]);

  // Kalkulasi stats
  const totalProducts = products.length;
  const readyProducts = products.filter((p) => p.stock === 'Ready').length;
  const totalOrders = orders.length;
  const omsetTotal = orders.reduce((sum, o) => sum + o.total, 0);

  // Order bulan ini
  const thisMonth = new Date().toISOString().slice(0, 7);
  const ordersThisMonth = orders.filter((o) => o.created.startsWith(thisMonth));
  const omsetBulanIni = ordersThisMonth.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    {
      label: 'Total Produk',
      value: totalProducts,
      sub: `${readyProducts} ready`,
      icon: Package,
      color: 'bg-flos-pink/10 text-flos-pink',
    },
    {
      label: 'Total Order',
      value: totalOrders,
      sub: `${ordersThisMonth.length} bulan ini`,
      icon: ShoppingBag,
      color: 'bg-flos-sage/10 text-flos-sage',
    },
    {
      label: 'Omset Bulan Ini',
      value: formatRupiah(omsetBulanIni),
      sub: `Total: ${formatRupiah(omsetTotal)}`,
      icon: TrendingUp,
      color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
    },
  ];

  return (
    <div className="min-h-screen bg-flos-cream dark:bg-background">
      <AdminNav />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Flower2 className="h-5 w-5 text-flos-pink" />
            <h1 className="font-heading text-2xl font-bold text-flos-text">Dashboard</h1>
          </div>
          <p className="text-flos-text-secondary text-sm">Overview toko Flos.series</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-card rounded-2xl border border-border p-6 flex items-start gap-4"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-flos-text-secondary">{stat.label}</p>
                <p className="text-2xl font-bold text-flos-text mt-0.5">{stat.value}</p>
                <p className="text-xs text-flos-text-light mt-0.5">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Order terbaru */}
        <div className="bg-white dark:bg-card rounded-2xl border border-border p-6">
          <h2 className="font-semibold text-flos-text mb-4">Order Terbaru</h2>
          {orders.length === 0 ? (
            <p className="text-flos-text-secondary text-sm py-8 text-center">Belum ada order</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-flos-text-secondary border-b border-border">
                    <th className="pb-3 font-medium">ID</th>
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Items</th>
                    <th className="pb-3 font-medium text-right">Total</th>
                    <th className="pb-3 font-medium">Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(-10).reverse().map((order) => (
                    <tr key={order.id} className="border-b border-border/50 hover:bg-flos-cream/30 dark:hover:bg-muted/20 transition-colors">
                      <td className="py-3 text-flos-text-secondary">#{order.id}</td>
                      <td className="py-3 font-medium text-flos-text">{order.customerName}</td>
                      <td className="py-3 text-flos-text-secondary truncate max-w-[200px]">{order.items}</td>
                      <td className="py-3 font-semibold text-flos-text text-right">{formatRupiah(order.total)}</td>
                      <td className="py-3 text-flos-text-secondary">{order.created}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}
