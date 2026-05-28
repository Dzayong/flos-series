'use client';

/**
 * components/Footer.tsx
 * Footer minimal — nama toko, tagline, sosial link, copyright.
 *
 * Instagram: pakai inline SVG karena lucide-react v1.16 belum export Instagram.
 */

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Flower2, MessageCircle } from 'lucide-react';

/** Inline SVG Instagram icon */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const t = useTranslations('footer');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-flos-text dark:bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link href={`/${locale}`} className="flex items-center gap-2 group w-fit">
              <Flower2 className="h-6 w-6 text-flos-pink" />
              <span className="font-heading text-lg font-semibold text-white group-hover:text-flos-pink transition-colors">
                Flos<span className="text-flos-pink">.</span>series
              </span>
            </Link>
            <p className="font-accent text-2xl text-flos-pink/80 leading-tight">
              {t('tagline')}
            </p>
            <p className="text-sm text-white/60">
              {t('address')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider">
              Links
            </h3>
            <nav className="flex flex-col gap-2">
              <Link
                href={`/${locale}/catalog`}
                className="text-sm text-white/60 hover:text-flos-pink transition-colors"
              >
                {tCommon('see_all')} Produk
              </Link>
              <Link
                href={`/${locale}`}
                className="text-sm text-white/60 hover:text-flos-pink transition-colors"
              >
                Beranda
              </Link>
            </nav>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider">
              Social
            </h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/flos.series"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-flos-pink transition-colors"
                aria-label="Instagram Flos.series"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={`https://wa.me/6288979350440?text=Halo%20Flos.series%20%F0%9F%8C%B8`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-flos-sage transition-colors"
                aria-label="WhatsApp Flos.series"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-white/40">
            © {year} Flos.series. {t('rights')}.
          </p>
          <p className="text-xs text-white/30">
            Made with 🌸 in Bandung
          </p>
        </div>
      </div>
    </footer>
  );
}
