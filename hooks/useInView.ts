'use client';

/**
 * hooks/useInView.ts
 * Hook ringan pakai IntersectionObserver — tidak perlu library external.
 * Dipakai untuk animasi scroll: elemen fade-in saat masuk viewport.
 *
 * Usage:
 *   const [ref, inView] = useInView({ threshold: 0.15 });
 *   <div ref={ref} className={inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}>
 */

import { useEffect, useRef, useState } from 'react';

interface Options {
  threshold?: number;   // 0–1, berapa persen element harus terlihat (default 0.15)
  once?: boolean;       // jika true, animasi hanya jalan sekali (default true)
  rootMargin?: string;  // offset dari viewport (default '0px')
}

export function useInView<T extends Element = HTMLDivElement>({
  threshold = 0.15,
  once = true,
  rootMargin = '0px',
}: Options = {}): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once, rootMargin]);

  return [ref, inView];
}
