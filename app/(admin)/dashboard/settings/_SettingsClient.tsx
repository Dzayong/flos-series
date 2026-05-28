'use client';

import { useState } from 'react';
import { Save, Loader2, CheckCircle2 } from 'lucide-react';
import { StoreSettings } from '@/types';
import { toast } from '@/lib/toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface Props {
  initialSettings: StoreSettings | null;
}

export default function SettingsClient({ initialSettings }: Props) {
  const [settings, setSettings] = useState<StoreSettings>(
    initialSettings ?? {
      store_name: 'Flos.series',
      store_description: '',
      phone_wa: '',
      primary_color: '#F5A5A8',
      secondary_color: '#9CAF88',
      bg_color: '#FFF8F3',
      text_primary_color: '#2B2520',
      text_secondary_color: '#6B6360',
      store_address: '',
      kartu_ucapan_threshold: 50000,
      wrapping_premium_price: 10000,
      wrapping_giftbox_price: 15000,
      store_email: '',
    }
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setSaving(true);
    try {
      // Convert semua value ke string untuk API
      const body: Record<string, string> = {
        store_name: settings.store_name,
        store_description: settings.store_description,
        phone_wa: settings.phone_wa,
        primary_color: settings.primary_color,
        secondary_color: settings.secondary_color,
        bg_color: settings.bg_color,
        text_primary_color: settings.text_primary_color,
        text_secondary_color: settings.text_secondary_color,
        store_address: settings.store_address,
        kartu_ucapan_threshold: String(settings.kartu_ucapan_threshold),
        wrapping_premium_price: String(settings.wrapping_premium_price),
        wrapping_giftbox_price: String(settings.wrapping_giftbox_price),
        store_email: settings.store_email,
      };

      await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      toast('Gagal menyimpan settings', 'error');
    } finally {
      setSaving(false);
    }
  }

  function set(key: keyof StoreSettings, value: string | number) {
    setSettings((s) => ({ ...s, [key]: value }));
  }

  const fieldClass = 'rounded-xl';

  return (
    <div className="flex flex-col gap-6">

      {/* Info Toko */}
      <div className="bg-white dark:bg-card rounded-2xl border border-border p-6 flex flex-col gap-4">
        <h2 className="font-semibold text-flos-text">Informasi Toko</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-flos-text">Nama Toko</label>
            <Input value={settings.store_name} onChange={(e) => set('store_name', e.target.value)} className={fieldClass} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-flos-text">Email</label>
            <Input type="email" value={settings.store_email} onChange={(e) => set('store_email', e.target.value)} className={fieldClass} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-flos-text">Deskripsi Toko</label>
          <Textarea value={settings.store_description} onChange={(e) => set('store_description', e.target.value)} rows={2} className={`${fieldClass} resize-none`} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-flos-text">Nomor WhatsApp</label>
            <Input value={settings.phone_wa} onChange={(e) => set('phone_wa', e.target.value)} placeholder="628xxxxxxxxxx" className={fieldClass} />
            <p className="text-xs text-flos-text-secondary">Format: 628xxxxxxxxxx (tanpa + atau spasi)</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-flos-text">Alamat Toko</label>
            <Input value={settings.store_address} onChange={(e) => set('store_address', e.target.value)} className={fieldClass} />
          </div>
        </div>
      </div>

      {/* Harga */}
      <div className="bg-white dark:bg-card rounded-2xl border border-border p-6 flex flex-col gap-4">
        <h2 className="font-semibold text-flos-text">Harga Layanan</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-flos-text">Threshold Kartu Ucapan Gratis (Rp)</label>
            <Input type="number" value={settings.kartu_ucapan_threshold} onChange={(e) => set('kartu_ucapan_threshold', Number(e.target.value))} className={fieldClass} />
            <p className="text-xs text-flos-text-secondary">Pembelian di atas nilai ini, kartu ucapan gratis</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-flos-text">Harga Premium Wrapping (Rp)</label>
            <Input type="number" value={settings.wrapping_premium_price} onChange={(e) => set('wrapping_premium_price', Number(e.target.value))} className={fieldClass} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-flos-text">Harga Gift Box (Rp)</label>
            <Input type="number" value={settings.wrapping_giftbox_price} onChange={(e) => set('wrapping_giftbox_price', Number(e.target.value))} className={fieldClass} />
          </div>
        </div>
      </div>

      {/* Warna Brand */}
      <div className="bg-white dark:bg-card rounded-2xl border border-border p-6 flex flex-col gap-4">
        <h2 className="font-semibold text-flos-text">Warna Brand</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { key: 'primary_color' as const, label: 'Primary (Pink)' },
            { key: 'secondary_color' as const, label: 'Secondary (Sage)' },
            { key: 'bg_color' as const, label: 'Background' },
            { key: 'text_primary_color' as const, label: 'Text Utama' },
            { key: 'text_secondary_color' as const, label: 'Text Sekunder' },
          ].map(({ key, label }) => (
            <div key={key} className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-flos-text">{label}</label>
              <div className="flex gap-2 items-center">
                <input type="color" value={settings[key]} onChange={(e) => set(key, e.target.value)} className="w-8 h-8 rounded-lg border border-border cursor-pointer" />
                <Input value={settings[key]} onChange={(e) => set(key, e.target.value)} className={`${fieldClass} font-mono text-xs`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Save button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={saving}
          className={`gap-2 rounded-xl px-8 font-semibold transition-all ${saved ? 'bg-green-500 hover:bg-green-500' : 'bg-flos-pink hover:bg-flos-pink/90'} text-white`}
        >
          {saving ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...</>
          ) : saved ? (
            <><CheckCircle2 className="h-4 w-4" /> Tersimpan!</>
          ) : (
            <><Save className="h-4 w-4" /> Simpan Settings</>
          )}
        </Button>
      </div>

    </div>
  );
}
