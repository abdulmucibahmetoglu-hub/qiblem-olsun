import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import IslamicPattern from '../components/IslamicPattern';
import NavBar from '../components/NavBar';
import { GOLD } from '../tokens';

const items = [
  { icon: '📡', label: 'Kabe Canlı Yayını', sub: '24/7 canlı yayın', action: 'kaabe', badge: 'CANLI' },
  { icon: '📖', label: 'Dua Kitabı', sub: '432 günlük dua' },
  { icon: '🕌', label: 'Camiler', sub: 'En yakın 24 cami' },
  { icon: '🌙', label: 'Hicri Takvim', sub: '1446 Şaban' },
  { icon: '📿', label: '99 Esma', sub: "Allah'ın isimleri" },
  { icon: '🎵', label: 'Ezan Sesleri', sub: '12 ses seçeneği' },
  { icon: '⚙️', label: 'Ayarlar', sub: 'Bildirim, tema, dil' },
];

export default function MoreScreen({ onNav }) {
  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d2218 0%,#060c08 100%)' }} />
      <IslamicPattern opacity={0.03} />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '60px 20px 90px' }}>
        <div style={{ color: 'white', fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 6, marginTop: 16 }}>Özellikler</div>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 20 }}>Tüm araçlar bir arada</div>
        <div style={{ background: `linear-gradient(135deg,#2a1a00,${GOLD}22)`, border: `1px solid ${GOLD}33`, borderRadius: 20, padding: '18px 20px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ fontSize: 32 }}>✨</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: GOLD }}>Premium'a Yükselt</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>Reklamsız, tüm içerik açık</div>
          </div>
          <button style={{ background: GOLD, color: '#111', border: 'none', borderRadius: 12, padding: '8px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>Dene</button>
        </div>
        {items.map((item, i) => (
          <div key={i} onClick={() => item.action && onNav(item.action)}
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: '16px 18px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
            <div style={{ width: 46, height: 46, background: 'rgba(255,255,255,0.07)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{item.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>{item.label}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{item.sub}</div>
            </div>
            {item.badge && (
              <div style={{ background: 'rgba(255,40,40,0.2)', border: '1px solid rgba(255,40,40,0.3)', borderRadius: 99, padding: '3px 8px', display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#ff4444', animation: 'pulse 1s ease-in-out infinite' }} />
                <span style={{ fontSize: 9, fontWeight: 700, color: '#ff6666' }}>{item.badge}</span>
              </div>
            )}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        ))}
      </div>
      <NavBar active="more" onNav={onNav} />
    </Phone>
  );
}
