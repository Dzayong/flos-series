'use client';

/**
 * components/Navbar.tsx
 * Navbar utama — tampil di semua halaman customer
 *
 * Fitur:
 * - Logo + nama toko (dari kiri)
 * - Links navigasi (Katalog, Tentang)
 * - Cart icon dengan badge
 * - Language switcher (ID/EN)
 * - Dark mode toggle
 * - Mobile: hamburger menu
 * - Scroll effect: transparent → solid dengan shadow
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X, Flower2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import CartButton from './CartButton';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect: tambah shadow & background saat scroll
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: `/${locale}/catalog`, label: t('catalog') },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-background/95 backdrop-blur-sm shadow-sm border-b border-border'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 group"
            onClick={() => setMobileOpen(false)}
          >
            <Flower2 className="h-7 w-7 text-flos-pink group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-heading text-xl font-semibold text-flos-text group-hover:text-flos-pink transition-colors">
              Flos<span className="text-flos-pink">.</span>series
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-flos-text-secondary hover:text-flos-pink hover:bg-flos-pink/10 rounded-full transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop right side */}
          <div className="hidden md:flex items-center gap-1">
            <CartButton />
            <LanguageSwitcher />
            <ThemeToggle />
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="flex md:hidden items-center gap-1">
            <CartButton />
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-border bg-background/95 backdrop-blur-sm">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-flos-text-secondary hover:text-flos-pink hover:bg-flos-pink/10 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              {/* Mobile theme + language */}
              <div className="flex items-center gap-2 px-4 pt-3 border-t border-border mt-2">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
