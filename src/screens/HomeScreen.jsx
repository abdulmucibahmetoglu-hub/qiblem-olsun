import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import Particles from '../components/Particles';
import IslamicPattern from '../components/IslamicPattern';
import NavBar from '../components/NavBar';
import PrayerRing from '../components/PrayerRing';
import AdBanner from '../components/AdBanner';
import { G, GOLD, GOLD2 } from '../tokens';

const prayers = [
  { n: 'Sabah', t: '05:24', done: true },
  { n: 'Güneş', t: '06:58', done: true },
  { n: 'Öğle', t: '12:48', done: true },
  { n: 'İkindi', t: '16:22', next: true },
  { n: 'Akşam', t: '19:34' },
  { n: 'Yatsı', t: '21:05' },
];

export default function HomeScreen({ onNav }) {
  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d2218 0%,#071410 60%,#040c08 100%)' }} />
      <IslamicPattern opacity={0.03} />
      <Particles count={16} color="rgba(212,168,67,0.35)" />
      <StatusBar light />
      {/* Header */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 320, overflow: 'hidden' }}>
        <div style={{ padding: '68px 24px 0', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="rgba(255,255,255,0.4)" /></svg>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, letterSpacing: '0.3px' }}>İstanbul, Türkiye</div>
              </div>
              <div style={{ color: 'white', fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px' }}>İyi günler, Ahmed 👋</div>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 99, background: `linear-gradient(135deg,${G.mid},${G.bright})`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(255,255,255,0.15)', animation: 'pulseGlowGreen 3s ease-in-out infinite' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="white" strokeWidth="2" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
            </div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: '20px', display: 'flex', alignItems: 'center', gap: 20 }}>
            <PrayerRing pct={0.72} label="İkindi" time="16:22" remaining="3s 12dk kaldı" />
            <div style={{ flex: 1 }}>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10, letterSpacing: '1.2px', fontWeight: 700, marginBottom: 6 }}>BUGÜN</div>
              {prayers.slice(3, 6).map(p => (
                <div key={p.n} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {p.next && <div style={{ width: 5, height: 5, borderRadius: '50%', background: GOLD, flexShrink: 0, animation: 'pulse 1.5s ease-in-out infinite' }} />}
                    {!p.next && <div style={{ width: 5 }} />}
                    <span style={{ fontSize: 13, fontWeight: p.next ? 700 : 400, color: p.next ? 'white' : 'rgba(255,255,255,0.4)' }}>{p.n}</span>
                  </div>
                  <span style={{ fontSize: 13, color: p.next ? GOLD : 'rgba(255,255,255,0.3)', fontWeight: p.next ? 700 : 400, fontVariantNumeric: 'tabular-nums' }}>{p.t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Scrollable content */}
      <div style={{ position: 'absolute', top: 308, left: 0, right: 0, bottom: 0, overflowY: 'auto', padding: '16px 20px 90px' }}>
        {/* Quick actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
          <div onClick={() => onNav && onNav('qibla')} style={{ background: `linear-gradient(135deg,${G.deep},#0d1a12)`, border: '1px solid rgba(58,140,85,0.3)', borderRadius: 20, padding: '18px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -10, right: -10, opacity: 0.12, animation: 'spinSlow 20s linear infinite' }}>
              <svg width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" stroke={GOLD} strokeWidth="1.5" fill="none" /><line x1="40" y1="4" x2="40" y2="76" stroke={GOLD} strokeWidth="0.8" /><line x1="4" y1="40" x2="76" y2="40" stroke={GOLD} strokeWidth="0.8" /></svg>
            </div>
            <div style={{ width: 40, height: 40, background: 'rgba(58,140,85,0.2)', border: '1px solid rgba(58,140,85,0.3)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={G.bright} strokeWidth="2" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke={G.bright} strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="12" r="2.5" fill={GOLD} /></svg>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>Kıble Yönü</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>AR görünüm →</div>
          </div>
          <div onClick={() => onNav && onNav('tasbeeh')} style={{ background: 'linear-gradient(135deg,#1e0a30,#120620)', border: '1px solid rgba(144,96,212,0.3)', borderRadius: 20, padding: '18px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: -5, right: -5, opacity: 0.15 }}>
              <svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="12" r="10" stroke={GOLD} strokeWidth="2" fill="none" /><circle cx="30" cy="52" r="4" stroke={GOLD} strokeWidth="1.5" fill="none" /><circle cx="52" cy="30" r="4" stroke={GOLD} strokeWidth="1.5" fill="none" /><circle cx="8" cy="30" r="4" stroke={GOLD} strokeWidth="1.5" fill="none" /><circle cx="45.6" cy="14.4" r="4" stroke={GOLD} strokeWidth="1.5" fill="none" /><circle cx="14.4" cy="14.4" r="4" stroke={GOLD} strokeWidth="1.5" fill="none" /><circle cx="45.6" cy="45.6" r="4" stroke={GOLD} strokeWidth="1.5" fill="none" /><circle cx="14.4" cy="45.6" r="4" stroke={GOLD} strokeWidth="1.5" fill="none" /></svg>
            </div>
            <div style={{ width: 40, height: 40, background: 'rgba(144,96,212,0.2)', border: '1px solid rgba(144,96,212,0.3)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="5" r="3" stroke="#b080f0" strokeWidth="2" /><path d="M12 8c0 0-5 2-7 6s0 8 5 8 8-3 8-7c0-3-2-4-2-4" stroke="#b080f0" strokeWidth="2" strokeLinecap="round" /><circle cx="6" cy="17" r="2" stroke="#b080f0" strokeWidth="1.5" /></svg>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>Tesbih</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>Zikir sayacı →</div>
          </div>
        </div>
        {/* Streak */}
        <div style={{ background: 'linear-gradient(135deg,#3d1a00,#5a2800)', border: '1px solid rgba(212,168,67,0.2)', borderRadius: 20, padding: '18px 20px', marginBottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -20, right: -20, fontSize: 100, opacity: 0.08, animation: 'fireFlicker 1.5s ease-in-out infinite' }}>🔥</div>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10, letterSpacing: '1px', fontWeight: 700, marginBottom: 4 }}>NAMAZ SERİSİ</div>
            <div style={{ color: 'white', fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ animation: 'fireFlicker 1.2s ease-in-out infinite', display: 'inline-block' }}>🔥</span>14 Gün
            </div>
            <div style={{ color: GOLD, fontSize: 12, marginTop: 3 }}>En yüksek: 21 gün</div>
          </div>
          <div style={{ display: 'flex', gap: 5, alignItems: 'flex-end' }}>
            {[28, 22, 32, 32, 30, 26, 20].map((h, i) => (
              <div key={i} style={{ width: 10, borderRadius: 3, background: i < 5 ? `linear-gradient(180deg,${GOLD2},${GOLD})` : 'rgba(255,255,255,0.12)', height: h, transition: 'height 0.3s' }} />
            ))}
          </div>
        </div>
        {/* Extra features */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 14 }}>
          {[
            { label: 'Kabe Yayını', icon: '📡', sub: 'Canlı', badge: true },
            { label: 'En Yakın Cami', icon: '🕌', sub: '580m' },
            { label: 'Dua Kitabı', icon: '📖', sub: '432 dua' },
          ].map((item, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '14px 10px', textAlign: 'center', cursor: 'pointer', position: 'relative' }}>
              {item.badge && <div style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: '50%', background: '#ff4444', animation: 'pulse 1.5s ease-in-out infinite' }} />}
              <div style={{ fontSize: 22, marginBottom: 6 }}>{item.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.8)' }}>{item.label}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{item.sub}</div>
            </div>
          ))}
        </div>
        <AdBanner type="inline" />
        {/* Prayer list */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px 10px', fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>BUGÜNÜN VAKİTLERİ</span>
            <span style={{ color: G.bright, fontSize: 12 }}>3/6 kılındı</span>
          </div>
          {prayers.map(p => (
            <div key={p.n} style={{ padding: '12px 18px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: p.next ? 'rgba(58,140,85,0.08)' : 'transparent' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: 9, background: p.done ? `${G.mid}33` : p.next ? 'rgba(58,140,85,0.1)' : 'rgba(255,255,255,0.04)', border: `1px solid ${p.done ? G.mid : p.next ? 'rgba(58,140,85,0.3)' : 'rgba(255,255,255,0.08)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {p.done && <svg width="12" height="10" viewBox="0 0 12 10"><path d="M1 5l4 4 6-8" stroke={G.bright} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  {p.next && <div style={{ width: 7, height: 7, borderRadius: '50%', background: GOLD, animation: 'pulse 1.5s ease-in-out infinite' }} />}
                </div>
                <span style={{ fontSize: 14, fontWeight: p.next ? 700 : 400, color: p.done ? 'rgba(255,255,255,0.35)' : p.next ? 'white' : 'rgba(255,255,255,0.6)' }}>{p.n}</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: p.next ? 700 : 400, color: p.done ? 'rgba(255,255,255,0.25)' : p.next ? GOLD : 'rgba(255,255,255,0.4)', fontVariantNumeric: 'tabular-nums' }}>{p.t}</span>
            </div>
          ))}
        </div>
      </div>
      <NavBar active="home" onNav={onNav} />
    </Phone>
  );
}
