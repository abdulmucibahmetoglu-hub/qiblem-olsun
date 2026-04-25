import { useMemo } from 'react';

export default function Particles({ count = 18, color = 'rgba(212,168,67,0.6)', size = 2 }) {
  const particles = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    bottom: Math.random() * 30,
    delay: Math.random() * 6,
    dur: 4 + Math.random() * 5,
    s: size * (0.5 + Math.random()),
  })), [count, size]);

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: 'absolute', bottom: `${p.bottom}%`, left: `${p.x}%`,
          width: p.s, height: p.s, borderRadius: '50%', background: color,
          animation: `starFloat ${p.dur}s ${p.delay}s ease-out infinite`,
        }} />
      ))}
    </div>
  );
}
