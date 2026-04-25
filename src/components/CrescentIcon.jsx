export default function CrescentIcon({ size = 24, color = 'white', animated = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      style={animated ? { animation: 'crescent 3s ease-in-out infinite' } : {}}>
      <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" fill={color} opacity="0.9" />
      <circle cx="17" cy="5" r="1" fill={color} opacity="0.6" />
      <circle cx="20" cy="8" r="0.6" fill={color} opacity="0.4" />
    </svg>
  );
}
