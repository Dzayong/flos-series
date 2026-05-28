/**
 * Admin Settings — edit settings toko dari Sheets
 */

import { isAdminAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getSettings } from '@/lib/sheets';
import AdminNav from '../../_components/AdminNav';
import SettingsClient from './_SettingsClient';

export const metadata = { title: 'Pengaturan Toko' };

export default async function AdminSettingsPage() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) redirect('/admin/login');

  const settings = await getSettings().catch(() => null);

  return (
    <div className="min-h-screen bg-flos-cream dark:bg-background">
      <AdminNav />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20">
        <div className="mb-6">
          <h1 className="font-heading text-2xl font-bold text-flos-text">Pengaturan Toko</h1>
          <p className="text-sm text-flos-text-secondary">Semua perubahan langsung disimpan ke Google Sheets</p>
        </div>
        <SettingsClient initialSettings={settings} />
      </main>
    </div>
  );
}
