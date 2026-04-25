import { useState, useMemo } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import NavBar from '../components/NavBar';
import { GOLD } from '../tokens';

export default function KaabeYayinScreen({ onNav }) {
  const [muted, setMuted] = useState(false);
  const stars = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    id: i,
    cx: Math.random() * 353,
    cy: Math.random() * 120,
    r: Math.random() * 1.5 + 0.3,
    opacity: 0.2 + Math.random() * 0.6,
  })), []);
  const tawafDots = useMemo(() => Array.from({ length: 60 }, (_, i) => {
    const a = i * (360 / 60) * Math.PI / 180;
    const R = 55 + Math.random() * 20;
    return { id: i, cx: 176 + R * Math.sin(a), cy: 148 - 4 + R * 0.3 * Math.cos(a), opacity: 0.15 + Math.random() * 0.3 };
  }), []);

  return (
    <Phone dark bg="#040608">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#050a10 0%,#020408 100%)' }} />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '60px 0 0' }}>
        <div style={{ padding: '16px 24px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11, letterSpacing: '0.8px', fontWeight: 600 }}>CANLI YAYIN</div>
            <div style={{ color: 'white', fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px' }}>Kabe Yayını</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,40,40,0.15)', border: '1px solid rgba(255,40,40,0.3)', borderRadius: 99, padding: '6px 12px' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ff4444', animation: 'pulse 1s ease-in-out infinite' }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#ff6666' }}>CANLI</span>
          </div>
        </div>
        {/* Video */}
        <div style={{ margin: '0 20px', borderRadius: 20, overflow: 'hidden', position: 'relative', aspectRatio: '16/9', background: '#010204', border: '1px solid rgba(255,255,255,0.08)' }}>
          <svg width="100%" height="100%" viewBox="0 0 353 198" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="kbSky" cx="50%" cy="30%" r="80%"><stop offset="0%" stopColor="#0a1428" /><stop offset="100%" stopColor="#020408" /></radialGradient>
              <radialGradient id="kbMoonGlow" cx="75%" cy="15%" r="25%"><stop offset="0%" stopColor="rgba(212,190,140,0.4)" /><stop offset="100%" stopColor="transparent" /></radialGradient>
            </defs>
            <rect width="353" height="198" fill="url(#kbSky)" />
            <rect width="353" height="198" fill="url(#kbMoonGlow)" />
            {stars.map(s => <circle key={s.id} cx={s.cx} cy={s.cy} r={s.r} fill="white" opacity={s.opacity} />)}
            <circle cx="270" cy="30" r="18" fill="#e8d8a8" opacity="0.9" />
            <circle cx="278" cy="26" r="15" fill="#0a1428" />
            <rect x="0" y="148" width="353" height="50" fill="#0d1020" />
            <ellipse cx="176" cy="148" rx="200" ry="20" fill="#080c18" />
            <rect x="136" y="92" width="80" height="60" fill="#080808" />
            <polygon points="120,92 176,68 232,92" fill="#101010" />
            <rect x="136" y="92" width="80" height="4" fill="#c8902e" />
            <rect x="154" y="112" width="36" height="40" fill="#040404" />
            {[80, 256].map(x => (
              <g key={x}>
                <rect x={x - 4} y="60" width="8" height="90" fill="#0c1020" rx="2" />
                <polygon points={`${x - 6},60 ${x},48 ${x + 6},60`} fill="#0c1020" />
                <circle cx={x} cy="46" r="4" fill="#c8902e" opacity="0.8" />
              </g>
            ))}
            {tawafDots.map(d => <circle key={d.id} cx={d.cx} cy={d.cy} r="1.2" fill="white" opacity={d.opacity} />)}
          </svg>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg,rgba(0,0,0,0.6) 0%,transparent 40%)' }}>
            <div style={{ position: 'absolute', bottom: 12, left: 12, right: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                  {[0, 1, 2].map(i => <div key={i} style={{ width: 3, borderRadius: 99, background: 'white', height: 6 + i * 4, animation: `waveBar ${0.6 + i * 0.2}s ${i * 0.15}s ease-in-out infinite` }} />)}
                </div>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>Mekke Ezanı</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div onClick={() => setMuted(m => !m)} style={{ width: 32, height: 32, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M11 5L6 9H2v6h4l5 4V5z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                    {muted && <><line x1="23" y1="9" x2="17" y2="15" stroke="white" strokeWidth="2" /><line x1="17" y1="9" x2="23" y2="15" stroke="white" strokeWidth="2" /></>}
                    {!muted && <path d="M19.07 4.93a10 10 0 010 14.14" stroke="white" strokeWidth="2" strokeLinecap="round" />}
                  </svg>
                </div>
                <div style={{ width: 32, height: 32, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M8 3H5a2 2 0 00-2 2v3M21 3h-3m3 0v3M3 21v-3m0 3h3M21 21v-3m0 3h-3" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Stats */}
        <div style={{ margin: '14px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[{ v: '24.8B', l: 'İzleyici', icon: '👁' }, { v: 'Mekke', l: 'Konum', icon: '📍' }, { v: '24/7', l: 'Yayın', icon: '📡' }].map((s, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: 18, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>{s.v}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{s.l}</div>
            </div>
          ))}
        </div>
        {/* Camera options */}
        <div style={{ padding: '14px 20px 0' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.8px', marginBottom: 10 }}>KAMERA SEÇENEKLERİ</div>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {['Genel Görünüm', 'Tavaf Alanı', 'Mescid-i Haram', 'Çatı Terası'].map((c, i) => (
              <div key={i} style={{ flexShrink: 0, background: i === 0 ? 'rgba(212,168,67,0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${i === 0 ? 'rgba(212,168,67,0.4)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 12, padding: '8px 14px', cursor: 'pointer' }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: i === 0 ? GOLD : 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' }}>{c}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Dua counter */}
        <div style={{ margin: '14px 20px 90px', background: 'rgba(212,168,67,0.08)', border: '1px solid rgba(212,168,67,0.2)', borderRadius: 18, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 24 }}>🤲</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>Canlı Dua Gönderin</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>12,448 kişi şu an dua ediyor</div>
          </div>
          <button style={{ background: GOLD, color: '#111', border: 'none', borderRadius: 12, padding: '8px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>Katıl</button>
        </div>
      </div>
      <NavBar active="more" onNav={onNav} />
    </Phone>
  );
}
