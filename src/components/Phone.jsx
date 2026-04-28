import { Capacitor } from '@capacitor/core';

const isNative = Capacitor.isNativePlatform();

export default function Phone({ children, dark = false, bg = '#0a0f0a' }) {
  if (isNative) {
    return (
      <div style={{ width: '100vw', height: '100vh', position: 'relative', background: dark ? bg : '#f5f4f1', overflow: 'hidden' }}>
        {children}
      </div>
    );
  }
  return (
    <div style={{
      width: 393, height: 852, borderRadius: 56, overflow: 'hidden',
      position: 'relative', background: dark ? bg : '#f5f4f1', flexShrink: 0,
      boxShadow: '0 70px 140px rgba(0,0,0,0.7),0 0 0 1.5px rgba(255,255,255,0.08),0 0 0 4px rgba(255,255,255,0.04)',
    }}>
      {children}
      <div style={{ position: 'absolute', bottom: 9, left: '50%', transform: 'translateX(-50%)', width: 136, height: 5, borderRadius: 99, background: 'rgba(180,180,180,0.25)', zIndex: 999 }} />
    </div>
  );
}
