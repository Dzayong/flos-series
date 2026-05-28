/**
 * app/(admin)/admin/dashboard/settings/page.tsx
 * URL: /admin/dashboard/settings — Pengaturan toko
 */

import { isAdminAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getSettings } from '@/lib/sheets';
import SettingsClient from './SettingsClient';

export const metadata = { title: 'Pengaturan Toko' };

export default async function AdminSettingsPage() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) redirect('/admin/login');

  const settings = await getSettings().catch(() => null);

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-flos-text">Pengaturan Toko</h1>
        <p className="text-sm text-flos-text-secondary mt-1">
          Semua perubahan langsung disimpan ke Google Sheets
        </p>
      </div>
      <SettingsClient initialSettings={settings} />
    </div>
  );
}
