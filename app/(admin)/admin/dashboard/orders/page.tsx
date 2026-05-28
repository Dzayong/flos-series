/**
 * app/(admin)/admin/dashboard/orders/page.tsx
 * URL: /admin/dashboard/orders — Daftar semua order
 */

import { isAdminAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getOrders } from '@/lib/sheets';
import { formatRupiah } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';
import { ShoppingBag, MessageCircle } from 'lucide-react';

export const metadata = { title: 'Daftar Order' };

// Cache 30 detik — orders lebih sering update
export const revalidate = 30;

const wrappingColors: Record<string, string> = {
  None:      'bg-muted text-muted-foreground',
  Premium:   'bg-flos-pink/10 text-flos-pink',
  'Gift Box':'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
};

export default async function AdminOrdersPage() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) redirect('/admin/login');

  const orders       = await getOrders().catch(() => []);
  const sortedOrders = [...orders].reverse();

  // Stats ringkas
  const omsetTotal   = orders.reduce((sum, o) => sum + o.total, 0);
  const thisMonth    = new Date().toISOString().slice(0, 7);
  const monthOrders  = orders.filter((o) => o.created.startsWith(thisMonth));
  const omsetMonth   = monthOrders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-flos-text">Daftar Order</h1>
        <p className="text-sm text-flos-text-secondary mt-1">
          {orders.length} total order · {monthOrders.length} bulan ini
        </p>
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white dark:bg-card rounded-2xl border border-border p-5">
          <p className="text-xs text-flos-text-secondary uppercase tracking-wider font-medium">Omset Bulan Ini</p>
          <p className="text-2xl font-bold text-flos-text mt-1">{formatRupiah(omsetMonth)}</p>
          <p className="text-xs text-flos-text-secondary mt-0.5">{monthOrders.length} order</p>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl border border-border p-5">
          <p className="text-xs text-flos-text-secondary uppercase tracking-wider font-medium">Total Omset</p>
          <p className="text-2xl font-bold text-flos-text mt-1">{formatRupiah(omsetTotal)}</p>
          <p className="text-xs text-flos-text-secondary mt-0.5">{orders.length} order</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
        {sortedOrders.length === 0 ? (
          <div className="text-center py-16 text-flos-text-secondary flex flex-col items-center gap-3">
            <ShoppingBag className="h-12 w-12 opacity-20" />
            <div>
              <p className="font-medium">Belum ada order masuk</p>
              <p className="text-xs mt-1">Order dari pelanggan akan muncul di sini</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-flos-cream/50 dark:bg-muted/30 text-left text-xs text-flos-text-secondary border-b border-border">
                  <th className="px-5 py-3 font-semibold uppercase tracking-wider">ID</th>
                  <th className="px-5 py-3 font-semibold uppercase tracking-wider">Customer</th>
                  <th className="px-5 py-3 font-semibold uppercase tracking-wider">No. WA</th>
                  <th className="px-5 py-3 font-semibold uppercase tracking-wider hidden lg:table-cell">Items</th>
                  <th className="px-5 py-3 font-semibold uppercase tracking-wider hidden md:table-cell">Wrapping</th>
                  <th className="px-5 py-3 font-semibold uppercase tracking-wider hidden md:table-cell">Kartu</th>
                  <th className="px-5 py-3 font-semibold uppercase tracking-wider text-right">Total</th>
                  <th className="px-5 py-3 font-semibold uppercase tracking-wider hidden sm:table-cell">Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {sortedOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-border/40 hover:bg-flos-cream/20 dark:hover:bg-muted/20 transition-colors"
                  >
                    <td className="px-5 py-4 font-mono text-xs text-flos-text-secondary">
                      #{order.id}
                    </td>
                    <td className="px-5 py-4 font-medium text-flos-text">
                      {order.customerName}
                    </td>
                    <td className="px-5 py-4">
                      <a
                        href={`https://wa.me/${order.customerPhone}?text=Halo%20${encodeURIComponent(order.customerName)}%2C%20terima%20kasih%20sudah%20order%20di%20Flos.series%20%F0%9F%8C%B8`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-flos-sage hover:text-flos-sage/80 transition-colors group"
                        title="Chat via WhatsApp"
                      >
                        <MessageCircle className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                        <span className="text-xs">{order.customerPhone}</span>
                      </a>
                    </td>
                    <td className="px-5 py-4 text-flos-text-secondary hidden lg:table-cell">
                      <span className="truncate block max-w-[200px] text-xs">{order.items}</span>
                      {order.customNote && (
                        <span className="text-xs text-flos-text-secondary italic block mt-0.5">
                          ✏️ {order.customNote}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className={cn(
                        'text-xs font-semibold px-2.5 py-1 rounded-full',
                        wrappingColors[order.wrapping] ?? 'bg-muted text-muted-foreground'
                      )}>
                        {order.wrapping}
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className={cn(
                        'text-xs font-semibold px-2.5 py-1 rounded-full',
                        order.kartuUcapan === 'Ya'
                          ? 'bg-flos-sage/15 text-flos-sage'
                          : 'bg-muted text-muted-foreground'
                      )}>
                        {order.kartuUcapan}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold text-flos-text text-right whitespace-nowrap">
                      {formatRupiah(order.total)}
                    </td>
                    <td className="px-5 py-4 text-flos-text-secondary text-xs whitespace-nowrap hidden sm:table-cell">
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
