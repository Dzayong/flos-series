'use client';

import { useToasts } from '@/lib/toast';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

const config = {
  success: {
    icon: CheckCircle2,
    bar: 'bg-flos-sage',
    iconColor: 'text-flos-sage',
    bg: 'bg-white dark:bg-card',
    border: 'border-flos-sage/30',
    emoji: '🌸',
  },
  error: {
    icon: XCircle,
    bar: 'bg-red-400',
    iconColor: 'text-red-400',
    bg: 'bg-white dark:bg-card',
    border: 'border-red-300/40',
    emoji: '🥀',
  },
  info: {
    icon: Info,
    bar: 'bg-flos-pink',
    iconColor: 'text-flos-pink',
    bg: 'bg-white dark:bg-card',
    border: 'border-flos-pink/30',
    emoji: '🌼',
  },
};

export default function Toaster() {
  const toasts = useToasts();

  return (
    <div className="fixed bottom-5 right-4 z-[9999] flex flex-col gap-2.5 max-w-[320px] w-full pointer-events-none">
      {toasts.map((t) => {
        const c = config[t.type];
        const Icon = c.icon;
        return (
          <div
            key={t.id}
            className={`
              pointer-events-auto flex items-start gap-3 rounded-2xl border shadow-lg px-4 py-3
              ${c.bg} ${c.border}
              animate-[slideInRight_0.3s_ease-out]
            `}
            style={{ animation: 'slideInRight 0.3s ease-out' }}
          >
            {/* Accent bar kiri */}
            <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-full ${c.bar}`} style={{ position: 'relative', flexShrink: 0, width: 3, borderRadius: 4, alignSelf: 'stretch', background: 'transparent' }} />
            <div className={`w-1 self-stretch rounded-full flex-shrink-0 ${c.bar}`} />

            <Icon className={`h-4 w-4 flex-shrink-0 mt-0.5 ${c.iconColor}`} />

            <p className="text-sm text-flos-text leading-snug flex-1">{t.message}</p>

            <span className="text-base leading-none">{c.emoji}</span>
          </div>
        );
      })}

      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
