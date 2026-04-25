import { useState } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import Particles from '../components/Particles';
import IslamicPattern from '../components/IslamicPattern';
import KaabaAnimated from '../components/KaabaAnimated';
import AdBanner from '../components/AdBanner';
import { G } from '../tokens';

export default function LoginScreen({ onNav }) {
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const doLogin = () => { setLoading(true); setTimeout(() => { setLoading(false); onNav('home'); }, 1400); };

  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d2218 0%,#060e0c 100%)' }} />
      <IslamicPattern opacity={0.04} />
      <Particles count={14} color="rgba(212,168,67,0.3)" />
      <StatusBar light />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 32 }}>
        <div style={{ marginBottom: 20 }}><KaabaAnimated size={72} glow /></div>
        <div style={{ color: 'white', fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px' }}>Hoş Geldiniz</div>
        <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, marginTop: 4 }}>Hesabınıza giriş yapın</div>
      </div>
      <div style={{ position: 'absolute', top: 288, left: 0, right: 0, bottom: 0, background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(24px)', borderRadius: '32px 32px 0 0', border: '1px solid rgba(255,255,255,0.08)', padding: '28px 24px 32px', overflowY: 'auto' }}>
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.6px', marginBottom: 6 }}>E-POSTA</div>
          <div style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="2" /><path d="M2 8l10 6 10-6" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" /></svg>
            <input readOnly placeholder="ornek@email.com" style={{ background: 'transparent', border: 'none', outline: 'none', color: 'white', fontSize: 15, flex: 1, fontFamily: 'DM Sans' }} />
          </div>
        </div>
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.6px', marginBottom: 6 }}>ŞİFRE</div>
          <div style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="2" /><path d="M7 11V7a5 5 0 0110 0v4" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" /></svg>
            <input readOnly placeholder="••••••••" type={showPw ? 'text' : 'password'} style={{ background: 'transparent', border: 'none', outline: 'none', color: 'white', fontSize: 15, flex: 1, fontFamily: 'DM Sans' }} />
            <div onClick={() => setShowPw(s => !s)} style={{ cursor: 'pointer', opacity: 0.4 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="white" strokeWidth="2" /><circle cx="12" cy="12" r="3" stroke="white" strokeWidth="2" /></svg>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right', marginBottom: 24 }}>
          <span style={{ fontSize: 12, color: G.bright, fontWeight: 600, cursor: 'pointer' }}>Şifremi unuttum</span>
        </div>
        <button onClick={doLogin} style={{ width: '100%', padding: '17px', background: loading ? 'rgba(58,140,85,0.5)' : `linear-gradient(135deg,${G.mid},${G.bright})`, color: 'white', border: 'none', borderRadius: 18, fontSize: 15, fontWeight: 700, cursor: 'pointer', boxShadow: `0 12px 32px ${G.mid}55`, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.2s' }}>
          {loading
            ? <><div style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> Giriş yapılıyor…</>
            : 'Giriş Yap →'}
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>veya</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
        </div>
        {[
          { label: 'Google ile devam et', icon: <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66 2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg> },
          { label: 'Apple ile devam et', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" /></svg> },
        ].map((s, i) => (
          <button key={i} style={{ width: '100%', padding: '14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.8)', cursor: 'pointer', marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>{s.icon}{s.label}</button>
        ))}
        <div style={{ textAlign: 'center', marginTop: 8, fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
          Hesabınız yok mu? <span onClick={() => onNav('register')} style={{ color: G.bright, fontWeight: 700, cursor: 'pointer' }}>Kayıt olun</span>
        </div>
        <div style={{ marginTop: 16 }}><AdBanner type="inline" /></div>
      </div>
    </Phone>
  );
}
