export default function StatusBar({ light = false }) {
  const c = light ? 'rgba(255,255,255,0.95)' : '#111';
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100, padding: '15px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', pointerEvents: 'none' }}>
      <span style={{ color: c, fontSize: 15, fontWeight: 700, fontFamily: '-apple-system,system-ui' }}>9:41</span>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 126, height: 36, background: '#000', borderRadius: '0 0 22px 22px', zIndex: 2 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <svg width="17" height="12" viewBox="0 0 17 12">
          <rect x="0" y="5" width="3" height="7" rx="0.8" fill={light ? 'white' : '#111'} />
          <rect x="4.5" y="3" width="3" height="9" rx="0.8" fill={light ? 'white' : '#111'} />
          <rect x="9" y="1" width="3" height="11" rx="0.8" fill={light ? 'white' : '#111'} />
          <rect x="13.5" y="0" width="3" height="12" rx="0.8" fill={light ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)'} />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill={light ? 'white' : '#111'}>
          <path d="M8 2.8C10.3 2.8 12.4 3.7 13.9 5.2L15 4.1C13.2 2.3 10.7 1.2 8 1.2S2.8 2.3 1 4.1l1.1 1.1C3.6 3.7 5.7 2.8 8 2.8z" />
          <path d="M8 5.6c1.4 0 2.7.6 3.6 1.5l1.1-1.1C11.4 4.8 9.8 4 8 4S4.6 4.8 3.3 6l1.1 1.1C5.3 6.2 6.6 5.6 8 5.6z" />
          <circle cx="8" cy="10" r="1.6" />
        </svg>
        <svg width="26" height="13" viewBox="0 0 26 13">
          <rect x=".5" y=".5" width="22" height="12" rx="3.5" stroke={light ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.3)'} strokeWidth="1" fill="none" />
          <rect x="23.5" y="4" width="2" height="5" rx="1" fill={light ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)'} />
          <rect x="2" y="2.5" width="17" height="8" rx="2" fill={light ? 'rgba(255,255,255,0.9)' : '#111'} />
        </svg>
      </div>
    </div>
  );
}
