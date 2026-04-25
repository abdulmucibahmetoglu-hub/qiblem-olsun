import { GOLD, G } from '../tokens';

const tabs = [
  {
    id: 'home', label: 'Ana Sayfa',
    icon: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 12L12 3l9 9" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 10v9a1 1 0 001 1h4v-4h4v4h4a1 1 0 001-1v-9" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  },
  {
    id: 'qibla', label: 'Kıble',
    icon: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="2" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke={c} strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="12" r="2" fill={c} /><path d="M12 6l-1 6h2l-1 6" stroke={c} strokeWidth="1.5" strokeLinecap="round" /></svg>,
  },
  {
    id: 'tasbeeh', label: 'Tesbih',
    icon: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="5" r="2.5" stroke={c} strokeWidth="2" /><path d="M12 7.5C12 7.5 8 9 6 12c-2 3-1 8 4 9s8-2 8-6c0-3-2-4-2-4" stroke={c} strokeWidth="2" strokeLinecap="round" /><circle cx="6.5" cy="16" r="1.5" stroke={c} strokeWidth="1.5" /><circle cx="17.5" cy="10" r="1.5" stroke={c} strokeWidth="1.5" /></svg>,
  },
  {
    id: 'tracker', label: 'Takip',
    icon: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="18" rx="3" stroke={c} strokeWidth="2" /><path d="M3 9h18" stroke={c} strokeWidth="2" /><path d="M8 2v4M16 2v4" stroke={c} strokeWidth="2" strokeLinecap="round" /><path d="M8 14l2 2 4-4" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  },
  {
    id: 'more', label: 'Daha',
    icon: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="1.5" fill={c} /><circle cx="12" cy="12" r="1.5" fill={c} /><circle cx="19" cy="12" r="1.5" fill={c} /></svg>,
  },
];

export default function NavBar({ active = 'home', onNav }) {
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(10,15,10,0.96)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.08)', padding: '10px 0 24px', display: 'flex', justifyContent: 'space-around', zIndex: 50 }}>
      {tabs.map(t => {
        const a = t.id === active;
        return (
          <div key={t.id} onClick={() => onNav && onNav(t.id)}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '0 10px', cursor: 'pointer', position: 'relative' }}>
            {a && <div style={{ position: 'absolute', top: -1, left: '50%', transform: 'translateX(-50%)', width: 28, height: 3, borderRadius: 99, background: `linear-gradient(90deg,${GOLD},${G.bright})` }} />}
            {t.icon(a ? GOLD : 'rgba(255,255,255,0.3)')}
            <span style={{ fontSize: 9.5, fontWeight: 600, color: a ? GOLD : 'rgba(255,255,255,0.3)' }}>{t.label}</span>
          </div>
        );
      })}
    </div>
  );
}
