'use client';

/**
 * app/[locale]/checkout/page.tsx — Halaman Checkout
 *
 * Flow:
 * 1. Tampilkan cart items dari localStorage
 * 2. Form: nama, no WA, wrapping choice, kartu ucapan
 * 3. Submit → generate wa.me link → buka WhatsApp
 * 4. Setelah klik tombol WA, simpan order ke Sheets via /api/orders
 */

import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, MessageCircle, ShoppingBag, Package, Trash2 } from 'lucide-react';
import { CartItem, CheckoutData } from '@/types';
import { getCart, clearCart, updateCartQuantity, removeFromCart, getCartCount } from '@/lib/cart';
import { buildWhatsAppUrl, formatRupiah, calculateTotal } from '@/lib/whatsapp';
import { proxyUrl, isValidImageUrl } from '@/lib/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function CheckoutPage() {
  const t = useTranslations('checkout');
  const locale = useLocale();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [wrapping, setWrapping] = useState<CheckoutData['wrapping']>('None');
  const [kartuUcapan, setKartuUcapan] = useState(false);
  const [kartuText, setKartuText] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ambil settings untuk no WA dan harga wrapping
  const { data: settingsRes } = useSWR('/api/settings', fetcher);
  const settings = settingsRes?.data;

  useEffect(() => {
    setCart(getCart());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isEmpty = cart.length === 0;

  // Kalkulasi harga — hanya kalau settings sudah load
  const pricing = settings
    ? calculateTotal(cart, wrapping, kartuUcapan, settings)
    : { subtotal: 0, wrappingCost: 0, kartuCost: 0, total: 0 };

  const wrappingOptions = [
    {
      value: 'None' as const,
      label: t('wrapping_none'),
      cost: 0,
    },
    {
      value: 'Premium' as const,
      label: t('wrapping_premium'),
      cost: settings?.wrapping_premium_price ?? 10000,
    },
    {
      value: 'GiftBox' as const,
      label: t('wrapping_giftbox'),
      cost: settings?.wrapping_giftbox_price ?? 15000,
    },
  ];

  async function handleOrder() {
    if (!settings || !name.trim() || !phone.trim() || cart.length === 0) return;

    setIsSubmitting(true);

    const checkoutData: CheckoutData = {
      customerName: name.trim(),
      customerPhone: phone.trim(),
      items: cart,
      wrapping,
      kartuUcapan,
      kartuUcapanText: kartuText,
      customNote,
    };

    // Simpan order ke Sheets dulu
    try {
      const { formatItemsForSheet } = await import('@/lib/whatsapp');
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name.trim(),
          customerPhone: phone.trim(),
          items: formatItemsForSheet(cart),
          total: pricing.total,
          customNote: [customNote, kartuText].filter(Boolean).join(' | '),
          wrapping,
          kartuUcapan: kartuUcapan ? 'Ya' : 'Tidak',
        }),
      });
    } catch {
      // Order tetap lanjut meski Sheets error — tidak block customer
    }

    // Buka WhatsApp
    const waUrl = buildWhatsAppUrl(checkoutData, settings);
    window.open(waUrl, '_blank');

    // Clear cart setelah order
    clearCart();
    setCart([]);
    setIsSubmitting(false);
  }

  if (isEmpty) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-20 w-20 text-flos-pink/30 mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-semibold text-flos-text mb-2">
            {t('title')} kosong
          </h2>
          <p className="text-flos-text-secondary mb-6">Belum ada produk di keranjangmu</p>
          <Link href={`/${locale}/catalog`}>
            <Button className="bg-flos-pink hover:bg-flos-pink/90 text-white rounded-full px-8">
              Lihat Katalog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back */}
        <Link
          href={`/${locale}/catalog`}
          className="inline-flex items-center gap-2 text-sm text-flos-text-secondary hover:text-flos-pink transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Lanjut belanja
        </Link>

        <h1 className="font-heading text-3xl font-bold text-flos-text mb-8">{t('title')}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Kiri: Form + opsi */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Cart items */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h2 className="font-semibold text-flos-text mb-4">{t('order_summary')}</h2>
              <div className="flex flex-col gap-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-4">
                    {/* Foto */}
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-flos-cream flex-shrink-0">
                      {isValidImageUrl(item.product.foto_url) ? (
                        <Image src={proxyUrl(item.product.foto_url)} alt={item.product.nama} fill unoptimized className="object-cover" sizes="64px" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="h-6 w-6 text-flos-pink/30" />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-flos-text text-sm truncate">{item.product.nama}</p>
                      <p className="text-xs text-flos-text-secondary">Ukuran {item.product.ukuran}</p>
                      <p className="text-sm font-semibold text-flos-text mt-0.5">
                        {formatRupiah(item.product.harga * (1 - item.product.diskon / 100))} × {item.quantity}
                      </p>
                    </div>

                    {/* Quantity & remove */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const updated = updateCartQuantity(item.product.id, item.quantity - 1);
                          setCart([...updated]);
                          window.dispatchEvent(new StorageEvent('storage', { key: 'flos_cart' }));
                        }}
                        className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-flos-text hover:border-flos-pink hover:text-flos-pink transition-colors text-lg"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-medium text-sm">{item.quantity}</span>
                      <button
                        onClick={() => {
                          const updated = updateCartQuantity(item.product.id, item.quantity + 1);
                          setCart([...updated]);
                          window.dispatchEvent(new StorageEvent('storage', { key: 'flos_cart' }));
                        }}
                        className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-flos-text hover:border-flos-pink hover:text-flos-pink transition-colors text-lg"
                      >
                        +
                      </button>
                      <button
                        onClick={() => {
                          const updated = removeFromCart(item.product.id);
                          setCart([...updated]);
                          window.dispatchEvent(new StorageEvent('storage', { key: 'flos_cart' }));
                        }}
                        className="ml-1 text-red-400 hover:text-red-600 transition-colors"
                        aria-label="Hapus"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form data pemesan */}
            <div className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-4">
              <h2 className="font-semibold text-flos-text">Data Pemesan</h2>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-flos-text">{t('name_label')} *</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('name_placeholder')}
                  className="rounded-xl"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-flos-text">{t('phone_label')} *</label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t('phone_placeholder')}
                  type="tel"
                  className="rounded-xl"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-flos-text">Catatan (opsional)</label>
                <Textarea
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Catatan tambahan untuk pesananmu..."
                  rows={2}
                  className="rounded-xl resize-none"
                />
              </div>
            </div>

            {/* Pilih Wrapping */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h2 className="font-semibold text-flos-text mb-4">{t('wrapping_title')}</h2>
              <div className="flex flex-col gap-3">
                {wrappingOptions.map((opt) => (
                  <label
                    key={opt.value}
                    className={cn(
                      'flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all',
                      wrapping === opt.value
                        ? 'border-flos-pink bg-flos-pink/5'
                        : 'border-border hover:border-flos-pink/50'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="wrapping"
                        value={opt.value}
                        checked={wrapping === opt.value}
                        onChange={() => setWrapping(opt.value)}
                        className="accent-flos-pink"
                      />
                      <span className="text-sm font-medium text-flos-text">{opt.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-flos-pink">
                      {opt.cost > 0 ? `+${formatRupiah(opt.cost)}` : 'Gratis'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Kartu Ucapan */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h2 className="font-semibold text-flos-text mb-4">{t('kartu_title')}</h2>
              <div className="flex flex-col gap-3">
                <label className={cn('flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all', kartuUcapan ? 'border-flos-sage bg-flos-sage/5' : 'border-border hover:border-flos-sage/50')}>
                  <input type="checkbox" checked={kartuUcapan} onChange={(e) => setKartuUcapan(e.target.checked)} className="accent-flos-sage" />
                  <div>
                    <p className="text-sm font-medium text-flos-text">{t('kartu_yes')}</p>
                    {settings && (
                      <p className="text-xs text-flos-text-secondary">
                        {pricing.subtotal >= settings.kartu_ucapan_threshold
                          ? 'Gratis untuk pembelian di atas ' + formatRupiah(settings.kartu_ucapan_threshold)
                          : '+Rp 5.000'}
                      </p>
                    )}
                  </div>
                </label>

                {kartuUcapan && (
                  <Textarea
                    value={kartuText}
                    onChange={(e) => setKartuText(e.target.value)}
                    placeholder={t('kartu_text_placeholder')}
                    rows={3}
                    className="rounded-xl resize-none"
                  />
                )}
              </div>
            </div>

          </div>

          {/* Kanan: Ringkasan harga + tombol order */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-5 sticky top-24 flex flex-col gap-4">
              <h2 className="font-semibold text-flos-text">Ringkasan Harga</h2>

              <div className="flex flex-col gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-flos-text-secondary">Subtotal</span>
                  <span className="font-medium text-flos-text">{formatRupiah(pricing.subtotal)}</span>
                </div>
                {pricing.wrappingCost > 0 && (
                  <div className="flex justify-between">
                    <span className="text-flos-text-secondary">Wrapping</span>
                    <span className="font-medium text-flos-text">+{formatRupiah(pricing.wrappingCost)}</span>
                  </div>
                )}
                {pricing.kartuCost > 0 && (
                  <div className="flex justify-between">
                    <span className="text-flos-text-secondary">Kartu Ucapan</span>
                    <span className="font-medium text-flos-text">+{formatRupiah(pricing.kartuCost)}</span>
                  </div>
                )}
                <div className="border-t border-border pt-2 flex justify-between">
                  <span className="font-semibold text-flos-text">Total</span>
                  <span className="font-bold text-lg text-flos-text">{formatRupiah(pricing.total)}</span>
                </div>
              </div>

              {/* Tombol order */}
              <Button
                size="lg"
                onClick={handleOrder}
                disabled={isSubmitting || !name.trim() || !phone.trim() || !settings}
                className="w-full bg-flos-sage hover:bg-flos-sage/90 text-white gap-2 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="h-5 w-5" />
                {isSubmitting ? 'Memproses...' : t('submit_wa')}
              </Button>

              <p className="text-xs text-center text-flos-text-secondary">
                {t('note_wa')}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
