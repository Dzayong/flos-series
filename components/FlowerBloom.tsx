'use client';

/**
 * components/FlowerBloom.tsx
 * Animated SVG flower — dipakai di HeroSection sebagai ilustrasi utama.
 * Pure CSS animation, tidak butuh library external.
 * Warna menggunakan brand Flos.series: pink, sage, golden.
 */

export default function FlowerBloom() {
  const outerAngles = [0, 45, 90, 135, 180, 225, 270, 315];
  const innerAngles = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
  const sparkles = [
    { cx: 45, cy: 55, r: 5, delay: 0 },
    { cx: 258, cy: 72, r: 4, delay: 0.6 },
    { cx: 65, cy: 245, r: 4, delay: 1.2 },
    { cx: 242, cy: 238, r: 5, delay: 0.9 },
    { cx: 28, cy: 155, r: 3, delay: 1.5 },
    { cx: 272, cy: 148, r: 3, delay: 0.3 },
    { cx: 150, cy: 22, r: 3.5, delay: 1.8 },
  ];

  return (
    <div className="w-full h-full flex items-center justify-center select-none">
      <style>{`
        @keyframes flos-petal-breathe {
          0%, 100% { opacity: 0.80; transform: scale(1); }
          50%       { opacity: 1;    transform: scale(1.06); }
        }
        @keyframes flos-sway {
          0%, 100% { transform: rotate(-3deg) translateY(0px); }
          33%       { transform: rotate(2deg)  translateY(-4px); }
          66%       { transform: rotate(-1deg) translateY(-2px); }
        }
        @keyframes flos-center-pulse {
          0%, 100% { transform: scale(1); }
          50%       { transform: scale(1.08); }
        }
        @keyframes flos-sparkle {
          0%, 100% { opacity: 0;    transform: scale(0.5); }
          40%, 60% { opacity: 0.9;  transform: scale(1.2); }
        }
        @keyframes flos-leaf-sway {
          0%, 100% { transform: rotate(-30deg); }
          50%       { transform: rotate(-24deg); }
        }
        @keyframes flos-leaf-sway-r {
          0%, 100% { transform: rotate(30deg); }
          50%       { transform: rotate(24deg); }
        }
        .flos-flower-group {
          transform-origin: 150px 150px;
          animation: flos-sway 7s ease-in-out infinite;
        }
        .flos-petal-outer {
          transform-origin: 150px 150px;
          animation: flos-petal-breathe 3s ease-in-out infinite;
        }
        .flos-petal-inner {
          transform-origin: 150px 150px;
          animation: flos-petal-breathe 2.4s ease-in-out infinite;
        }
        .flos-center {
          transform-origin: 150px 150px;
          animation: flos-center-pulse 2.5s ease-in-out infinite;
        }
        .flos-sparkle {
          animation: flos-sparkle 2.8s ease-in-out infinite;
        }
        .flos-leaf-l {
          transform-origin: 110px 215px;
          animation: flos-leaf-sway 4s ease-in-out infinite;
        }
        .flos-leaf-r {
          transform-origin: 190px 215px;
          animation: flos-leaf-sway-r 4s ease-in-out infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 300 300"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-label="Ilustrasi bunga Flos.series"
        role="img"
      >
        <defs>
          <radialGradient id="flos-grad-outer" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F9C6CC" />
            <stop offset="100%" stopColor="#D4626E" />
          </radialGradient>
          <radialGradient id="flos-grad-inner" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#B8DFC8" />
            <stop offset="100%" stopColor="#5E9E79" />
          </radialGradient>
          <radialGradient id="flos-grad-center" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFE8A0" />
            <stop offset="100%" stopColor="#E8930A" />
          </radialGradient>
          <filter id="flos-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Glow aura behind flower */}
        <circle cx="150" cy="150" r="90" fill="#F9C6CC" opacity="0.12" className="flos-center" />
        <circle cx="150" cy="150" r="70" fill="#F9C6CC" opacity="0.10" className="flos-center" />

        {/* Main flower group — sway keseluruhan */}
        <g className="flos-flower-group">

          {/* Outer petals (pink) */}
          {outerAngles.map((angle, i) => (
            <g key={`op-${i}`} transform={`rotate(${angle}, 150, 150)`}>
              <ellipse
                cx="150"
                cy="88"
                rx="20"
                ry="38"
                fill="url(#flos-grad-outer)"
                className="flos-petal-outer"
                style={{ animationDelay: `${i * 0.28}s` }}
                filter="url(#flos-glow)"
              />
            </g>
          ))}

          {/* Inner petals (sage green) */}
          {innerAngles.map((angle, i) => (
            <g key={`ip-${i}`} transform={`rotate(${angle}, 150, 150)`}>
              <ellipse
                cx="150"
                cy="110"
                rx="13"
                ry="26"
                fill="url(#flos-grad-inner)"
                opacity="0.88"
                className="flos-petal-inner"
                style={{ animationDelay: `${i * 0.22 + 0.15}s` }}
              />
            </g>
          ))}

          {/* Center golden */}
          <circle
            cx="150"
            cy="150"
            r="33"
            fill="url(#flos-grad-center)"
            className="flos-center"
            filter="url(#flos-glow)"
          />
          <circle cx="150" cy="150" r="22" fill="#FFF0B0" opacity="0.9" />

          {/* Pollen dots */}
          {[0, 72, 144, 216, 288].map((a, i) => {
            const rad = (a * Math.PI) / 180;
            return (
              <circle
                key={`pd-${i}`}
                cx={150 + 14 * Math.cos(rad)}
                cy={150 + 14 * Math.sin(rad)}
                r="3.5"
                fill="#C47A10"
                opacity="0.85"
              />
            );
          })}
          <circle cx="150" cy="150" r="5" fill="#A05C08" />

          {/* Leaves */}
          <ellipse
            cx="110"
            cy="215"
            rx="28"
            ry="11"
            fill="#5E9E79"
            opacity="0.9"
            className="flos-leaf-l"
          />
          <ellipse
            cx="190"
            cy="215"
            rx="28"
            ry="11"
            fill="#5E9E79"
            opacity="0.9"
            className="flos-leaf-r"
          />
          {/* Leaf veins */}
          <line x1="86" y1="215" x2="134" y2="215" stroke="#4A8060" strokeWidth="1.5" opacity="0.6"
            transform="rotate(-30, 110, 215)" />
          <line x1="166" y1="215" x2="214" y2="215" stroke="#4A8060" strokeWidth="1.5" opacity="0.6"
            transform="rotate(30, 190, 215)" />
        </g>

        {/* Floating sparkle dots (outside sway group) */}
        {sparkles.map((s, i) => (
          <circle
            key={`sp-${i}`}
            cx={s.cx}
            cy={s.cy}
            r={s.r}
            fill="#D4626E"
            className="flos-sparkle"
            style={{ animationDelay: `${s.delay}s` }}
          />
        ))}

        {/* Small floating petals */}
        <ellipse cx="52" cy="120" rx="6" ry="10" fill="#F9C6CC" opacity="0"
          className="flos-sparkle" style={{ animationDelay: '0.8s', transform: 'rotate(20deg)', transformOrigin: '52px 120px' }} />
        <ellipse cx="248" cy="200" rx="5" ry="9" fill="#B8DFC8" opacity="0"
          className="flos-sparkle" style={{ animationDelay: '1.4s', transform: 'rotate(-15deg)', transformOrigin: '248px 200px' }} />
      </svg>
    </div>
  );
}
