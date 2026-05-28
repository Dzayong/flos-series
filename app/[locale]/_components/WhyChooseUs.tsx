'use client';

/**
 * WhyChooseUs.tsx — 3 keunggulan Flos.series dengan scroll animation
 */

import AnimateOnScroll from '@/components/AnimateOnScroll';

const features = [
  {
    emoji: '🌹',
    title: 'Bunga Segar Premium',
    description:
      'Semua bunga dipilih dari petani terpercaya, tiba di tangan kamu dalam kondisi segar dan cantik.',
  },
  {
    emoji: '🚀',
    title: 'Pengiriman Hari Ini',
    description:
      'Pesan sebelum jam 12 siang, bunga sampai hari yang sama untuk area Bandung & Cimahi.',
  },
  {
    emoji: '💝',
    title: 'Custom Arrangement',
    description:
      'Sesuaikan buket sesuai keinginan — pilih warna, ukuran, wrapping, hingga kartu ucapan personal.',
  },
];

interface Props {
  locale: string;
}

export default function WhyChooseUs({ locale: _locale }: Props) {
  return (
    <section className="py-20 bg-flos-cream dark:bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimateOnScroll variant="fade-up" className="text-center mb-12">
          <p className="text-flos-sage font-medium text-sm uppercase tracking-widest mb-2">
            Kenapa Kami
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-flos-text">
            Beda dari yang Lain
          </h2>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <AnimateOnScroll key={i} variant="fade-up" delay={i * 0.15} threshold={0.1}>
              <div className="bg-white dark:bg-card rounded-2xl p-8 text-center border border-border hover:border-flos-pink/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {f.emoji}
                </div>
                <h3 className="font-heading text-xl font-semibold text-flos-text mb-3">
                  {f.title}
                </h3>
                <p className="text-flos-text-secondary leading-relaxed text-sm">
                  {f.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
