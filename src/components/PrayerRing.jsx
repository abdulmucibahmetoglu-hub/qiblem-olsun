import { GOLD, GOLD2 } from '../tokens';

export default function PrayerRing({ pct = 0.72, label = 'İkindi', time = '16:22', remaining = '3s 12dk' }) {
  const r = 64;
  const circ = 2 * Math.PI * r;
  const dash = circ * (1 - pct);
  return (
    <div style={{ position: 'relative', width: 160, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="160" height="160" viewBox="0 0 160 160" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={GOLD2} /><stop offset="100%" stopColor={GOLD} />
          </linearGradient>
        </defs>
        <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="6" />
        <circle cx="80" cy="80" r={r} fill="none" stroke="url(#ringGrad)" strokeWidth="6"
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash}
          transform="rotate(-90 80 80)" style={{ transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <div style={{ textAlign: 'center', zIndex: 1 }}>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', letterSpacing: '1px', fontWeight: 600, marginBottom: 2 }}>SONRAKİ</div>
        <div style={{ fontSize: 13, color: 'white', fontWeight: 700, marginBottom: 1 }}>{label}</div>
        <div style={{ fontSize: 20, color: GOLD, fontWeight: 800, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>{time}</div>
        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', marginTop: 3 }}>{remaining}</div>
      </div>
    </div>
  );
}
