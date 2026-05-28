'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ShoppingBag, ArrowLeft, Package, CheckCircle2 } from 'lucide-react';
import { Product, getPriceAfterDiscount } from '@/types';
import { addToCart } from '@/lib/cart';
import { formatRupiah } from '@/lib/whatsapp';
import { proxyUrl, isValidImageUrl } from '@/lib/image';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface Props {
  product: Product;
  locale: string;
}

const stockConfig = {
  Ready: { label: 'Tersedia', className: 'text-green-600 dark:text-green-400', dot: 'bg-green-500' },
  Limited: { label: 'Terbatas', className: 'text-amber-600 dark:text-amber-400', dot: 'bg-amber-500' },
  Habis: { label: 'Habis', className: 'text-red-500', dot: 'bg-red-500' },
};

export default function ProductDetailClient({ product, locale }: Props) {
  const t = useTranslations('product');
  const [customNote, setCustomNote] = useState('');
  const [added, setAdded] = useState(false);
  const isHabis = product.stock === 'Habis';
  const hasDiskon = product.diskon > 0;
  const hargaFinal = getPriceAfterDiscount(product);
  const stock = stockConfig[product.stock];

  function handleAddToCart() {
    if (isHabis) return;
    addToCart(product, 1, customNote || undefined);
    window.dispatchEvent(new StorageEvent('storage', { key: 'flos_cart' }));
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back button */}
        <Link
          href={`/${locale}/catalog`}
          className="inline-flex items-center gap-2 text-sm text-flos-text-secondary hover:text-flos-pink transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Katalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Gambar */}
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-flos-cream dark:bg-card">
            {isValidImageUrl(product.foto_url) ? (
              <Image
                src={proxyUrl(product.foto_url)}
                alt={product.nama}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="h-24 w-24 text-flos-pink/30" />
              </div>
            )}
            {hasDiskon && (
              <span className="absolute top-4 left-4 bg-flos-pink text-white text-sm font-bold px-3 py-1.5 rounded-full shadow">
                Diskon {product.diskon}%
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5">

            {/* Badges */}
            <div className="flex items-center gap-3">
              <span className="bg-flos-pink/15 text-flos-pink text-sm font-semibold px-3 py-1 rounded-full">
                Ukuran {product.ukuran}
              </span>
              <div className="flex items-center gap-1.5">
                <span className={cn('w-2 h-2 rounded-full', stock.dot)} />
                <span className={cn('text-sm font-medium', stock.className)}>
                  {stock.label}
                </span>
              </div>
            </div>

            {/* Nama */}
            <h1 className="font-heading text-3xl font-bold text-flos-text leading-snug">
              {product.nama}
            </h1>

            {/* Deskripsi */}
            <p className="text-flos-text-secondary leading-relaxed">
              {product.deskripsi}
            </p>

            {/* Harga */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-flos-text">
                {formatRupiah(hargaFinal)}
              </span>
              {hasDiskon && (
                <div className="flex flex-col">
                  <span className="text-base text-flos-text-light line-through">
                    {formatRupiah(product.harga)}
                  </span>
                  <span className="text-xs text-flos-pink font-medium">
                    Hemat {formatRupiah(product.harga - hargaFinal)}
                  </span>
                </div>
              )}
            </div>

            <div className="border-t border-border" />

            {/* Custom note */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-flos-text">
                {t('custom_note_label')}
              </label>
              <Textarea
                placeholder={t('custom_note_placeholder')}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                rows={3}
                className="rounded-xl resize-none border-border"
                disabled={isHabis}
              />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                disabled={isHabis}
                onClick={handleAddToCart}
                className={cn(
                  'flex-1 gap-2 rounded-xl font-semibold transition-all',
                  added
                    ? 'bg-green-500 hover:bg-green-500 text-white'
                    : isHabis
                    ? 'opacity-50 cursor-not-allowed'
                    : 'bg-flos-pink hover:bg-flos-pink/90 text-white shadow-md hover:shadow-lg'
                )}
              >
                {added ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    Ditambahkan!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-5 w-5" />
                    {isHabis ? 'Stok Habis' : t('add_to_cart')}
                  </>
                )}
              </Button>

              {!isHabis && (
                <Link href={`/${locale}/checkout`} className="flex-1 sm:flex-none" onClick={handleAddToCart}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-flos-sage text-flos-sage hover:bg-flos-sage hover:text-white rounded-xl gap-2 transition-all"
                  >
                    {t('buy_now')}
                  </Button>
                </Link>
              )}
            </div>

            {/* Info tambahan */}
            <div className="bg-flos-cream dark:bg-card rounded-xl p-4 flex flex-col gap-2 text-sm">
              <div className="flex gap-2">
                <span>🌹</span>
                <span className="text-flos-text-secondary">Bunga segar, dijamin tiba dalam kondisi sempurna</span>
              </div>
              <div className="flex gap-2">
                <span>🚀</span>
                <span className="text-flos-text-secondary">Pengiriman Bandung & Cimahi, hari yang sama</span>
              </div>
              <div className="flex gap-2">
                <span>💬</span>
                <span className="text-flos-text-secondary">Konfirmasi pesanan via WhatsApp</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
