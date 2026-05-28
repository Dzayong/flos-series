/**
 * Admin Orders — view semua order dari Sheets
 */

import { isAdminAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getOrders } from '@/lib/sheets';
import AdminNav from '../../_components/AdminNav';
import { formatRupiah } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

export const metadata = { title: 'Daftar Order' };

export default async function AdminOrdersPage() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) redirect('/admin/login');

  const orders = await getOrders().catch(() => []);
  const sortedOrders = [...orders].reverse(); // Terbaru di atas

  return (
    <div className="min-h-screen bg-flos-cream dark:bg-background">
      <AdminNav />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20">

        <div className="mb-6">
          <h1 className="font-heading text-2xl font-bold text-flos-text">Daftar Order</h1>
          <p className="text-sm text-flos-text-secondary">{orders.length} total order</p>
        </div>

        <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-flos-cream/50 dark:bg-muted/30 text-left text-flos-text-secondary border-b border-border">
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">No. WA</th>
                  <th className="px-4 py-3 font-medium">Items</th>
                  <th className="px-4 py-3 font-medium">Wrapping</th>
                  <th className="px-4 py-3 font-medium">Kartu</th>
                  <th className="px-4 py-3 font-medium text-right">Total</th>
                  <th className="px-4 py-3 font-medium">Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {sortedOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-12 text-flos-text-secondary">
                      Belum ada order masuk
                    </td>
                  </tr>
                ) : (
                  sortedOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border/50 hover:bg-flos-cream/20 dark:hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 text-flos-text-secondary font-mono">#{order.id}</td>
                      <td className="px-4 py-3 font-medium text-flos-text">{order.customerName}</td>
                      <td className="px-4 py-3">
                        <a
                          href={`https://wa.me/${order.customerPhone}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-flos-sage hover:underline"
                        >
                          {order.customerPhone}
                        </a>
                      </td>
                      <td className="px-4 py-3 text-flos-text-secondary max-w-[200px]">
                        <span className="truncate block">{order.items}</span>
                        {order.customNote && (
                          <span className="text-xs text-flos-text-light italic block mt-0.5">{order.customNote}</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', order.wrapping === 'None' ? 'bg-muted text-muted-foreground' : order.wrapping === 'Premium' ? 'bg-flos-pink/10 text-flos-pink' : 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400')}>
                          {order.wrapping}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', order.kartuUcapan === 'Ya' ? 'bg-flos-sage/15 text-flos-sage' : 'bg-muted text-muted-foreground')}>
                          {order.kartuUcapan}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-flos-text text-right whitespace-nowrap">
                        {formatRupiah(order.total)}
                      </td>
                      <td className="px-4 py-3 text-flos-text-secondary whitespace-nowrap">{order.created}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}
