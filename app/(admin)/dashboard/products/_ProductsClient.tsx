'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Pencil, Trash2, Upload, X, Package, Loader2 } from 'lucide-react';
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

export default function ProductsClient({ initialProducts }: Props) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');

  async function handleUploadImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const fd = new FormData();
    fd.append('image', file);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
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
    if (!form.nama || !form.harga) return;
    setSaving(true);

    try {
      if (editingId) {
        await fetch(`/api/products/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        setProducts((prev) => prev.map((p) => p.id === editingId ? { ...form, id: editingId, created: p.created } : p));
      } else {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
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

  async function handleDelete(id: string) {
    if (!confirm('Hapus produk ini?')) return;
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
    setForm({ nama: product.nama, deskripsi: product.deskripsi, harga: product.harga, diskon: product.diskon, ukuran: product.ukuran, foto_url: product.foto_url, stock: product.stock });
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

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-flos-text">Manajemen Produk</h1>
          <p className="text-sm text-flos-text-secondary">{products.length} produk terdaftar</p>
        </div>
        <Button onClick={() => setShowForm(true)} className="bg-flos-pink hover:bg-flos-pink/90 text-white gap-2 rounded-xl">
          <Plus className="h-4 w-4" />
          Tambah Produk
        </Button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-3xl border border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-lg text-flos-text">
                {editingId ? 'Edit Produk' : 'Tambah Produk Baru'}
              </h2>
              <button onClick={resetForm} className="text-flos-text-secondary hover:text-flos-text">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-flos-text">Nama Produk *</label>
                <Input value={form.nama} onChange={(e) => setForm((f) => ({ ...f, nama: e.target.value }))} placeholder="Contoh: Mawar Merah Bouquet" className="mt-1 rounded-xl" />
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-flos-text">Deskripsi</label>
                <Textarea value={form.deskripsi} onChange={(e) => setForm((f) => ({ ...f, deskripsi: e.target.value }))} placeholder="Deskripsi produk..." rows={3} className="mt-1 rounded-xl resize-none" />
              </div>

              <div>
                <label className="text-sm font-medium text-flos-text">Harga (Rp) *</label>
                <Input type="number" value={form.harga || ''} onChange={(e) => setForm((f) => ({ ...f, harga: Number(e.target.value) }))} placeholder="150000" className="mt-1 rounded-xl" />
              </div>

              <div>
                <label className="text-sm font-medium text-flos-text">Diskon (%)</label>
                <Input type="number" value={form.diskon || ''} onChange={(e) => setForm((f) => ({ ...f, diskon: Number(e.target.value) }))} placeholder="0" min={0} max={100} className="mt-1 rounded-xl" />
              </div>

              <div>
                <label className="text-sm font-medium text-flos-text">Ukuran</label>
                <select value={form.ukuran} onChange={(e) => setForm((f) => ({ ...f, ukuran: e.target.value as Product['ukuran'] }))} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm">
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-flos-text">Stok</label>
                <select value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value as Product['stock'] }))} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm">
                  <option value="Ready">Ready</option>
                  <option value="Limited">Limited</option>
                  <option value="Habis">Habis</option>
                </select>
              </div>

              {/* Upload foto */}
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-flos-text">Foto Produk</label>
                <div className="mt-1 flex gap-3 items-start">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-border bg-flos-cream flex-shrink-0">
                    {isValidImageUrl(previewUrl) ? (
                      <Image src={proxyUrl(previewUrl)} alt="Preview" fill unoptimized className="object-cover" sizes="96px" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="h-8 w-8 text-flos-pink/30" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className={cn('cursor-pointer flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-flos-pink/50 text-flos-pink text-sm hover:bg-flos-pink/5 transition-colors', uploading && 'opacity-50 pointer-events-none')}>
                      {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                      {uploading ? 'Uploading...' : 'Upload Foto'}
                      <input type="file" accept="image/*" onChange={handleUploadImage} className="hidden" disabled={uploading} />
                    </label>
                    <p className="text-xs text-flos-text-secondary">Max 32MB — JPG, PNG, WebP</p>
                    <Input value={form.foto_url} onChange={(e) => { setForm((f) => ({ ...f, foto_url: e.target.value })); setPreviewUrl(e.target.value); }} placeholder="Atau paste URL ImgBB" className="rounded-xl text-xs" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button onClick={handleSave} disabled={saving || !form.nama} className="flex-1 bg-flos-pink hover:bg-flos-pink/90 text-white rounded-xl">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : (editingId ? 'Simpan Perubahan' : 'Tambah Produk')}
              </Button>
              <Button variant="outline" onClick={resetForm} className="rounded-xl">Batal</Button>
            </div>
          </div>
        </div>
      )}

      {/* Product table */}
      <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-flos-cream/50 dark:bg-muted/30 text-left text-flos-text-secondary border-b border-border">
                <th className="px-4 py-3 font-medium">Produk</th>
                <th className="px-4 py-3 font-medium">Ukuran</th>
                <th className="px-4 py-3 font-medium">Harga</th>
                <th className="px-4 py-3 font-medium">Diskon</th>
                <th className="px-4 py-3 font-medium">Stok</th>
                <th className="px-4 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-flos-text-secondary">
                    Belum ada produk. Klik "Tambah Produk" untuk memulai.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-flos-cream/20 dark:hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-flos-cream flex-shrink-0">
                          {isValidImageUrl(p.foto_url) ? (
                            <Image src={proxyUrl(p.foto_url)} alt={p.nama} fill unoptimized className="object-cover" sizes="40px" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package className="h-4 w-4 text-flos-pink/30" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-flos-text">{p.nama}</p>
                          <p className="text-xs text-flos-text-secondary truncate max-w-[180px]">{p.deskripsi}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-flos-pink/10 text-flos-pink text-xs font-semibold px-2 py-0.5 rounded-full">{p.ukuran}</span>
                    </td>
                    <td className="px-4 py-3 font-medium text-flos-text">{formatRupiah(p.harga)}</td>
                    <td className="px-4 py-3 text-flos-text-secondary">{p.diskon > 0 ? `${p.diskon}%` : '-'}</td>
                    <td className="px-4 py-3">
                      <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', p.stock === 'Ready' ? 'bg-green-100 text-green-700' : p.stock === 'Limited' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-600')}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => startEdit(p)} className="p-1.5 rounded-lg text-flos-text-secondary hover:text-flos-pink hover:bg-flos-pink/10 transition-colors">
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleDelete(p.id)} disabled={deletingId === p.id} className="p-1.5 rounded-lg text-flos-text-secondary hover:text-red-500 hover:bg-red-50 transition-colors">
                          {deletingId === p.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
