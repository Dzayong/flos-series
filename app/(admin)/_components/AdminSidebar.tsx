'use client';

/**
 * AdminSidebar.tsx — Sidebar navigasi admin panel
 *
 * Desktop : sidebar tetap 240px di sebelah kiri
 * Mobile  : drawer yang bisa dibuka/tutup via hamburger
 */

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Flower2,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/admin/dashboard',          label: 'Dashboard',  icon: LayoutDashboard },
  { href: '/admin/dashboard/products', label: 'Produk',     icon: Package },
  { href: '/admin/dashboard/orders',   label: 'Orders',     icon: ShoppingBag },
  { href: '/admin/dashboard/settings', label: 'Settings',   icon: Settings },
];

function SidebarContent({
  pathname,
  onLogout,
  onClose,
}: {
  pathname: string;
  onLogout: () => void;
  onClose?: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-border">
        <Link href="/admin/dashboard" onClick={onClose} className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-flos-pink/15 rounded-xl flex items-center justify-center group-hover:bg-flos-pink/25 transition-colors">
            <Flower2 className="h-4 w-4 text-flos-pink" />
          </div>
          <div className="leading-tight">
            <p className="font-heading text-sm font-bold text-flos-text">
              Flos<span className="text-flos-pink">.</span>series
            </p>
            <p className="text-[10px] text-flos-text-secondary font-medium tracking-wide uppercase">Admin Panel</p>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="text-flos-text-secondary hover:text-flos-text transition-colors p-1">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        <p className="text-[10px] font-semibold text-flos-text-secondary uppercase tracking-widest px-3 mb-2">
          Menu
        </p>
        {navItems.map((item) => {
          const isActive =
            item.href === '/admin/dashboard'
              ? pathname === '/admin/dashboard'
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group',
                isActive
                  ? 'bg-flos-pink/10 text-flos-pink'
                  : 'text-flos-text-secondary hover:text-flos-text hover:bg-muted'
              )}
            >
              <item.icon
                className={cn(
                  'h-4 w-4 flex-shrink-0 transition-transform',
                  isActive ? 'text-flos-pink' : 'group-hover:scale-110'
                )}
              />
              <span className="flex-1">{item.label}</span>
              {isActive && <ChevronRight className="h-3 w-3 text-flos-pink/60" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer — logout */}
      <div className="px-3 py-4 border-t border-border">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-flos-text-secondary hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all group"
        >
          <LogOut className="h-4 w-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
          Logout
        </button>
      </div>
    </div>
  );
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch('/api/auth?action=logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <>
      {/* ── Desktop Sidebar ── */}
      <aside className="hidden lg:flex flex-col fixed top-0 left-0 h-full w-60 bg-white dark:bg-card border-r border-border z-40 shadow-sm">
        <SidebarContent pathname={pathname} onLogout={handleLogout} />
      </aside>

      {/* ── Mobile Topbar ── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white dark:bg-card border-b border-border h-14 flex items-center justify-between px-4 shadow-sm">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-xl text-flos-text-secondary hover:text-flos-text hover:bg-muted transition-colors"
          aria-label="Buka menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <Flower2 className="h-5 w-5 text-flos-pink" />
          <span className="font-heading text-sm font-bold text-flos-text">
            Flos<span className="text-flos-pink">.</span>series
            <span className="text-xs text-flos-text-secondary font-sans ml-1">Admin</span>
          </span>
        </div>
        <div className="w-9" /> {/* spacer */}
      </header>

      {/* ── Mobile Drawer Overlay ── */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          onClick={() => setMobileOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

          {/* Drawer */}
          <div
            className="relative w-64 bg-white dark:bg-card h-full shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent
              pathname={pathname}
              onLogout={handleLogout}
              onClose={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
