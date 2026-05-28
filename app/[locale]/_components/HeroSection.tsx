'use client';

/**
 * HeroSection.tsx — Hero landing page dengan animated SVG flower
 *
 * Layout (desktop): teks kiri, animasi bunga kanan
 * Layout (mobile): animasi atas, teks bawah
 */

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FlowerBloom from '@/components/FlowerBloom';

interface Props {
  locale: string;
}

export default function HeroSection({ locale }: Props) {
  const t = useTranslations('hero');
  const waPhone = process.env.NEXT_PUBLIC_WA_PHONE ?? '6288979350440';

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-flos-cream dark:bg-background pt-16">
      {/* Background decorative blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-flos-pink/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-flos-sage/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-flos-pink/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Teks konten */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            {/* Accent tagline — font Great Vibes */}
            <p className="font-accent text-4xl text-flos-pink leading-none animate-fade-in" style={{ animationDelay: '0.1s' }}>
              {t('tagline')}
            </p>

            {/* Judul utama */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-flos-text leading-tight">
              {t('title').split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-flos-text-secondary leading-relaxed max-w-md">
              {t('subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <Link href={`/${locale}/catalog`}>
                <Button
                  size="lg"
                  className="bg-flos-pink hover:bg-flos-pink/90 text-white shadow-lg hover:shadow-flos-pink/30 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 gap-2 rounded-full px-8"
                >
                  {t('cta_catalog')}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a
                href={`https://wa.me/${waPhone}?text=Halo%20Flos.series%2C%20saya%20ingin%20bertanya%20tentang%20bunga%20%F0%9F%8C%B8`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="border-flos-sage text-flos-sage hover:bg-flos-sage hover:text-white gap-2 rounded-full px-8 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('cta_wa')}
                </Button>
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 mt-4">
              <div className="flex -space-x-2">
                {['bg-flos-pink', 'bg-flos-sage', 'bg-amber-400'].map((color, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full border-2 border-white dark:border-background ${color} flex items-center justify-center text-white text-xs font-bold shadow-sm`}
                  >
                    {['A', 'B', 'C'][i]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-flos-text-secondary">
                <span className="font-semibold text-flos-text">100+</span> pelanggan puas 🌸
              </p>
            </div>
          </div>

          {/* Animated Flower */}
          <div className="flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-full max-w-md aspect-square">
              {/* Gradient background circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-flos-pink/15 via-flos-cream/50 to-flos-sage/15 dark:from-flos-pink/10 dark:to-flos-sage/10" />

              {/* SVG Flower animation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <FlowerBloom />
              </div>

              {/* Floating card — Fresh Today */}
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-card rounded-2xl shadow-lg p-3 border border-border hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 z-10">
                <p className="text-xs text-flos-text-secondary font-medium">Fresh Today</p>
                <p className="text-sm font-bold text-flos-text">Mawar Ecuador 🌹</p>
              </div>

              {/* Floating card — Pengiriman */}
              <div className="absolute -top-4 -right-4 bg-flos-pink text-white rounded-2xl shadow-lg p-3 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 z-10">
                <p className="text-xs font-medium opacity-80">Bandung & Cimahi</p>
                <p className="text-sm font-bold">Pengiriman Hari Ini 🚀</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <div className="w-0.5 h-8 bg-flos-pink/40 rounded-full" />
        <div className="w-1.5 h-1.5 rounded-full bg-flos-pink/40" />
      </div>
    </section>
  );
}
