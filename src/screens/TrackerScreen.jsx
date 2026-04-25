import { useState } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import Particles from '../components/Particles';
import NavBar from '../components/NavBar';
import AdBanner from '../components/AdBanner';
import { G, GOLD, GOLD2 } from '../tokens';

const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
const weekData = [[1,1,1,1,1,1],[1,1,1,1,1,0],[1,1,0,1,1,1],[1,1,1,1,1,1],[1,0,1,1,1,0],[1,1,1,0,1,1],[1,1,1,1,0,1]];
const todayPrayers = ['Sabah','Güneş','Öğle','İkindi','Akşam','Yatsı'];
const times = ['05:24','06:58','12:48','16:22','19:34','21:05'];
const badges = [
  {icon:'🌟',l:'İlk Hafta',e:true},{icon:'🔥',l:'14 Gün',e:true},{icon:'💎',l:'30 Gün',e:false},
  {icon:'🕌',l:'Cuma Serisi',e:true},{icon:'⭐',l:'Sabah Kararlılığı',e:false},{icon:'🏆',l:'Mükemmel Ay',e:false},
];

export default function TrackerScreen({ onNav }) {
  const [checked, setChecked] = useState([0, 1, 2]);
  const toggle = i => setChecked(c => c.includes(i) ? c.filter(x => x !== i) : [...c, i]);

  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d1a10 0%,#060c08 100%)' }} />
      <Particles count={12} color="rgba(212,168,67,0.25)" />
      <StatusBar light />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 180, background: 'linear-gradient(170deg,#3d1a00,#5c2800)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -20, right: -20, fontSize: 130, opacity: 0.06, animation: 'fireFlicker 1.5s ease-in-out infinite' }}>🔥</div>
        <div style={{ position: 'relative', zIndex: 1, padding: '68px 24px 0' }}>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10, letterSpacing: '1.2px', fontWeight: 700, marginBottom: 2 }}>NAMAZ SERİSİ</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ color: 'white', fontSize: 36, fontWeight: 800, letterSpacing: '-1px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ animation: 'fireFlicker 1.2s ease-in-out infinite', display: 'inline-block' }}>🔥</span>14 Gün
            </div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end' }}>
              {[20, 28, 32, 32, 30, 26, 18].map((h, i) => (
                <div key={i} style={{ width: 10, borderRadius: '3px 3px 0 0', height: h, background: i < 5 ? `linear-gradient(180deg,${GOLD2},${GOLD})` : 'rgba(255,255,255,0.15)', boxShadow: i < 5 ? `0 0 8px ${GOLD}55` : undefined }} />
              ))}
            </div>
          </div>
          <div style={{ color: GOLD, fontSize: 12, marginTop: 4 }}>En yüksek: 21 gün — devam et! 💪</div>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 170, left: 0, right: 0, bottom: 0, overflowY: 'auto', padding: '14px 20px 90px' }}>
        {/* Heatmap */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '16px 18px', marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.8px', marginBottom: 12 }}>BU HAFTA</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 6 }}>
            {days.map((d, di) => (
              <div key={d} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.3)', fontWeight: 600, marginBottom: 5 }}>{d}</div>
                {weekData[di].map((v, pi) => (
                  <div key={pi} style={{ width: '100%', aspectRatio: '1', borderRadius: 4, marginBottom: 3, background: v ? `linear-gradient(135deg,${G.mid},${G.bright})` : 'rgba(255,255,255,0.06)', boxShadow: v && di === 3 ? `0 2px 8px ${G.mid}66` : undefined, border: di === 3 && !v ? '1px solid rgba(255,255,255,0.1)' : 'none' }} />
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* Today checklist */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, overflow: 'hidden', marginBottom: 12 }}>
          <div style={{ padding: '14px 18px 10px', fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>BUGÜN</span>
            <span style={{ color: G.bright, fontSize: 13, fontWeight: 700 }}>{checked.length}/6</span>
          </div>
          {todayPrayers.map((p, i) => {
            const done = checked.includes(i);
            return (
              <div key={p} onClick={() => toggle(i)}
                style={{ padding: '12px 18px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', background: done ? 'rgba(58,140,85,0.08)' : 'transparent', transition: 'background 0.2s' }}>
                <div style={{ width: 28, height: 28, borderRadius: 9, background: done ? G.mid : 'rgba(255,255,255,0.05)', border: `2px solid ${done ? G.mid : 'rgba(255,255,255,0.12)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s', boxShadow: done ? `0 4px 12px ${G.mid}55` : undefined }}>
                  {done && <svg width="12" height="10" viewBox="0 0 12 10"><path d="M1 5l4 4 6-8" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: done ? 500 : 400, color: done ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.85)', textDecoration: done ? 'line-through' : 'none' }}>{p}</div>
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', fontVariantNumeric: 'tabular-nums' }}>{times[i]}</div>
              </div>
            );
          })}
        </div>
        <AdBanner type="inline" />
        {/* Badges */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '16px 18px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.8px', marginBottom: 14 }}>ROZETLER</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {badges.map((b, i) => (
              <div key={i} style={{ textAlign: 'center', background: b.e ? 'rgba(212,168,67,0.08)' : 'rgba(255,255,255,0.03)', border: `1px solid ${b.e ? 'rgba(212,168,67,0.25)' : 'rgba(255,255,255,0.06)'}`, borderRadius: 14, padding: '12px 8px' }}>
                <div style={{ fontSize: 28, marginBottom: 6, opacity: b.e ? 1 : 0.3, filter: b.e ? undefined : 'grayscale(1)' }}>{b.icon}</div>
                <div style={{ fontSize: 10, fontWeight: 600, color: b.e ? GOLD : 'rgba(255,255,255,0.2)', lineHeight: 1.3 }}>{b.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <NavBar active="tracker" onNav={onNav} />
    </Phone>
  );
}
