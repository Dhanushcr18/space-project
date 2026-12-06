import { useMemo } from 'react';

export default function SpaceBackground({
  count = 85,
  twinkle = true,
  radialClass = 'bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.10)_0%,rgba(14,19,36,0.4)_45%,rgba(8,13,30,1)_85%)]',
}) {
  const stars = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: i % 3 === 0 ? 2.5 : i % 4 === 0 ? 2 : 1.3,
      left: `${(i * 73 + 17) % 100}%`,
      top: `${(i * 41 + 29) % 100}%`,
      delay: `${((i % 7) * 0.6).toFixed(1)}s`,
      opacity: (0.18 + (i % 5) * 0.15).toFixed(2),
    }));
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className={`absolute inset-0 ${radialClass}`} />
      <div className="absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className={`${twinkle ? 'star-dot ' : ''}absolute rounded-full bg-on-surface`}
            style={{
              width: `${s.size}px`,
              height: `${s.size}px`,
              left: s.left,
              top: s.top,
              animationDelay: s.delay,
              opacity: s.opacity,
            }}
          />
        ))}
      </div>
    </div>
  );
}
