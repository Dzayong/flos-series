/**
 * lib/whatsapp.ts
 * Generator link wa.me untuk checkout
 *
 * Cara kerja:
 * 1. Customer isi form checkout (nama, no HP, wrapping, dll)
 * 2. Fungsi ini buat pesan WhatsApp dari data tersebut
 * 3. Buka wa.me/[nomor]?text=[pesan terformat]
 * 4. Customer tinggal kirim → owner konfirmasi manual
 */

import { CartItem, CheckoutData, StoreSettings } from '@/types';
import { getPriceAfterDiscount } from '@/types';

/**
 * Format angka ke Rupiah
 * Contoh: 150000 → "Rp 150.000"
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Hitung total belanja termasuk wrapping & kartu ucapan
 */
export function calculateTotal(
  items: CartItem[],
  wrapping: CheckoutData['wrapping'],
  kartuUcapan: boolean,
  settings: Pick<StoreSettings, 'wrapping_premium_price' | 'wrapping_giftbox_price' | 'kartu_ucapan_threshold'>
): {
  subtotal: number;
  wrappingCost: number;
  kartuCost: number;
  total: number;
} {
  const subtotal = items.reduce((sum, item) => {
    return sum + getPriceAfterDiscount(item.product) * item.quantity;
  }, 0);

  const wrappingCost =
    wrapping === 'Premium'
      ? settings.wrapping_premium_price
      : wrapping === 'GiftBox'
      ? settings.wrapping_giftbox_price
      : 0;

  // Kartu ucapan: gratis jika subtotal >= threshold, bayar jika di bawah
  // (threshold dari settings, default 50000)
  const kartuCost =
    kartuUcapan && subtotal < settings.kartu_ucapan_threshold ? 5000 : 0;

  return {
    subtotal,
    wrappingCost,
    kartuCost,
    total: subtotal + wrappingCost + kartuCost,
  };
}

/**
 * Buat teks pesan WhatsApp dari data checkout
 * Format pesan informatif dan mudah dibaca owner
 */
export function buildWhatsAppMessage(
  data: CheckoutData,
  settings: StoreSettings
): string {
  const { subtotal, wrappingCost, kartuCost, total } = calculateTotal(
    data.items,
    data.wrapping,
    data.kartuUcapan,
    settings
  );

  // Format list item
  const itemLines = data.items
    .map((item) => {
      const hargaSatuan = getPriceAfterDiscount(item.product);
      const subtotalItem = hargaSatuan * item.quantity;
      return `• ${item.product.nama} (${item.product.ukuran}) x${item.quantity} = ${formatRupiah(subtotalItem)}`;
    })
    .join('\n');

  // Format string items untuk disimpan ke Sheets
  const itemsForSheet = data.items
    .map((item) => `${item.product.nama} ${item.product.ukuran} x${item.quantity}`)
    .join(', ');

  const wrappingLabel =
    data.wrapping === 'Premium'
      ? `Premium Wrapping (+${formatRupiah(wrappingCost)})`
      : data.wrapping === 'GiftBox'
      ? `Gift Box (+${formatRupiah(wrappingCost)})`
      : 'Tanpa Wrapping (Gratis)';

  const kartuLabel = data.kartuUcapan
    ? kartuCost > 0
      ? `Ya (+${formatRupiah(kartuCost)})`
      : 'Ya (Gratis)'
    : 'Tidak';

  const pesan = `
Halo ${settings.store_name}! Saya ingin memesan:

👤 *Data Pemesan*
Nama: ${data.customerName}
No. HP: ${data.customerPhone}

🌸 *Pesanan*
${itemLines}

🎁 *Detail Tambahan*
Wrapping: ${wrappingLabel}
Kartu Ucapan: ${kartuLabel}
${data.kartuUcapan && data.kartuUcapanText ? `Pesan Kartu: "${data.kartuUcapanText}"` : ''}
${data.customNote ? `Catatan Khusus: ${data.customNote}` : ''}

💰 *Rincian Harga*
Subtotal: ${formatRupiah(subtotal)}
${wrappingCost > 0 ? `Wrapping: ${formatRupiah(wrappingCost)}` : ''}
${kartuCost > 0 ? `Kartu Ucapan: ${formatRupiah(kartuCost)}` : ''}
*Total: ${formatRupiah(total)}*

Mohon konfirmasi ketersediaan dan detail pengiriman. Terima kasih! 🙏
`.trim();

  // Encode untuk URL WhatsApp
  return pesan;
}

/**
 * Buat link wa.me lengkap
 * Nomor WA diambil dari settings (phone_wa key di Sheets)
 */
export function buildWhatsAppUrl(
  data: CheckoutData,
  settings: StoreSettings
): string {
  const message = buildWhatsAppMessage(data, settings);
  const encodedMessage = encodeURIComponent(message);
  const phone = settings.phone_wa.replace(/\D/g, ''); // Hapus karakter non-digit
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

/**
 * Format items untuk kolom ORDERS sheet
 * Contoh: "Mawar M x1, Lili S x2"
 */
export function formatItemsForSheet(items: CartItem[]): string {
  return items
    .map((item) => `${item.product.nama} ${item.product.ukuran} x${item.quantity}`)
    .join(', ');
}
