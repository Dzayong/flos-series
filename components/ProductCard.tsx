'use client';

/**
 * components/ProductCard.tsx
 * Card produk untuk grid katalog
 *
 * Props:
 * - product: data produk dari Sheets
 * - onAddToCart: callback saat tombol add to cart diklik
 */

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { ShoppingBag, Package } from 'lucide-react';
import { Product, getPriceAfterDiscount } from '@/types';
import { formatRupiah } from '@/lib/whatsapp';
import { proxyUrl, isValidImageUrl } from '@/lib/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Props {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

// Badge warna untuk status stok
const stockConfig = {
  Ready: { label: 'Ready', className: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  Limited: { label: 'Limited', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  Habis: { label: 'Habis', className: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' },
};

// Badge warna untuk ukuran
const sizeConfig = {
  S: 'bg-flos-sage/20 text-flos-sage',
  M: 'bg-flos-pink/20 text-flos-pink',
  L: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
};

export default function ProductCard({ product, onAddToCart }: Props) {
  const t = useTranslations('product');
  const locale = useLocale();
  const [imgError, setImgError] = useState(false);
  const isHabis = product.stock === 'Habis';
  const hasDiskon = product.diskon > 0;
  const hargaFinal = getPriceAfterDiscount(product);
  const stock = stockConfig[product.stock];

  return (
    <div
      className={cn(
        'group relative bg-card rounded-xl sm:rounded-2xl overflow-hidden border border-border',
        'hover:shadow-lg hover:shadow-flos-pink/10 transition-all duration-300 hover:-translate-y-1',
        isHabis && 'opacity-75'
      )}
    >
      {/* Gambar produk */}
      <Link href={`/${locale}/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-flos-cream">
        {isValidImageUrl(product.foto_url) && !imgError ? (
          <Image
            src={proxyUrl(product.foto_url)}
            alt={product.nama}
            fill
            unoptimized
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-flos-pink/10">
            <Package className="h-8 w-8 sm:h-16 sm:w-16 text-flos-pink/40" />
          </div>
        )}

        {/* Badge diskon */}
        {hasDiskon && (
          <span className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 bg-flos-pink text-white text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
            -{product.diskon}%
          </span>
        )}

        {/* Badge habis overlay */}
        {isHabis && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="bg-white/90 text-red-600 text-xs sm:text-sm font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
              Habis
            </span>
          </div>
        )}
      </Link>

      {/* Info produk */}
      <div className="p-2 sm:p-4 flex flex-col gap-1 sm:gap-2">
        {/* Badges: ukuran + stok */}
        <div className="flex items-center gap-1 sm:gap-2">
          <span className={cn('text-[10px] sm:text-xs font-semibold px-1.5 sm:px-2 py-0.5 rounded-full', sizeConfig[product.ukuran])}>
            {product.ukuran}
          </span>
          <span className={cn('text-[10px] sm:text-xs font-medium px-1.5 sm:px-2 py-0.5 rounded-full', stock.className)}>
            {stock.label}
          </span>
        </div>

        {/* Nama produk */}
        <Link href={`/${locale}/product/${product.id}`}>
          <h3 className="font-heading font-semibold text-xs sm:text-base text-flos-text leading-snug hover:text-flos-pink transition-colors line-clamp-2">
            {product.nama}
          </h3>
        </Link>

        {/* Deskripsi — sembunyikan di mobile */}
        <p className="hidden sm:block text-xs text-flos-text-secondary line-clamp-2 leading-relaxed">
          {product.deskripsi}
        </p>

        {/* Harga */}
        <div className="flex items-baseline gap-1 sm:gap-2 mt-0.5 sm:mt-1">
          <span className="text-sm sm:text-lg font-bold text-flos-text">
            {formatRupiah(hargaFinal)}
          </span>
          {hasDiskon && (
            <span className="text-[10px] sm:text-sm text-flos-text-light line-through">
              {formatRupiah(product.harga)}
            </span>
          )}
        </div>

        {/* Tombol Add to Cart */}
        <Button
          size="sm"
          disabled={isHabis}
          onClick={() => onAddToCart?.(product)}
          className={cn(
            'w-full mt-0.5 sm:mt-1 rounded-lg sm:rounded-xl font-medium transition-all',
            'h-7 sm:h-9 text-xs sm:text-sm',
            isHabis
              ? 'opacity-50 cursor-not-allowed'
              : 'bg-flos-pink hover:bg-flos-pink/90 text-white shadow-sm hover:shadow-md'
          )}
        >
          <ShoppingBag className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-1.5" />
          <span className="hidden sm:inline">{isHabis ? 'Habis' : t('add_to_cart')}</span>
          <span className="sm:hidden">{isHabis ? 'Habis' : '+ Keranjang'}</span>
        </Button>
      </div>
    </div>
  );
}
