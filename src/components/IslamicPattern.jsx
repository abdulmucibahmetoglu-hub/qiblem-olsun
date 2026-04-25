export default function IslamicPattern({ opacity = 0.05 }) {
  return (
    <svg width="393" height="852" viewBox="0 0 393 852" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity }}>
      <defs>
        <pattern id="igp" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <polygon points="30,2 58,15 58,45 30,58 2,45 2,15" fill="none" stroke="white" strokeWidth="0.8" />
          <polygon points="30,12 50,22 50,42 30,52 10,42 10,22" fill="none" stroke="white" strokeWidth="0.5" />
          <line x1="30" y1="2" x2="30" y2="12" stroke="white" strokeWidth="0.4" />
          <line x1="58" y1="15" x2="50" y2="22" stroke="white" strokeWidth="0.4" />
          <line x1="58" y1="45" x2="50" y2="42" stroke="white" strokeWidth="0.4" />
          <line x1="30" y1="58" x2="30" y2="52" stroke="white" strokeWidth="0.4" />
          <line x1="2" y1="45" x2="10" y2="42" stroke="white" strokeWidth="0.4" />
          <line x1="2" y1="15" x2="10" y2="22" stroke="white" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="393" height="852" fill="url(#igp)" />
    </svg>
  );
}
