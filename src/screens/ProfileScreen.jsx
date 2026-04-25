import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import IslamicPattern from '../components/IslamicPattern';
import Particles from '../components/Particles';
import NavBar from '../components/NavBar';
import AdBanner from '../components/AdBanner';
import { G, GOLD } from '../tokens';

const menuItems = [
  { icon: '✏️', label: 'Profili Düzenle', sub: 'Ad, soyad, fotoğraf', action: 'editprofile' },
  { icon: '🔔', label: 'Bildirim Ayarları', sub: 'Ezan ve vakitler', action: 'settings' },
  { icon: '🎵', label: 'Ezan Sesi', sub: 'Mekke Ezanı seçili', action: 'ezan' },
  { icon: '🕌', label: 'En Yakın Cami', sub: '580m uzakta' },
  { icon: '📍', label: 'Konum', sub: 'İstanbul, Türkiye' },
  { icon: '🌙', label: 'Uygulama Ayarları', sub: 'Tema, dil, hesap', action: 'settings' },
  { icon: '🗑️', label: 'Hesabı Sil', sub: 'Kalıcı işlem', danger: true, action: 'deleteaccount' },
];

export default function ProfileScreen({ onNav }) {
  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d2218 0%,#060c08 100%)' }} />
      <IslamicPattern opacity={0.03} />
      <Particles count={12} color="rgba(212,168,67,0.25)" />
      <StatusBar light />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 270, background: `linear-gradient(170deg,${G.deep},#0d1a12)`, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 70% 40%, rgba(58,140,85,0.15) 0%, transparent 60%)' }} />
      </div>
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '60px 0 90px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 28, paddingBottom: 24 }}>
          <div style={{ position: 'relative', marginBottom: 14 }}>
            <div style={{ width: 90, height: 90, borderRadius: 99, background: `linear-gradient(135deg,${G.mid},${G.bright})`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid rgba(255,255,255,0.15)', boxShadow: `0 12px 40px ${G.mid}55`, animation: 'pulseGlowGreen 3s ease-in-out infinite' }}>
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="white" strokeWidth="2" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
            </div>
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, background: GOLD, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #07100a', cursor: 'pointer' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="#111" strokeWidth="2.5" strokeLinecap="round" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
          <div style={{ color: 'white', fontSize: 22, fontWeight: 800, letterSpacing: '-0.4px' }}>Ahmed Yılmaz</div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginTop: 3 }}>ahmed@email.com</div>
          <div style={{ marginTop: 10, background: `${GOLD}18`, border: `1px solid ${GOLD}44`, borderRadius: 99, padding: '5px 14px', display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ fontSize: 12 }}>✨</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: GOLD }}>Ücretsiz Plan</span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginLeft: 4, cursor: 'pointer' }}>Yükselt →</span>
          </div>
        </div>
        <div style={{ padding: '0 20px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '18px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', marginBottom: 14 }}>
            {[{ v: '14', l: 'Gün Serisi' }, { v: '847', l: 'Namaz' }, { v: '%94', l: 'Tamamlama' }].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: GOLD }}>{s.v}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
          {menuItems.map((item, i) => (
            <div key={i} onClick={() => item.action && onNav(item.action)}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '14px 16px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
              <div style={{ width: 44, height: 44, background: item.danger ? 'rgba(229,62,62,0.12)' : 'rgba(255,255,255,0.07)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{item.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: item.danger ? '#ff6666' : 'rgba(255,255,255,0.85)' }}>{item.label}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{item.sub}</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          ))}
        </div>
      </div>
      <AdBanner type="bottom" />
      <NavBar active="more" onNav={onNav} />
    </Phone>
  );
}
