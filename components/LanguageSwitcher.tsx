'use client';

/**
 * components/LanguageSwitcher.tsx
 * Toggle antara Bahasa Indonesia dan English
 *
 * Menggunakan next-intl routing untuk ganti locale di URL
 * Contoh: /id/catalog → /en/catalog
 */

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale() {
    const newLocale = locale === 'id' ? 'en' : 'id';
    // Ganti prefix locale di pathname
    // Contoh: "/id/catalog" → "/en/catalog"
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={switchLocale}
      className="rounded-full text-sm font-medium text-flos-text hover:bg-flos-sage/20 hover:text-flos-sage transition-colors px-3"
      aria-label="Switch language"
    >
      {locale === 'id' ? 'EN' : 'ID'}
    </Button>
  );
}
