import { useState, useEffect } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import Particles from '../components/Particles';
import IslamicPattern from '../components/IslamicPattern';
import NavBar from '../components/NavBar';
import CompassRose from '../components/CompassRose';
import AdBanner from '../components/AdBanner';
import { G, GOLD } from '../tokens';

export default function QiblaScreen({ onNav }) {
  const [degrees, setDegrees] = useState(149);
  useEffect(() => {
    const t = setInterval(() => setDegrees(d => d + (Math.random() - .5) * 0.5), 500);
    return () => clearInterval(t);
  }, []);
  return (
    <Phone dark bg="#06100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#08180e 0%,#040e08 100%)' }} />
      <IslamicPattern opacity={0.04} />
      <Particles count={22} color="rgba(212,168,67,0.4)" />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '60px 0 0' }}>
        <div style={{ padding: '16px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11, letterSpacing: '0.8px', fontWeight: 600, marginBottom: 2 }}>KIBLE YÖN BELİRLEYİCİ</div>
            <div style={{ color: 'white', fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px' }}>Kıble Pusulası</div>
          </div>
          <div style={{ background: 'rgba(58,140,85,0.15)', border: '1px solid rgba(58,140,85,0.3)', borderRadius: 12, padding: '6px 12px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: G.bright }}>GPS Aktif</div>
            <div style={{ display: 'flex', gap: 3, marginTop: 2, alignItems: 'center' }}>
              {[0, 1, 2].map(i => <div key={i} style={{ width: 4, height: 8 + i * 4, borderRadius: 2, background: G.bright }} />)}
            </div>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle,rgba(58,140,85,0.08) 0%,transparent 70%)', animation: 'pulseGlowGreen 3s ease-in-out infinite' }} />
            <CompassRose angle={degrees} />
          </div>
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <div style={{ fontSize: 42, fontWeight: 800, color: GOLD, letterSpacing: '-2px', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>{Math.round(degrees)}°</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>Kâbe yönü — GD</div>
          </div>
        </div>
        <div style={{ padding: '0 20px 90px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '16px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 0 }}>
            {[{ v: '41.0°N', l: 'Enlem' }, { v: '28.9°E', l: 'Boylam' }, { v: '7,834 km', l: 'Uzaklık' }].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>{s.v}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 12, marginTop: 12 }}><AdBanner type="inline" /></div>
          <button style={{ width: '100%', padding: '17px', background: `linear-gradient(135deg,${G.mid},${G.bright})`, color: 'white', border: 'none', borderRadius: 18, fontSize: 15, fontWeight: 700, cursor: 'pointer', boxShadow: `0 12px 32px ${G.mid}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="14" rx="3" stroke="white" strokeWidth="2" /><path d="M16 7V5a4 4 0 00-8 0v2" stroke="white" strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="14" r="2" fill="white" /></svg>
            AR Modu ile Kıble Bul
          </button>
        </div>
      </div>
      <NavBar active="qibla" onNav={onNav} />
    </Phone>
  );
}
