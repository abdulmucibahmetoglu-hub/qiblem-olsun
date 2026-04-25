import { useState, useCallback } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import Particles from '../components/Particles';
import IslamicPattern from '../components/IslamicPattern';
import NavBar from '../components/NavBar';
import { GOLD } from '../tokens';

const dhikrList = [
  { ar: 'سُبْحَانَ اللهِ', tr: 'Sübhanallah', n: 33 },
  { ar: 'الْحَمْدُ لِلَّهِ', tr: 'Elhamdülillah', n: 33 },
  { ar: 'اللهُ أَكْبَرُ', tr: 'Allahu Ekber', n: 34 },
  { ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', tr: 'La ilahe illallah', n: 100 },
  { ar: 'أَسْتَغْفِرُ اللَّهَ', tr: 'Estağfirullah', n: 70 },
];

export default function TasbeehScreen({ onNav }) {
  const [count, setCount] = useState(0);
  const [ripples, setRipples] = useState([]);
  const [dhikrIdx, setDhikrIdx] = useState(0);
  const dhikr = dhikrList[dhikrIdx];

  const addRipple = useCallback(() => {
    const id = Date.now();
    setRipples(r => [...r, id]);
    setTimeout(() => setRipples(r => r.filter(x => x !== id)), 1000);
  }, []);

  const tap = () => {
    if (count < dhikr.n) { setCount(c => c + 1); addRipple(); }
  };

  const pct = count / dhikr.n;
  const r = 100;
  const circ = 2 * Math.PI * r;

  return (
    <Phone dark bg="#07080f">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0a0818 0%,#050610 100%)' }} />
      <IslamicPattern opacity={0.04} />
      <Particles count={18} color="rgba(144,96,212,0.4)" />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '60px 0 0' }}>
        <div style={{ padding: '16px 24px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ color: 'white', fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px' }}>Tesbih</div>
          <button onClick={() => setCount(0)} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '8px 14px', color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Sıfırla</button>
        </div>
        <div style={{ padding: '0 20px 0', overflowX: 'auto', display: 'flex', gap: 8, scrollbarWidth: 'none' }}>
          {dhikrList.map((d, i) => (
            <div key={i} onClick={() => { setDhikrIdx(i); setCount(0); }}
              style={{ flexShrink: 0, background: i === dhikrIdx ? 'rgba(144,96,212,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${i === dhikrIdx ? 'rgba(144,96,212,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 12, padding: '8px 14px', cursor: 'pointer', transition: 'all 0.2s' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: i === dhikrIdx ? '#b080f0' : 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' }}>{d.tr}</div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ fontSize: 32, color: 'white', fontWeight: 300, marginBottom: 6, letterSpacing: '2px', direction: 'rtl' }}>{dhikr.ar}</div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{dhikr.tr} — {dhikr.n}×</div>
          </div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', userSelect: 'none' }}>
            {ripples.map(id => (
              <div key={id} style={{ position: 'absolute', width: 240, height: 240, borderRadius: '50%', border: '2px solid rgba(144,96,212,0.5)', animation: 'rippleOut 1s ease-out forwards', pointerEvents: 'none' }} />
            ))}
            <svg width="240" height="240" viewBox="0 0 240 240" style={{ position: 'absolute' }}>
              <defs>
                <linearGradient id="tasGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#b080f0" /><stop offset="100%" stopColor="#7040d0" />
                </linearGradient>
              </defs>
              <circle cx="120" cy="120" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
              <circle cx="120" cy="120" r={r} fill="none" stroke="url(#tasGrad)" strokeWidth="8"
                strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)}
                transform="rotate(-90 120 120)" style={{ transition: 'stroke-dashoffset 0.3s ease' }} />
            </svg>
            <div onClick={tap} style={{ width: 200, height: 200, borderRadius: '50%', background: 'linear-gradient(135deg,#1a0f2e,#100a20)', border: '2px solid rgba(144,96,212,0.25)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 20px 60px rgba(80,30,140,0.4)', WebkitTapHighlightColor: 'transparent', position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: 72, fontWeight: 800, color: 'white', letterSpacing: '-3px', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{count}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>{dhikr.n - count} kaldı</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 24, alignItems: 'center' }}>
            {Array.from({ length: 10 }, (_, i) => {
              const filled = i < Math.floor((count / dhikr.n) * 10);
              return <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: filled ? '#9060d4' : 'rgba(255,255,255,0.1)', boxShadow: filled ? '0 0 8px rgba(144,96,212,0.6)' : 'none', transition: 'all 0.2s' }} />;
            })}
          </div>
          {count === dhikr.n && (
            <div style={{ marginTop: 16, background: 'rgba(144,96,212,0.15)', border: '1px solid rgba(144,96,212,0.3)', borderRadius: 14, padding: '10px 20px', textAlign: 'center', animation: 'fadeInUp 0.4s ease' }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>🎉</div>
              <div style={{ color: '#b080f0', fontSize: 14, fontWeight: 700 }}>Tamamlandı! Maşallah</div>
            </div>
          )}
        </div>
        <div style={{ padding: '0 20px 80px' }}>
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: '14px 20px', display: 'flex', gap: 20 }}>
            {[{ v: '1,248', l: 'Bugün' }, { v: '24,680', l: 'Bu Hafta' }, { v: '184,222', l: 'Toplam' }].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', flex: 1, borderRight: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#b080f0' }}>{s.v}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <NavBar active="tasbeeh" onNav={onNav} />
    </Phone>
  );
}
