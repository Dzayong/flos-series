'use client';

/**
 * components/CartButton.tsx
 * Ikon cart di navbar dengan badge jumlah item
 *
 * Sync dengan localStorage cart secara real-time
 */

import { ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { getCart, getCartCount } from '@/lib/cart';
import { Button } from '@/components/ui/button';

export default function CartButton() {
  const locale = useLocale();
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Hitung cart saat pertama kali mount
    setCount(getCartCount(getCart()));

    // Listen storage event untuk sync antar tab
    function onStorage(e: StorageEvent) {
      if (e.key === 'flos_cart') {
        setCount(getCartCount(getCart()));
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <Link href={`/${locale}/checkout`}>
      <Button
        variant="ghost"
        size="icon"
        className="relative rounded-full text-flos-text hover:bg-flos-pink/20 hover:text-flos-pink transition-colors"
        aria-label={`Cart (${count} items)`}
      >
        <ShoppingBag className="h-5 w-5" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 bg-flos-pink text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
            {count > 99 ? '99+' : count}
          </span>
        )}
      </Button>
    </Link>
  );
}
