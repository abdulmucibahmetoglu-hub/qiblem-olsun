import { GOLD } from '../tokens';

const marks = Array.from({ length: 72 }, (_, i) => i * 5);
const cardinals = [{ a: 0, l: 'K' }, { a: 90, l: 'D' }, { a: 180, l: 'G' }, { a: 270, l: 'B' }];

export default function CompassRose({ angle = 149 }) {
  return (
    <svg width="300" height="300" viewBox="0 0 300 300">
      <defs>
        <radialGradient id="compassBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1a2820" /><stop offset="100%" stopColor="#0d1610" />
        </radialGradient>
        <radialGradient id="compassGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(212,168,67,0.2)" /><stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <linearGradient id="needleN" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0c060" /><stop offset="100%" stopColor="#d4a843" />
        </linearGradient>
        <linearGradient id="needleS" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3a3a" /><stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
        <filter id="needleGlow">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="150" cy="150" r="145" fill="none" stroke="rgba(212,168,67,0.15)" strokeWidth="1" />
      <circle cx="150" cy="150" r="138" fill="url(#compassBg)" />
      <circle cx="150" cy="150" r="138" fill="none" stroke="rgba(212,168,67,0.25)" strokeWidth="1.5" />
      <circle cx="150" cy="150" r="125" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <circle cx="150" cy="150" r="138" fill="url(#compassGlow)" />
      {marks.map(deg => {
        const rad = deg * Math.PI / 180;
        const isMajor = deg % 45 === 0;
        const isMed = deg % 15 === 0;
        const r1 = isMajor ? 108 : isMed ? 112 : 116;
        return (
          <line key={deg}
            x1={150 + r1 * Math.sin(rad)} y1={150 - r1 * Math.cos(rad)}
            x2={150 + 123 * Math.sin(rad)} y2={150 - 123 * Math.cos(rad)}
            stroke={isMajor ? 'rgba(212,168,67,0.8)' : isMed ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.12)'}
            strokeWidth={isMajor ? 1.5 : isMed ? 1 : 0.6} />
        );
      })}
      {cardinals.map(({ a, l }) => {
        const rad = a * Math.PI / 180;
        return (
          <text key={l} x={150 + 96 * Math.sin(rad)} y={150 - 96 * Math.cos(rad) + 5}
            textAnchor="middle" fill={a === 0 ? 'rgba(212,168,67,0.9)' : 'rgba(255,255,255,0.5)'}
            fontSize={a === 0 ? 16 : 13} fontWeight="700" fontFamily="DM Sans">{l}</text>
        );
      })}
      <g style={{ transformOrigin: '150px 150px', animation: 'spinSlow 40s linear infinite', opacity: 0.15 }}>
        {Array.from({ length: 8 }, (_, i) => {
          const a = i * 45 * Math.PI / 180;
          return <line key={i} x1={150 + 60 * Math.sin(a)} y1={150 - 60 * Math.cos(a)} x2={150 + 80 * Math.sin(a + Math.PI / 8)} y2={150 - 80 * Math.cos(a + Math.PI / 8)} stroke={GOLD} strokeWidth="0.8" />;
        })}
      </g>
      <circle cx="150" cy="150" r="70" fill="rgba(0,0,0,0.5)" />
      <circle cx="150" cy="150" r="70" fill="none" stroke="rgba(212,168,67,0.2)" strokeWidth="1" />
      <g style={{ transformOrigin: '150px 150px', animation: 'needleWobble 4s ease-in-out infinite' }} filter="url(#needleGlow)">
        <polygon points="150,70 144,150 156,150" fill="url(#needleN)" opacity="0.95" />
        <polygon points="150,230 144,150 156,150" fill="url(#needleS)" opacity="0.8" />
        <circle cx="150" cy="150" r="8" fill={GOLD} opacity="0.9" />
        <circle cx="150" cy="150" r="5" fill="#0d1610" />
        <circle cx="150" cy="150" r="2.5" fill={GOLD} />
      </g>
      <g transform={`rotate(${angle}, 150, 150)`}>
        <circle cx="150" cy="88" r="12" fill="rgba(212,168,67,0.2)" stroke={GOLD} strokeWidth="1.5" />
        <text x="150" y="93" textAnchor="middle" fontSize="11" fill={GOLD} fontWeight="700">🕋</text>
      </g>
      <circle cx="150" cy="150" r="30" fill="none" stroke="rgba(212,168,67,0.4)" strokeWidth="1" style={{ animation: 'rippleOut 2.5s ease-out infinite' }} />
      <circle cx="150" cy="150" r="30" fill="none" stroke="rgba(212,168,67,0.2)" strokeWidth="1" style={{ animation: 'rippleOut 2.5s 1.2s ease-out infinite' }} />
    </svg>
  );
}
