import { useState } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import IslamicPattern from '../components/IslamicPattern';
import { G, GOLD } from '../tokens';

const sounds = [
  { id: 1, name: 'Mekke Ezanı', sub: 'Mescid-i Haram' },
  { id: 2, name: 'Medine Ezanı', sub: 'Mescid-i Nebevi' },
  { id: 3, name: 'Diyanet Ezanı', sub: 'Türkiye Diyanet' },
  { id: 4, name: 'Mısır Ezanı', sub: 'Kahire' },
  { id: 5, name: 'Müşari Raşid', sub: 'El-Afasi' },
  { id: 6, name: 'Osmanlı Ezanı', sub: 'Geleneksel makam' },
  { id: 7, name: 'Sabah Ezanı', sub: 'Sabah için özel' },
  { id: 8, name: 'Hafız Metin', sub: 'Hafız Metin Demirtaş' },
];

export default function EzanScreen({ onBack }) {
  const [selected, setSelected] = useState(1);
  const [playing, setPlaying] = useState(null);
  const [vol, setVol] = useState(75);

  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d2218 0%,#060c08 100%)' }} />
      <IslamicPattern opacity={0.03} />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '60px 0 40px' }}>
        <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div onClick={onBack} style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 19l-7-7 7-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div style={{ color: 'white', fontSize: 20, fontWeight: 800, letterSpacing: '-0.4px' }}>Ezan Sesi</div>
        </div>
        {/* Volume */}
        <div style={{ margin: '0 20px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.8)' }}>Ses Düzeyi</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: GOLD }}>{vol}%</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M11 5L6 9H2v6h4l5 4V5z" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinejoin="round" /></svg>
            <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 99, position: 'relative', cursor: 'pointer' }}
              onClick={e => {
                const rect = e.currentTarget.getBoundingClientRect();
                setVol(Math.round(((e.clientX - rect.left) / rect.width) * 100));
              }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${vol}%`, background: `linear-gradient(90deg,${G.mid},${GOLD})`, borderRadius: 99 }} />
              <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: `${vol}%`, marginLeft: -10, width: 20, height: 20, background: 'white', borderRadius: 99, boxShadow: '0 2px 8px rgba(0,0,0,0.4)', border: `2px solid ${GOLD}` }} />
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M11 5L6 9H2v6h4l5 4V5z" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinejoin="round" /><path d="M15.54 8.46a5 5 0 010 7.07" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round" /></svg>
          </div>
          <div style={{ display: 'flex', gap: 3, alignItems: 'center', justifyContent: 'center', marginTop: 16, height: 24 }}>
            {Array.from({ length: 24 }, (_, i) => (
              <div key={i} style={{ width: 4, borderRadius: 2, background: `linear-gradient(180deg,${GOLD},${G.mid})`, height: 4 + Math.sin(i * 0.8) * 10 + Math.abs(Math.sin(i * 1.3)) * 8, opacity: 0.5 + Math.random() * 0.5 }} />
            ))}
          </div>
        </div>
        {/* Sound list */}
        <div style={{ padding: '0 20px' }}>
          {sounds.map(s => (
            <div key={s.id} onClick={() => setSelected(s.id)}
              style={{ background: selected === s.id ? 'rgba(212,168,67,0.1)' : 'rgba(255,255,255,0.03)', border: `1px solid ${selected === s.id ? 'rgba(212,168,67,0.3)' : 'rgba(255,255,255,0.06)'}`, borderRadius: 16, padding: '14px 16px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', transition: 'all 0.2s' }}>
              <div onClick={e => { e.stopPropagation(); setPlaying(playing === s.id ? null : s.id); }}
                style={{ width: 40, height: 40, background: playing === s.id ? G.mid : selected === s.id ? 'rgba(212,168,67,0.15)' : 'rgba(255,255,255,0.07)', borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s', boxShadow: playing === s.id ? `0 4px 12px ${G.mid}66` : undefined }}>
                {playing === s.id
                  ? <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>{[0, 1, 2].map(j => <div key={j} style={{ width: 3, height: 8, background: 'white', borderRadius: 2, animation: `waveBar ${0.5 + j * 0.15}s ${j * 0.1}s ease-in-out infinite` }} />)}</div>
                  : <svg width="12" height="14" viewBox="0 0 12 14"><path d="M1 1l10 6-10 6V1z" fill={selected === s.id ? GOLD : 'rgba(255,255,255,0.4)'} /></svg>
                }
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: selected === s.id ? 700 : 500, color: selected === s.id ? 'white' : 'rgba(255,255,255,0.7)' }}>{s.name}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{s.sub}</div>
              </div>
              {selected === s.id && (
                <div style={{ width: 24, height: 24, background: GOLD, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 12px ${GOLD}55` }}>
                  <svg width="11" height="9" viewBox="0 0 12 10"><path d="M1 5l4 4 6-8" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Phone>
  );
}
