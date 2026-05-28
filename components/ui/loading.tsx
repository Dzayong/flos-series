'use client';

interface Props {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullscreen?: boolean;
}

const sizes = {
  sm: 'w-6 h-6',
  md: 'w-10 h-10',
  lg: 'w-16 h-16',
};

export default function Loading({ size = 'md', text, fullscreen = false }: Props) {
  const inner = (
    <div className="flex flex-col items-center gap-3">
      {/* Animated petals spinner */}
      <div className={`relative ${sizes[size]}`}>
        <style>{`
          @keyframes flos-spin-petal {
            0%   { opacity: 0.15; transform: rotate(var(--r)) translateY(-38%) scale(0.8); }
            50%  { opacity: 1;    transform: rotate(var(--r)) translateY(-38%) scale(1.1); }
            100% { opacity: 0.15; transform: rotate(var(--r)) translateY(-38%) scale(0.8); }
          }
        `}</style>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <span
            key={deg}
            className="absolute inset-0 flex items-center justify-center"
            style={{ '--r': `${deg}deg` } as React.CSSProperties}
          >
            <span
              className="block rounded-full bg-flos-pink"
              style={{
                width: '28%',
                height: '44%',
                borderRadius: '50%',
                transform: `rotate(${deg}deg) translateY(-38%) scale(0.85)`,
                animation: `flos-spin-petal 1.2s ease-in-out ${i * 0.15}s infinite`,
              }}
            />
          </span>
        ))}
        {/* Center dot */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="block w-[22%] h-[22%] rounded-full bg-flos-sage opacity-80" />
        </span>
      </div>

      {text && (
        <p className="text-sm text-flos-text-secondary font-medium animate-pulse">{text}</p>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        {inner}
      </div>
    );
  }

  return inner;
}
