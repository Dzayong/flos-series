'use client';

/**
 * CTABanner.tsx — Banner CTA di akhir landing page dengan scroll animation
 */

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimateOnScroll from '@/components/AnimateOnScroll';

interface Props {
  locale: string;
}

export default function CTABanner({ locale }: Props) {
  return (
    <section className="py-20 bg-gradient-to-br from-flos-pink to-rose-400 dark:from-flos-pink/80 dark:to-rose-500/80 relative overflow-hidden">
      {/* Dekorasi background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <AnimateOnScroll variant="fade-up">
          <p className="font-accent text-5xl text-white/80 mb-2">
            Special for You
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll variant="fade-up" delay={0.1}>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
            Temukan Rangkaian Bunga<br />yang Sempurna
          </h2>
        </AnimateOnScroll>
        <AnimateOnScroll variant="fade-up" delay={0.2}>
          <p className="text-white/80 text-lg mb-8 max-w-md mx-auto">
            Jelajahi koleksi lengkap kami dan temukan bunga yang pas untuk momen spesialmu.
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll variant="zoom" delay={0.3}>
          <Link href={`/${locale}/catalog`}>
            <Button
              size="lg"
              className="bg-white text-flos-pink hover:bg-white/90 shadow-lg gap-2 rounded-full px-10 font-semibold text-base hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
            >
              Lihat Katalog Lengkap
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
