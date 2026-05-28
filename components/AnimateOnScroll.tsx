'use client';

/**
 * components/AnimateOnScroll.tsx
 * Wrapper untuk animasi scroll — elemen masuk dengan efek fade + slide.
 *
 * Variants:
 *  - 'fade-up'    : fade in + naik dari bawah (default)
 *  - 'fade-down'  : fade in + turun dari atas
 *  - 'fade-left'  : fade in + dari kanan ke kiri
 *  - 'fade-right' : fade in + dari kiri ke kanan
 *  - 'fade'       : hanya fade in (tanpa geser)
 *  - 'zoom'       : zoom in
 *
 * Usage:
 *   <AnimateOnScroll variant="fade-up" delay={0.2}>
 *     <MyComponent />
 *   </AnimateOnScroll>
 */

import { useInView } from '@/hooks/useInView';

type Variant = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'fade' | 'zoom';

interface Props {
  children: React.ReactNode;
  variant?: Variant;
  delay?: number;      // detik, contoh: 0.2
  duration?: number;   // detik, contoh: 0.6 (default)
  threshold?: number;  // 0–1, kapan trigger (default 0.12)
  className?: string;  // class tambahan untuk wrapper div
}

const hiddenClasses: Record<Variant, string> = {
  'fade-up':    'opacity-0 translate-y-10',
  'fade-down':  'opacity-0 -translate-y-10',
  'fade-left':  'opacity-0 translate-x-10',
  'fade-right': 'opacity-0 -translate-x-10',
  'fade':       'opacity-0',
  'zoom':       'opacity-0 scale-90',
};

const visibleClasses: Record<Variant, string> = {
  'fade-up':    'opacity-100 translate-y-0',
  'fade-down':  'opacity-100 translate-y-0',
  'fade-left':  'opacity-100 translate-x-0',
  'fade-right': 'opacity-100 translate-x-0',
  'fade':       'opacity-100',
  'zoom':       'opacity-100 scale-100',
};

export default function AnimateOnScroll({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.6,
  threshold = 0.12,
  className = '',
}: Props) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold });

  return (
    <div
      ref={ref}
      className={`transition-all will-change-transform ${inView ? visibleClasses[variant] : hiddenClasses[variant]} ${className}`}
      style={{
        transitionDuration: `${duration}s`,
        transitionDelay: inView ? `${delay}s` : '0s',
        transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }}
    >
      {children}
    </div>
  );
}
