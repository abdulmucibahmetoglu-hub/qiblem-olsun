import { useMemo } from 'react';
import { GOLD, G } from '../tokens';

const ADS = [
  { brand: 'Kuran Akademi', copy: 'Tecvid öğren, hafız ol. Ücretsiz dene!', color: '#1a2e40', accent: '#4a9fd4', icon: '📚' },
  { brand: 'Hac & Umre Turu', copy: '2026 Ramazan umresi — erken kayıt fırsatı', color: '#2a1a00', accent: GOLD, icon: '🕋' },
  { brand: 'İslami Finans', copy: 'Faizsiz yatırım hesabı açın', color: '#1a2a1a', accent: G.bright, icon: '💚' },
];

export default function AdBanner({ type = 'bottom' }) {
  const ad = useMemo(() => ADS[Math.floor(Math.random() * ADS.length)], []);

  if (type === 'inline') return (
    <div style={{ margin: '0 0 14px', background: ad.color, border: `1px solid ${ad.accent}22`, borderRadius: 16, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -10, right: -10, fontSize: 60, opacity: 0.06 }}>{ad.icon}</div>
      <div style={{ width: 36, height: 36, background: `${ad.accent}22`, border: `1px solid ${ad.accent}44`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{ad.icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.8px', background: 'rgba(255,255,255,0.08)', borderRadius: 4, padding: '2px 5px' }}>REKLAM</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: ad.accent }}>{ad.brand}</span>
        </div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', lineHeight: 1.3 }}>{ad.copy}</div>
      </div>
      <div style={{ flexShrink: 0, background: `${ad.accent}22`, border: `1px solid ${ad.accent}44`, borderRadius: 8, padding: '5px 10px', cursor: 'pointer' }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: ad.accent }}>İncele</span>
      </div>
    </div>
  );

  return (
    <div style={{ position: 'absolute', bottom: 82, left: 12, right: 12, background: `${ad.color}f0`, backdropFilter: 'blur(16px)', border: `1px solid ${ad.accent}22`, borderRadius: 14, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10, zIndex: 40 }}>
      <span style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.8px', background: 'rgba(255,255,255,0.06)', borderRadius: 4, padding: '2px 5px', flexShrink: 0 }}>REKLAM</span>
      <div style={{ fontSize: 16, flexShrink: 0 }}>{ad.icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: ad.accent, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ad.brand}</div>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ad.copy}</div>
      </div>
      <div style={{ flexShrink: 0, background: `${ad.accent}22`, borderRadius: 8, padding: '4px 10px', cursor: 'pointer', border: `1px solid ${ad.accent}44` }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: ad.accent }}>Git</span>
      </div>
      <div style={{ position: 'absolute', top: 6, right: 6, width: 14, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.2)', fontSize: 12, lineHeight: 1 }}>×</div>
    </div>
  );
}
