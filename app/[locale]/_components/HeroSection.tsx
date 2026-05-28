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
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-flos-cream dark:bg-background pt-16">
      {/* Background decorative blobs — lebih kecil di mobile */}
      <div className="absolute top-10 right-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-flos-pink/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-10 left-0 w-36 h-36 sm:w-56 sm:h-56 lg:w-72 lg:h-72 bg-flos-sage/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-12 items-center">

          {/* Animated Flower — atas di mobile, kecil */}
          <div className="flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-44 h-44 sm:w-64 sm:h-64 lg:w-full lg:max-w-md lg:aspect-square">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-flos-pink/15 via-flos-cream/50 to-flos-sage/15 dark:from-flos-pink/10 dark:to-flos-sage/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <FlowerBloom />
              </div>

              {/* Floating cards — sembunyikan di mobile kecil */}
              <div className="hidden sm:block absolute -bottom-3 -left-3 lg:-bottom-4 lg:-left-4 bg-white dark:bg-card rounded-xl lg:rounded-2xl shadow-lg p-2 lg:p-3 border border-border z-10">
                <p className="text-[10px] lg:text-xs text-flos-text-secondary font-medium">Fresh Today</p>
                <p className="text-xs lg:text-sm font-bold text-flos-text">Mawar Ecuador 🌹</p>
              </div>
              <div className="hidden sm:block absolute -top-3 -right-3 lg:-top-4 lg:-right-4 bg-flos-pink text-white rounded-xl lg:rounded-2xl shadow-lg p-2 lg:p-3 z-10">
                <p className="text-[10px] lg:text-xs font-medium opacity-80">Bandung & Cimahi</p>
                <p className="text-xs lg:text-sm font-bold">Hari Ini 🚀</p>
              </div>
            </div>
          </div>

          {/* Teks konten */}
          <div className="flex flex-col gap-3 sm:gap-5 lg:gap-6 order-2 lg:order-1 text-center lg:text-left">
            <p className="font-accent text-2xl sm:text-3xl lg:text-4xl text-flos-pink leading-none">
              {t('tagline')}
            </p>

            <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-flos-text leading-tight">
              {t('title').split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-flos-text-secondary leading-relaxed max-w-md mx-auto lg:mx-0">
              {t('subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-row gap-2 sm:gap-3 mt-1 justify-center lg:justify-start">
              <Link href={`/${locale}/catalog`}>
                <Button
                  size="sm"
                  className="sm:text-base bg-flos-pink hover:bg-flos-pink/90 text-white shadow-md hover:-translate-y-0.5 transition-all duration-200 gap-1.5 rounded-full px-5 sm:px-8 sm:py-5 text-xs sm:text-sm"
                >
                  {t('cta_catalog')}
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Button>
              </Link>
              <a
                href={`https://wa.me/${waPhone}?text=Halo%20Flos.series%2C%20saya%20ingin%20bertanya%20tentang%20bunga%20%F0%9F%8C%B8`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="border-flos-sage text-flos-sage hover:bg-flos-sage hover:text-white gap-1.5 rounded-full px-5 sm:px-8 sm:py-5 text-xs sm:text-sm hover:-translate-y-0.5 transition-all duration-200"
                >
                  <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  {t('cta_wa')}
                </Button>
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-2 sm:gap-3 justify-center lg:justify-start">
              <div className="flex -space-x-1.5">
                {['bg-flos-pink', 'bg-flos-sage', 'bg-amber-400'].map((color, i) => (
                  <div
                    key={i}
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white dark:border-background ${color} flex items-center justify-center text-white text-[9px] sm:text-xs font-bold shadow-sm`}
                  >
                    {['A', 'B', 'C'][i]}
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-flos-text-secondary">
                <span className="font-semibold text-flos-text">100+</span> pelanggan puas 🌸
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <div className="w-0.5 h-6 bg-flos-pink/40 rounded-full" />
        <div className="w-1.5 h-1.5 rounded-full bg-flos-pink/40" />
      </div>
    </section>
  );
}
