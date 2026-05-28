'use client';

/**
 * FeaturedProducts.tsx — Grid 6 produk featured di landing page
 * Dilengkapi scroll animation dengan stagger per card.
 */

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Product } from '@/types';
import { addToCart } from '@/lib/cart';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import AnimateOnScroll from '@/components/AnimateOnScroll';

interface Props {
  products: Product[];
  locale: string;
}

export default function FeaturedProducts({ products, locale }: Props) {
  const t = useTranslations('catalog');

  function handleAddToCart(product: Product) {
    addToCart(product, 1);
    window.dispatchEvent(new StorageEvent('storage', { key: 'flos_cart' }));
  }

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <AnimateOnScroll variant="fade-up" className="text-center mb-12">
          <p className="text-flos-pink font-medium text-sm uppercase tracking-widest mb-2">
            Koleksi Pilihan
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-flos-text mb-3">
            {t('title')}
          </h2>
          <p className="text-flos-text-secondary max-w-md mx-auto">
            {t('subtitle')}
          </p>
        </AnimateOnScroll>

        {products.length === 0 ? (
          <AnimateOnScroll variant="fade" className="text-center py-16 text-flos-text-secondary">
            <div className="text-6xl mb-4">🌸</div>
            <p className="text-lg font-medium">Koleksi sedang dipersiapkan</p>
            <p className="text-sm mt-1">Segera hadir untuk kamu!</p>
          </AnimateOnScroll>
        ) : (
          <>
            {/* Product grid dengan stagger animation */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {products.slice(0, 6).map((product, i) => (
                <AnimateOnScroll
                  key={product.id}
                  variant="fade-up"
                  delay={i * 0.1}
                  threshold={0.08}
                >
                  <ProductCard
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                </AnimateOnScroll>
              ))}
            </div>

            {/* Link ke katalog */}
            <AnimateOnScroll variant="fade-up" delay={0.3} className="text-center mt-12">
              <Link href={`/${locale}/catalog`}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-flos-pink text-flos-pink hover:bg-flos-pink hover:text-white gap-2 rounded-full px-8 hover:-translate-y-0.5 transition-all duration-200"
                >
                  {t('filter_all')} Koleksi
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </AnimateOnScroll>
          </>
        )}
      </div>
    </section>
  );
}
