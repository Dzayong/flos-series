'use client';

/**
 * components/ThemeToggle.tsx
 * Tombol toggle Dark/Light mode
 *
 * Menggunakan next-themes (sudah setup di root layout)
 * Klik → ganti antara 'light' dan 'dark'
 */

import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  // mounted state untuk cegah hydration mismatch
  // (server tidak tahu theme preference user sebelum JS jalan)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render placeholder dengan ukuran sama agar tidak layout shift
    return <div className="w-9 h-9" />;
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="rounded-full text-flos-text hover:bg-flos-pink/20 hover:text-flos-pink transition-colors"
    >
      {theme === 'dark' ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </Button>
  );
}
