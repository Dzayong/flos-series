'use client';

/**
 * _CatalogClient.tsx — Client component untuk katalog
 * Semua filter/search/sort logic di sini (butuh useState)
 */

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Product } from '@/types';
import { addToCart } from '@/lib/cart';
import ProductCard from '@/components/ProductCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Props {
  products: Product[];
  locale: string;
}

type SortOption = 'newest' | 'price_asc' | 'price_desc';
type UkuranFilter = 'ALL' | 'S' | 'M' | 'L';
type StockFilter = 'ALL' | 'Ready' | 'Limited';

export default function CatalogClient({ products, locale }: Props) {
  const t = useTranslations('catalog');

  const [search, setSearch] = useState('');
  const [ukuran, setUkuran] = useState<UkuranFilter>('ALL');
  const [stock, setStock] = useState<StockFilter>('ALL');
  const [sort, setSort] = useState<SortOption>('newest');
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter + sort secara computed
  const filtered = useMemo(() => {
    let result = [...products];

    // Filter search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.nama.toLowerCase().includes(q) || p.deskripsi.toLowerCase().includes(q)
      );
    }

    // Filter ukuran
    if (ukuran !== 'ALL') {
      result = result.filter((p) => p.ukuran === ukuran);
    }

    // Filter stock
    if (stock !== 'ALL') {
      result = result.filter((p) => p.stock === stock);
    }

    // Sort
    if (sort === 'price_asc') {
      result.sort((a, b) => a.harga - b.harga);
    } else if (sort === 'price_desc') {
      result.sort((a, b) => b.harga - a.harga);
    }
    // 'newest' = urutan default dari Sheets (sudah sorted by created desc)

    return result;
  }, [products, search, ukuran, stock, sort]);

  function handleAddToCart(product: Product) {
    addToCart(product, 1);
    window.dispatchEvent(new StorageEvent('storage', { key: 'flos_cart' }));
  }

  function clearFilters() {
    setSearch('');
    setUkuran('ALL');
    setStock('ALL');
    setSort('newest');
  }

  const hasActiveFilters = search || ukuran !== 'ALL' || stock !== 'ALL' || sort !== 'newest';

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <p className="text-flos-pink font-medium text-sm uppercase tracking-widest mb-1">
            Our Collection
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-flos-text">
            {t('title')}
          </h1>
          <p className="text-flos-text-secondary mt-2">{t('subtitle')}</p>
        </div>

        {/* Search + Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t('search_placeholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-xl border-border"
            />
          </div>

          {/* Filter toggle (mobile) */}
          <Button
            variant="outline"
            onClick={() => setFilterOpen(!filterOpen)}
            className="gap-2 rounded-xl"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filter & Sort
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-flos-pink" />
            )}
          </Button>

          {/* Clear filters */}
          {hasActiveFilters && (
            <Button variant="ghost" onClick={clearFilters} className="gap-1 text-flos-text-secondary rounded-xl">
              <X className="h-4 w-4" />
              Reset
            </Button>
          )}
        </div>

        {/* Filter panel */}
        {filterOpen && (
          <div className="bg-card border border-border rounded-2xl p-5 mb-6 flex flex-col sm:flex-row gap-6">

            {/* Ukuran */}
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold text-flos-text-secondary uppercase tracking-wider">
                {t('filter_size')}
              </p>
              <div className="flex gap-2">
                {(['ALL', 'S', 'M', 'L'] as UkuranFilter[]).map((u) => (
                  <button
                    key={u}
                    onClick={() => setUkuran(u)}
                    className={cn(
                      'px-3 py-1.5 text-sm rounded-full font-medium transition-all border',
                      ukuran === u
                        ? 'bg-flos-pink text-white border-flos-pink'
                        : 'bg-transparent text-flos-text-secondary border-border hover:border-flos-pink hover:text-flos-pink'
                    )}
                  >
                    {u === 'ALL' ? 'Semua' : u}
                  </button>
                ))}
              </div>
            </div>

            {/* Stock */}
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold text-flos-text-secondary uppercase tracking-wider">
                Stok
              </p>
              <div className="flex gap-2">
                {(['ALL', 'Ready', 'Limited'] as StockFilter[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStock(s)}
                    className={cn(
                      'px-3 py-1.5 text-sm rounded-full font-medium transition-all border',
                      stock === s
                        ? 'bg-flos-sage text-white border-flos-sage'
                        : 'bg-transparent text-flos-text-secondary border-border hover:border-flos-sage hover:text-flos-sage'
                    )}
                  >
                    {s === 'ALL' ? 'Semua' : s}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="flex flex-col gap-2 sm:ml-auto">
              <p className="text-xs font-semibold text-flos-text-secondary uppercase tracking-wider">
                Urutkan
              </p>
              <div className="flex gap-2 flex-wrap">
                {([
                  { value: 'newest', label: t('sort_newest') },
                  { value: 'price_asc', label: t('sort_price_asc') },
                  { value: 'price_desc', label: t('sort_price_desc') },
                ] as { value: SortOption; label: string }[]).map((s) => (
                  <button
                    key={s.value}
                    onClick={() => setSort(s.value)}
                    className={cn(
                      'px-3 py-1.5 text-sm rounded-full font-medium transition-all border',
                      sort === s.value
                        ? 'bg-flos-text text-white border-flos-text dark:bg-white dark:text-flos-text'
                        : 'bg-transparent text-flos-text-secondary border-border hover:border-flos-text hover:text-flos-text'
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Hasil count */}
        <p className="text-sm text-flos-text-secondary mb-6">
          {filtered.length} produk ditemukan
        </p>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-lg font-medium text-flos-text">{t('empty')}</p>
            <p className="text-sm text-flos-text-secondary mt-1">Coba ubah filter atau kata kunci pencarian</p>
            <Button variant="ghost" onClick={clearFilters} className="mt-4 text-flos-pink">
              Reset Filter
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
