import { GOLD } from '../tokens';

export default function KaabaAnimated({ size = 64, glow = true }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, animation: 'float 5s ease-in-out infinite' }}>
      {glow && (
        <div style={{ position: 'absolute', inset: '-30%', borderRadius: '50%', background: 'radial-gradient(circle,rgba(212,168,67,0.35) 0%,transparent 70%)', animation: 'pulse 2.5s ease-in-out infinite' }} />
      )}
      <svg width={size} height={size} viewBox="0 0 52 52">
        <defs>
          <linearGradient id="kbWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1812" /><stop offset="100%" stopColor="#120d07" />
          </linearGradient>
          <linearGradient id="kbRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2018" /><stop offset="100%" stopColor="#1a1410" />
          </linearGradient>
          <linearGradient id="kbGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c8902e" /><stop offset="50%" stopColor="#f0d060" /><stop offset="100%" stopColor="#c8902e" />
          </linearGradient>
          <filter id="kbGlow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <ellipse cx="26" cy="50" rx="14" ry="2.5" fill="rgba(0,0,0,0.4)" />
        <rect x="9" y="20" width="34" height="27" rx="1.5" fill="url(#kbWall)" />
        <polygon points="7,20 26,9 45,20" fill="url(#kbRoof)" />
        <rect x="31" y="20" width="12" height="27" fill="rgba(0,0,0,0.22)" />
        <rect x="9" y="20" width="34" height="2.5" fill="url(#kbGold)" filter="url(#kbGlow)" />
        <rect x="9" y="24" width="34" height="1" fill="rgba(212,168,67,0.4)" />
        <rect x="18" y="31" width="16" height="16" rx="1.5" fill="rgba(0,0,0,0.55)" />
        <rect x="18" y="31" width="16" height="1.8" rx="1" fill="url(#kbGold)" opacity="0.8" filter="url(#kbGlow)" />
        <circle cx="26" cy="38" r="1.2" fill={GOLD} opacity="0.6" />
      </svg>
    </div>
  );
}
