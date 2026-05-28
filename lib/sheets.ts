/**
 * lib/sheets.ts
 * Google Sheets API integration — semua operasi baca/tulis ke spreadsheet
 *
 * Kenapa pakai googleapis bukan REST langsung?
 * → Lebih type-safe, handle auth otomatis dari service account JSON
 */

import { google } from 'googleapis';
import { Product, Order, StoreSettings } from '@/types';

const SHEET_ID = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_ID!;

// Parse service account key dari environment variable
// Key disimpan sebagai JSON string di env
function getAuth() {
  const keyJson = process.env.GOOGLE_SHEETS_API_KEY!;

  let credentials: Record<string, unknown>;
  try {
    credentials = JSON.parse(keyJson);
  } catch {
    throw new Error('GOOGLE_SHEETS_API_KEY bukan valid JSON. Paste isi file .json ke env variable.');
  }

  return new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
}

function getSheetsClient() {
  const auth = getAuth();
  return google.sheets({ version: 'v4', auth });
}

// ============================================
// GET PRODUCTS
// ============================================
export async function getProducts(): Promise<Product[]> {
  const sheets = getSheetsClient();

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'PRODUCTS!A2:I',  // Skip header row, ambil semua kolom
  });

  const rows = res.data.values ?? [];

  // Map array baris ke object Product
  return rows
    .filter((row) => row[0]) // Pastikan ada ID
    .map((row) => ({
      id: row[0] ?? '',
      nama: row[1] ?? '',
      deskripsi: row[2] ?? '',
      harga: Number(row[3]) || 0,
      diskon: Number(row[4]) || 0,
      ukuran: (row[5] as Product['ukuran']) || 'M',
      foto_url: row[6] ?? '',
      stock: (row[7] as Product['stock']) || 'Ready',
      created: row[8] ?? '',
    }));
}

// ============================================
// GET PRODUCT BY ID
// ============================================
export async function getProductById(id: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.id === id) ?? null;
}

// ============================================
// CREATE PRODUCT (Admin)
// ============================================
export async function createProduct(
  product: Omit<Product, 'id' | 'created'>
): Promise<Product> {
  const sheets = getSheetsClient();

  // Cari ID terbesar yang ada, tambah 1
  const existing = await getProducts();
  const maxId = existing.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0);
  const newId = String(maxId + 1);
  const created = new Date().toISOString().split('T')[0];

  const row = [
    newId,
    product.nama,
    product.deskripsi,
    String(product.harga),
    String(product.diskon),
    product.ukuran,
    product.foto_url,
    product.stock,
    created,
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: 'PRODUCTS!A:I',
    valueInputOption: 'RAW',
    requestBody: { values: [row] },
  });

  return { ...product, id: newId, created };
}

// ============================================
// UPDATE PRODUCT (Admin)
// ============================================
export async function updateProduct(product: Product): Promise<void> {
  const sheets = getSheetsClient();

  // Cari row index produk ini (baris 1 = header, data mulai baris 2)
  const existing = await getProducts();
  const rowIndex = existing.findIndex((p) => p.id === product.id);
  if (rowIndex === -1) throw new Error(`Product ID ${product.id} tidak ditemukan`);

  const sheetRow = rowIndex + 2; // +1 untuk header, +1 karena index 0-based

  const row = [
    product.id,
    product.nama,
    product.deskripsi,
    String(product.harga),
    String(product.diskon),
    product.ukuran,
    product.foto_url,
    product.stock,
    product.created,
  ];

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: `PRODUCTS!A${sheetRow}:I${sheetRow}`,
    valueInputOption: 'RAW',
    requestBody: { values: [row] },
  });
}

