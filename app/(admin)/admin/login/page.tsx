'use client';

/**
 * app/(admin)/admin/login/page.tsx
 * URL: /admin/login — Halaman login admin
 *
 * Akses via: http://localhost:3000/admin/login
 * Proxy matcher sudah mengecualikan /admin/* dari i18n redirect.
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Flower2, Eye, EyeOff, Lock, Mail, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res  = await fetch('/api/auth?action=login', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success) {
        router.push('/admin/dashboard');
        router.refresh();
      } else {
        setError(data.error ?? 'Login gagal. Periksa email & password kamu.');
      }
    } catch {
      setError('Terjadi kesalahan jaringan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-flos-cream via-white to-flos-pink/5 dark:from-background dark:to-card flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-flos-pink/20 to-flos-pink/5 rounded-2xl flex items-center justify-center shadow-sm border border-flos-pink/20">
              <Flower2 className="h-8 w-8 text-flos-pink" />
            </div>
          </div>
          <h1 className="font-heading text-2xl font-bold text-flos-text">Admin Panel</h1>
          <p className="text-sm text-flos-text-secondary mt-1">Masuk ke dashboard Flos.series</p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-card rounded-3xl border border-border shadow-lg shadow-flos-pink/5 p-8">
          <form onSubmit={handleLogin} className="flex flex-col gap-5">

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-flos-text">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@flos.series"
                  required
                  autoComplete="email"
                  className="pl-9 rounded-xl"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-flos-text">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  className="pl-9 pr-9 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-flos-text transition-colors"
                  aria-label={showPass ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Error alert */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-xl flex items-start gap-2">
                <span className="mt-0.5">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="bg-flos-pink hover:bg-flos-pink/90 text-white rounded-xl font-semibold mt-1 gap-2"
            >
              {loading ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Memverifikasi...</>
              ) : (
                'Masuk ke Dashboard'
              )}
            </Button>

          </form>
        </div>

        <p className="text-center text-xs text-flos-text-secondary mt-6">
          © {new Date().getFullYear()} Flos.series · Admin Area
        </p>
      </div>
    </div>
  );
}
