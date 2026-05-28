'use client';

/**
 * ProductsClient.tsx — Admin CRUD produk
 * Fitur: tambah, edit, hapus, upload foto ke ImgBB
 */

import { useState } from 'react';
import Image from 'next/image';
import {
  Plus, Pencil, Trash2, Upload, X,
  Package, Loader2, Search,
} from 'lucide-react';
import { Product } from '@/types';
import { formatRupiah } from '@/lib/whatsapp';
import { proxyUrl, isValidImageUrl } from '@/lib/image';
import { toast } from '@/lib/toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface Props {
  initialProducts: Product[];
}

const emptyForm: Omit<Product, 'id' | 'created'> = {
  nama: '',
  deskripsi: '',
  harga: 0,
  diskon: 0,
  ukuran: 'M',
  foto_url: '',
  stock: 'Ready',
};

const stockColors: Record<Product['stock'], string> = {
  Ready:   'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  Limited: 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  Habis:   'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400',
};

export default function ProductsClient({ initialProducts }: Props) {
  const [products, setProducts]   = useState<Product[]>(initialProducts);
  const [showForm, setShowForm]   = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm]           = useState({ ...emptyForm });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving]       = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [search, setSearch]       = useState('');

  const filtered = search.trim()
    ? products.filter((p) =>
        p.nama.toLowerCase().includes(search.toLowerCase()) ||
        p.deskripsi.toLowerCase().includes(search.toLowerCase())
      )
    : products;

  async function handleUploadImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('image', file);
    try {
      const res  = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.success) {
        setForm((f) => ({ ...f, foto_url: data.data.url }));
        setPreviewUrl(data.data.url);
      } else {
        toast('Upload gagal: ' + data.error, 'error');
      }
    } catch {
      toast('Upload gagal, coba lagi', 'error');
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    if (!form.nama.trim() || !form.harga) return;
    setSaving(true);
    try {
      if (editingId) {
        const res  = await fetch(`/api/products/${editingId}`, {
          method:  'PUT',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify(form),
        });
        const data = await res.json();
        if (data.success) {
          setProducts((prev) =>
            prev.map((p) => (p.id === editingId ? { ...form, id: editingId, created: p.created } : p))
          );
        }
      } else {
        const res  = await fetch('/api/products', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify(form),
        });
        const data = await res.json();
        if (data.success) setProducts((prev) => [...prev, data.data]);
      }
      resetForm();
    } catch {
      toast('Gagal menyimpan produk', 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string, nama: string) {
    if (!confirm(`Hapus produk "${nama}"? Tindakan ini tidak bisa dibatalkan.`)) return;
    setDeletingId(id);
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      toast('Gagal menghapus produk', 'error');
    } finally {
      setDeletingId(null);
    }
  }

  function startEdit(product: Product) {
    setForm({
      nama:       product.nama,
      deskripsi:  product.deskripsi,
      harga:      product.harga,
      diskon:     product.diskon,
      ukuran:     product.ukuran,
      foto_url:   product.foto_url,
      stock:      product.stock,
    });
    setPreviewUrl(product.foto_url);
    setEditingId(product.id);
    setShowForm(true);
  }

  function resetForm() {
    setForm({ ...emptyForm });
    setEditingId(null);
    setShowForm(false);
    setPreviewUrl('');
  }

  const isValidUrl = (url: string) =>
    url && url !== 'https://imgbb.com/xxx' && (url.startsWith('http://') || url.startsWith('https://'));

  return (
    <div>

      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-flos-text">Manajemen Produk</h1>
          <p className="text-sm text-flos-text-secondary mt-0.5">
            {products.length} produk terdaftar
          </p>
        </div>
        <Button
          onClick={() => { setShowForm(true); }}
          className="bg-flos-pink hover:bg-flos-pink/90 text-white gap-2 rounded-xl self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Tambah Produk
        </Button>
      </div>

      {/* Search bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Cari nama atau deskripsi produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 rounded-xl"
        />
      </div>

      {/* ── Form Modal ── */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-3xl border border-border w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl">

            {/* Modal header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border sticky top-0 bg-white dark:bg-card rounded-t-3xl z-10">
              <div>
                <h2 className="font-semibold text-lg text-flos-text">
                  {editingId ? 'Edit Produk' : 'Tambah Produk Baru'}
                </h2>
                <p className="text-xs text-flos-text-secondary mt-0.5">
                  {editingId ? 'Ubah detail produk yang ada' : 'Isi detail produk baru'}
                </p>
              </div>
              <button
                onClick={resetForm}
                className="p-2 rounded-xl text-flos-text-secondary hover:text-flos-text hover:bg-muted transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-6 py-5 flex flex-col gap-5">

              {/* Foto produk */}
              <div>
                <label className="text-sm font-medium text-flos-text block mb-2">Foto Produk</label>
                <div className="flex gap-4 items-start">
                  {/* Preview */}
                  <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-dashed border-border bg-flos-cream dark:bg-muted flex-shrink-0">
                    {isValidImageUrl(previewUrl) ? (
                      <Image src={proxyUrl(previewUrl)} alt="Preview" fill unoptimized className="object-cover" sizes="112px" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-flos-pink/30">
                        <Package className="h-8 w-8" />
                        <span className="text-[10px]">Belum ada foto</span>
                      </div>
                    )}
                  </div>

                  {/* Upload controls */}
                  <div className="flex flex-col gap-2 flex-1">
                    <label className={cn(
                      'cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-flos-pink/50 text-flos-pink text-sm font-medium hover:bg-flos-pink/5 transition-colors w-fit',
                      uploading && 'opacity-50 pointer-events-none'
                    )}>
                      {uploading
                        ? <><Loader2 className="h-4 w-4 animate-spin" /> Uploading...</>
                        : <><Upload className="h-4 w-4" /> Upload dari Komputer</>
                      }
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={handleUploadImage}
                        className="hidden"
                        disabled={uploading}
                      />
                    </label>
                    <p className="text-xs text-flos-text-secondary">JPG, PNG, WebP · Max 32MB</p>
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-medium text-flos-text-secondary">Atau paste URL gambar:</p>
                      <Input
                        value={form.foto_url}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, foto_url: e.target.value }));
                          setPreviewUrl(e.target.value);
                        }}
                        placeholder="https://i.ibb.co/..."
                        className="rounded-xl text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Nama */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-flos-text">
                  Nama Produk <span className="text-red-400">*</span>
                </label>
                <Input
                  value={form.nama}
                  onChange={(e) => setForm((f) => ({ ...f, nama: e.target.value }))}
                  placeholder="Contoh: Mawar Merah Premium Bouquet"
                  className="rounded-xl"
                />
              </div>

              {/* Deskripsi */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-flos-text">Deskripsi</label>
                <Textarea
                  value={form.deskripsi}
                  onChange={(e) => setForm((f) => ({ ...f, deskripsi: e.target.value }))}
                  placeholder="Deskripsi singkat produk..."
                  rows={3}
                  className="rounded-xl resize-none"
                />
              </div>

              {/* Harga & Diskon */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-flos-text">
                    Harga (Rp) <span className="text-red-400">*</span>
                  </label>
                  <Input
                    type="number"
                    value={form.harga || ''}
                    onChange={(e) => setForm((f) => ({ ...f, harga: Number(e.target.value) }))}
                    placeholder="150000"
                    min={0}
                    className="rounded-xl"
                  />
                  {form.harga > 0 && (
                    <p className="text-xs text-flos-text-secondary">{formatRupiah(form.harga)}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-flos-text">Diskon (%)</label>
                  <Input
                    type="number"
                    value={form.diskon || ''}
                    onChange={(e) => setForm((f) => ({ ...f, diskon: Number(e.target.value) }))}
                    placeholder="0"
                    min={0}
                    max={100}
                    className="rounded-xl"
                  />
                  {form.diskon > 0 && form.harga > 0 && (
                    <p className="text-xs text-green-600">
                      Harga jadi: {formatRupiah(form.harga * (1 - form.diskon / 100))}
                    </p>
                  )}
                </div>
              </div>

              {/* Ukuran & Stok */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-flos-text">Ukuran</label>
                  <select
                    value={form.ukuran}
                    onChange={(e) => setForm((f) => ({ ...f, ukuran: e.target.value as Product['ukuran'] }))}
                    className="rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-flos-pink/30"
                  >
                    <option value="S">S — Small</option>
                    <option value="M">M — Medium</option>
                    <option value="L">L — Large</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-flos-text">Status Stok</label>
                  <select
                    value={form.stock}
                    onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value as Product['stock'] }))}
                    className="rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-flos-pink/30"
                  >
                    <option value="Ready">Ready — Tersedia</option>
                    <option value="Limited">Limited — Terbatas</option>
                    <option value="Habis">Habis — Sold Out</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Modal footer */}
            <div className="px-6 py-4 border-t border-border flex gap-3 sticky bottom-0 bg-white dark:bg-card rounded-b-3xl">
              <Button
                onClick={handleSave}
                disabled={saving || !form.nama.trim() || !form.harga}
                className="flex-1 bg-flos-pink hover:bg-flos-pink/90 text-white rounded-xl gap-2"
              >
                {saving
                  ? <><Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...</>
                  : editingId ? 'Simpan Perubahan' : 'Tambah Produk'
                }
              </Button>
              <Button variant="outline" onClick={resetForm} className="rounded-xl px-6">
                Batal
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ── Products Table ── */}
      <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-flos-text-secondary flex flex-col items-center gap-3">
            <Package className="h-12 w-12 opacity-20" />
            <div>
              <p className="font-medium">
                {search ? 'Produk tidak ditemukan' : 'Belum ada produk'}
              </p>
              <p className="text-xs mt-1">
                {search ? `Hasil pencarian untuk "${search}"` : 'Klik "Tambah Produk" untuk memulai'}
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-flos-cream/50 dark:bg-muted/30 text-left text-xs text-flos-text-secondary border-b border-border">
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Produk</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Ukuran</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Harga</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider hidden sm:table-cell">Diskon</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Stok</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-border/40 hover:bg-flos-cream/20 dark:hover:bg-muted/20 transition-colors"
                  >
                    {/* Produk info */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-flos-cream dark:bg-muted flex-shrink-0">
                          {isValidImageUrl(p.foto_url) ? (
                            <Image src={proxyUrl(p.foto_url)} alt={p.nama} fill unoptimized className="object-cover" sizes="44px" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package className="h-4 w-4 text-flos-pink/30" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-flos-text truncate max-w-[180px]">{p.nama}</p>
                          <p className="text-xs text-flos-text-secondary truncate max-w-[160px] mt-0.5">{p.deskripsi}</p>
                        </div>
                      </div>
                    </td>

                    {/* Ukuran */}
                    <td className="px-4 py-3">
                      <span className="bg-flos-pink/10 text-flos-pink text-xs font-semibold px-2.5 py-1 rounded-full">
                        {p.ukuran}
                      </span>
                    </td>

                    {/* Harga */}
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-semibold text-flos-text">
                          {p.diskon > 0 ? formatRupiah(p.harga * (1 - p.diskon / 100)) : formatRupiah(p.harga)}
                        </p>
                        {p.diskon > 0 && (
                          <p className="text-xs text-flos-text-secondary line-through">{formatRupiah(p.harga)}</p>
                        )}
                      </div>
                    </td>

                    {/* Diskon */}
                    <td className="px-4 py-3 hidden sm:table-cell">
                      {p.diskon > 0 ? (
                        <span className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 text-xs font-bold px-2 py-0.5 rounded-full">
                          -{p.diskon}%
                        </span>
                      ) : (
                        <span className="text-flos-text-secondary text-xs">—</span>
                      )}
                    </td>

                    {/* Stok */}
                    <td className="px-4 py-3">
                      <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', stockColors[p.stock])}>
                        {p.stock}
                      </span>
                    </td>

                    {/* Aksi */}
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => startEdit(p)}
                          className="p-2 rounded-xl text-flos-text-secondary hover:text-flos-pink hover:bg-flos-pink/10 transition-colors"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.nama)}
                          disabled={deletingId === p.id}
                          className="p-2 rounded-xl text-flos-text-secondary hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          title="Hapus"
                        >
                          {deletingId === p.id
                            ? <Loader2 className="h-4 w-4 animate-spin" />
                            : <Trash2 className="h-4 w-4" />
                          }
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Count info */}
      {search && (
        <p className="text-xs text-flos-text-secondary mt-3 text-center">
          {filtered.length} dari {products.length} produk ditemukan
        </p>
      )}
    </div>
  );
}
