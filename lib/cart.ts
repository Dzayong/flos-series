/**
 * lib/cart.ts
 * Shopping cart — disimpan di localStorage browser
 *
 * Kenapa localStorage bukan database?
 * → Customer tidak perlu login, lebih simple untuk MVP
 * → Data hilang kalau clear browser, tapi itu OK untuk UMKM
 *
 * Semua fungsi ini dipanggil dari client components (pakai 'use client')
 */

import { CartItem, Product } from '@/types';

const CART_KEY = 'flos_cart';

/**
 * Ambil semua item dari cart
 */
export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

/**
 * Simpan cart ke localStorage
 */
function saveCart(items: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

/**
 * Tambah produk ke cart
 * Jika sudah ada, tambah quantity
 */
export function addToCart(product: Product, quantity = 1, customNote?: string): CartItem[] {
  const cart = getCart();
  const existing = cart.find((item) => item.product.id === product.id);

  if (existing) {
    existing.quantity += quantity;
    if (customNote) existing.customNote = customNote;
  } else {
    cart.push({ product, quantity, customNote });
  }

  saveCart(cart);
  return cart;
}

/**
 * Update quantity item di cart
 * Jika quantity <= 0, hapus dari cart
 */
export function updateCartQuantity(productId: string, quantity: number): CartItem[] {
  const cart = getCart();
  const index = cart.findIndex((item) => item.product.id === productId);
  if (index === -1) return cart;

  if (quantity <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = quantity;
  }

  saveCart(cart);
  return cart;
}

/**
 * Hapus item dari cart
 */
export function removeFromCart(productId: string): CartItem[] {
  const cart = getCart().filter((item) => item.product.id !== productId);
  saveCart(cart);
  return cart;
}

/**
 * Kosongkan semua cart (setelah checkout)
 */
export function clearCart(): void {
  localStorage.removeItem(CART_KEY);
}

/**
 * Hitung total item di cart (untuk badge icon)
 */
export function getCartCount(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Cek apakah produk sudah ada di cart
 */
export function isInCart(productId: string): boolean {
  return getCart().some((item) => item.product.id === productId);
}