// ============================================
// DELETE PRODUCT (Admin)
// ============================================
export async function deleteProduct(id: string): Promise<void> {
  const sheets = getSheetsClient();

  // Dapatkan sheet ID numerik untuk batch update
  const sheetMeta = await sheets.spreadsheets.get({
    spreadsheetId: SHEET_ID,
    fields: 'sheets(properties(sheetId,title))',
  });

  const productSheet = sheetMeta.data.sheets?.find(
    (s) => s.properties?.title === 'PRODUCTS'
  );
  const sheetId = productSheet?.properties?.sheetId;
  if (sheetId === undefined) throw new Error('Sheet PRODUCTS tidak ditemukan');

  // Cari index baris
  const existing = await getProducts();
  const rowIndex = existing.findIndex((p) => p.id === id);
  if (rowIndex === -1) throw new Error(`Product ID ${id} tidak ditemukan`);

  const sheetRow = rowIndex + 1; // 0-based: +1 untuk header

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: SHEET_ID,
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId,
              dimension: 'ROWS',
              startIndex: sheetRow,
              endIndex: sheetRow + 1,
            },
          },
        },
      ],
    },
  });
}

// ============================================
// GET SETTINGS
// ============================================
export async function getSettings(): Promise<StoreSettings> {
  const sheets = getSheetsClient();

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'SETTINGS!A2:B',
  });

  const rows = res.data.values ?? [];

  // Convert Key-Value rows ke object
  const raw: Record<string, string> = {};
  rows.forEach((row) => {
    if (row[0]) raw[row[0]] = row[1] ?? '';
  });

  return {
    store_name: raw['store_name'] ?? 'Flos.series',
    store_description: raw['store_description'] ?? '',
    phone_wa: raw['phone_wa'] ?? '',
    primary_color: raw['primary_color'] ?? '#F5A5A8',
    secondary_color: raw['secondary_color'] ?? '#9CAF88',
    bg_color: raw['bg_color'] ?? '#FFF8F3',
    text_primary_color: raw['text_primary_color'] ?? '#2B2520',
    text_secondary_color: raw['text_secondary_color'] ?? '#6B6360',
    store_address: raw['store_address'] ?? '',
    kartu_ucapan_threshold: Number(raw['kartu_ucapan_threshold']) || 50000,
    wrapping_premium_price: Number(raw['wrapping_premium_price']) || 10000,
    wrapping_giftbox_price: Number(raw['wrapping_giftbox_price']) || 15000,
    store_email: raw['store_email'] ?? '',
  };
}

// ============================================
// UPDATE SETTING (Admin — update satu key)
// ============================================
export async function updateSetting(key: string, value: string): Promise<void> {
  const sheets = getSheetsClient();

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'SETTINGS!A2:A',
  });

  const keys = (res.data.values ?? []).map((r) => r[0]);
  const rowIndex = keys.indexOf(key);
  if (rowIndex === -1) throw new Error(`Setting key "${key}" tidak ditemukan`);

  const sheetRow = rowIndex + 2;

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: `SETTINGS!B${sheetRow}`,
    valueInputOption: 'RAW',
    requestBody: { values: [[value]] },
  });
}

// ============================================
// GET ORDERS (Admin)
// ============================================
export async function getOrders(): Promise<Order[]> {
  const sheets = getSheetsClient();

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'ORDERS!A2:I',
  });

  const rows = res.data.values ?? [];

  return rows
    .filter((row) => row[0])
    .map((row) => ({
      id: row[0] ?? '',
      customerName: row[1] ?? '',
      customerPhone: row[2] ?? '',
      items: row[3] ?? '',
      total: Number(row[4]) || 0,
      customNote: row[5] ?? '',
      wrapping: (row[6] as Order['wrapping']) || 'None',
      kartuUcapan: (row[7] as Order['kartuUcapan']) || 'Tidak',
      created: row[8] ?? '',
    }));
}

// ============================================
// CREATE ORDER (dari checkout)
// ============================================
export async function createOrder(
  order: Omit<Order, 'id' | 'created'>
): Promise<Order> {
  const sheets = getSheetsClient();

  const existing = await getOrders();
  const maxId = existing.reduce((max, o) => Math.max(max, Number(o.id) || 0), 0);
  const newId = String(maxId + 1);
  const created = new Date().toISOString().split('T')[0];

  const row = [
    newId,
    order.customerName,
    order.customerPhone,
    order.items,
    String(order.total),
    order.customNote,
    order.wrapping,
    order.kartuUcapan,
    created,
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: 'ORDERS!A:I',
    valueInputOption: 'RAW',
    requestBody: { values: [row] },
  });

  return { ...order, id: newId, created };
}
