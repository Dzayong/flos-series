'use client';

/**
 * AdminNav.tsx — Sidebar/topbar navigasi admin
 */

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Flower2, LayoutDashboard, Package, ShoppingBag, Settings, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/dashboard/products', label: 'Produk', icon: Package },
  { href: '/admin/dashboard/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/admin/dashboard/settings', label: 'Settings', icon: Settings },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth?action=logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <Flower2 className="h-6 w-6 text-flos-pink" />
            <span className="font-heading text-lg font-semibold text-flos-text">
              Flos<span className="text-flos-pink">.</span>series
              <span className="text-xs text-flos-text-secondary font-sans ml-2">Admin</span>
            </span>
          </div>

          {/* Nav links */}
          <div className="hidden sm:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                  pathname === item.href
                    ? 'bg-flos-pink/10 text-flos-pink'
                    : 'text-flos-text-secondary hover:text-flos-text hover:bg-muted'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </div>

          {/* Logout */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="gap-2 text-flos-text-secondary hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>

        </div>
      </div>
    </nav>
  );
}
