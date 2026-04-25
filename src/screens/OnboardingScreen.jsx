import { useState } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import Particles from '../components/Particles';
import KaabaAnimated from '../components/KaabaAnimated';
import IslamicPattern from '../components/IslamicPattern';
import CrescentIcon from '../components/CrescentIcon';
import { G, GOLD } from '../tokens';

function Slide0() {
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 200, height: 200 }}>
      <Particles count={24} color="rgba(212,168,67,0.5)" />
      <div style={{ width: 140, height: 140, borderRadius: '50%', background: 'rgba(58,140,85,0.12)', border: '1px solid rgba(58,140,85,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulseGlowGreen 3s ease-in-out infinite' }}>
        <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'rgba(58,140,85,0.18)', border: '1px solid rgba(58,140,85,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <KaabaAnimated size={64} glow />
        </div>
      </div>
    </div>
  );
}

function Slide1() {
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 200, height: 200 }}>
      <Particles count={20} color="rgba(100,160,220,0.5)" />
      <div style={{ position: 'relative', animation: 'float 4s ease-in-out infinite' }}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="clockGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e3d50" /><stop offset="100%" stopColor="#0d1e28" />
            </linearGradient>
            <filter id="cglow">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <circle cx="60" cy="60" r="56" fill="url(#clockGrad)" stroke="rgba(74,144,212,0.3)" strokeWidth="1.5" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = i * 30 * Math.PI / 180;
            return <line key={i} x1={60 + 44 * Math.sin(a)} y1={60 - 44 * Math.cos(a)} x2={60 + 50 * Math.sin(a)} y2={60 - 50 * Math.cos(a)} stroke={i % 3 === 0 ? 'rgba(74,144,212,0.8)' : 'rgba(255,255,255,0.2)'} strokeWidth={i % 3 === 0 ? 2 : 1} />;
          })}
          <line x1="60" y1="60" x2="60" y2="30" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" filter="url(#cglow)" />
          <line x1="60" y1="60" x2="82" y2="52" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <circle cx="60" cy="60" r="5" fill={GOLD} filter="url(#cglow)" />
          <circle cx="60" cy="60" r="2.5" fill="#0d1e28" />
        </svg>
      </div>
      <div style={{ position: 'absolute', bottom: 10, right: 10 }}>
        <CrescentIcon size={28} color="rgba(212,168,67,0.8)" animated />
      </div>
    </div>
  );
}

function Slide2() {
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 200, height: 200 }}>
      <Particles count={20} color="rgba(160,100,220,0.5)" />
      <div style={{ animation: 'float 5s ease-in-out infinite' }}>
        <svg width="110" height="110" viewBox="0 0 110 110">
          <defs>
            <linearGradient id="trkGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3d1a6e" /><stop offset="100%" stopColor="#1e0a38" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="94" height="94" rx="24" fill="url(#trkGrad)" stroke="rgba(144,96,212,0.3)" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4, 5, 6].map(i => (
            <rect key={i} x={18 + i * 13} y="35" width="9" height={20 + Math.sin(i * 1.2) * 15} rx="3" fill={i < 5 ? GOLD : 'rgba(255,255,255,0.15)'} />
          ))}
          <text x="55" y="90" textAnchor="middle" fontSize="13" fill="white" fontWeight="800" fontFamily="DM Sans">🔥 14 Gün</text>
        </svg>
      </div>
    </div>
  );
}

const slides = [
  { bg: 'linear-gradient(165deg,#0d2e1a 0%,#07180e 60%,#040f08 100%)', accentColor: G.bright, IlluEl: Slide0, title: 'Kıbleyi Anında Bul', sub: 'Artırılmış Realite ile Kâbe\'nin tam yönünü saniyeler içinde keşfet. GPS + pusula ile %99.9 hassasiyet.', tag: 'YENİ ÖZELLİK' },
  { bg: 'linear-gradient(165deg,#0e1e30 0%,#07121e 60%,#040a14 100%)', accentColor: '#4a90d4', IlluEl: Slide1, title: '5 Vakit, Hiç Kaçırma', sub: 'Konumuna göre otomatik hesaplanan vakitler. Ezan sesleri, titreşim, sessiz mod desteğiyle.', tag: 'AKILLI BİLDİRİM' },
  { bg: 'linear-gradient(165deg,#200a38 0%,#13061f 60%,#0a0412 100%)', accentColor: '#9060d4', IlluEl: Slide2, title: 'Namaz Serini Kır', sub: 'Günlük takip, haftalık ısı haritası, rozetler ve istatistiklerle namaz alışkanlığı kazan.', tag: 'MOTİVASYON SİSTEMİ' },
];

export default function OnboardingScreen({ onDone }) {
  const [step, setStep] = useState(0);
  const s = slides[step];
  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: s.bg, transition: 'background 0.5s' }} />
      <IslamicPattern opacity={0.04} />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 0 48px' }}>
        {step < 2 && (
          <div onClick={() => onDone && onDone()} style={{ position: 'absolute', top: 52, right: 24, color: 'rgba(255,255,255,0.35)', fontSize: 13, fontWeight: 600, cursor: 'pointer', padding: '6px 12px' }}>Atla</div>
        )}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <s.IlluEl />
        </div>
        <div style={{ width: '100%', padding: '0 28px' }}>
          <div style={{ display: 'inline-block', background: `${s.accentColor}22`, border: `1px solid ${s.accentColor}44`, borderRadius: 99, padding: '4px 12px', marginBottom: 14 }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: s.accentColor, letterSpacing: '1.5px' }}>{s.tag}</span>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 800, color: 'white', lineHeight: 1.05, letterSpacing: '-1px', marginBottom: 12 }}>{s.title}</h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginBottom: 32 }}>{s.sub}</p>
          <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
            {[0, 1, 2].map(i => (
              <div key={i} onClick={() => setStep(i)} style={{ width: i === step ? 28 : 8, height: 8, borderRadius: 99, background: i === step ? GOLD : 'rgba(255,255,255,0.2)', transition: 'all 0.35s', cursor: 'pointer' }} />
            ))}
          </div>
          <button onClick={() => step < 2 ? setStep(s => s + 1) : onDone && onDone()}
            style={{ width: '100%', padding: '18px', background: `linear-gradient(135deg,${G.mid},${G.bright})`, color: 'white', border: 'none', borderRadius: 20, fontSize: 16, fontWeight: 700, cursor: 'pointer', boxShadow: `0 12px 32px ${G.mid}66`, letterSpacing: '-0.3px' }}>
            {step < 2 ? 'İleri →' : 'Başlayalım 🕋'}
          </button>
        </div>
      </div>
    </Phone>
  );
}
