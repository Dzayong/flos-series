// ===========================
// FLOS.SERIES — TypeScript Types
// ===========================

export interface Product {
  id: string;
  nama: string;
  deskripsi: string;
  harga: number;
  diskon: number;       // persentase, 0 = tidak ada diskon
  ukuran: 'S' | 'M' | 'L';
  foto_url: string;
  stock: 'Ready' | 'Limited' | 'Habis';
  created: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customNote?: string;
}

export interface CheckoutData {
  customerName: string;
  customerPhone: string;
  items: CartItem[];
  wrapping: 'None' | 'Premium' | 'GiftBox';
  kartuUcapan: boolean;
  kartuUcapanText?: string;
  customNote?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: string;        // "Mawar M x1, Lili S x2"
  total: number;
  customNote: string;
  wrapping: 'None' | 'Premium' | 'GiftBox';
  kartuUcapan: 'Ya' | 'Tidak';
  created: string;
}

export interface StoreSettings {
  store_name: string;
  store_description: string;
  phone_wa: string;
  primary_color: string;
  secondary_color: string;
  bg_color: string;
  text_primary_color: string;
  text_secondary_color: string;
  store_address: string;
  kartu_ucapan_threshold: number;   // minimal harga untuk kartu ucapan gratis
  wrapping_premium_price: number;
  wrapping_giftbox_price: number;
  store_email: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Harga setelah diskon
export function getPriceAfterDiscount(product: Product): number {
  if (product.diskon <= 0) return product.harga;
  return product.harga * (1 - product.diskon / 100);
}
