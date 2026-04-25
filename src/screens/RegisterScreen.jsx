import { useState } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import IslamicPattern from '../components/IslamicPattern';
import Particles from '../components/Particles';
import { G, GOLD } from '../tokens';

function InputRow({ label, ph, type = 'text', icon }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.6px', marginBottom: 6 }}>{label}</div>
      <div style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        {icon}
        <input readOnly placeholder={ph} type={type} style={{ background: 'transparent', border: 'none', outline: 'none', color: 'white', fontSize: 15, flex: 1, fontFamily: 'DM Sans' }} />
      </div>
    </div>
  );
}

export default function RegisterScreen({ onNav }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const doRegister = () => { setDone(true); setTimeout(() => onNav('home'), 1800); };

  if (done) return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d2218 0%,#060e0c 100%)' }} />
      <Particles count={30} color="rgba(212,168,67,0.5)" />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 32px', textAlign: 'center' }}>
        <div style={{ width: 96, height: 96, background: `linear-gradient(135deg,${G.mid},${G.bright})`, borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, boxShadow: `0 20px 60px ${G.mid}66`, animation: 'pulseGlowGreen 2s ease-in-out infinite' }}>
          <svg width="48" height="42" viewBox="0 0 48 42"><path d="M4 22l16 16L44 4" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, color: 'white', letterSpacing: '-0.5px', marginBottom: 10 }}>Hoş Geldiniz! 🎉</div>
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>Hesabınız oluşturuldu. Şimdi kıbleyi bulmaya hazırsınız.</div>
      </div>
    </Phone>
  );

  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d2218 0%,#060e0c 100%)' }} />
      <IslamicPattern opacity={0.03} />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '60px 0 40px' }}>
        <div style={{ padding: '16px 24px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div onClick={() => step > 0 ? setStep(s => s - 1) : onNav('login')} style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 19l-7-7 7-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div>
            <div style={{ color: 'white', fontSize: 20, fontWeight: 800, letterSpacing: '-0.4px' }}>Hesap Oluştur</div>
            <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, marginTop: 2 }}>Adım {step + 1}/2</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
            {[0, 1].map(i => <div key={i} style={{ width: i === step ? 20 : 8, height: 8, borderRadius: 99, background: i <= step ? GOLD : 'rgba(255,255,255,0.15)', transition: 'all 0.3s' }} />)}
          </div>
        </div>
        <div style={{ padding: '0 24px' }}>
          {step === 0 ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <InputRow label="AD" ph="Adınız" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="rgba(255,255,255,0.4)" strokeWidth="2" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" /></svg>} />
                <InputRow label="SOYAD" ph="Soyadınız" />
              </div>
              <InputRow label="E-POSTA" ph="ornek@email.com" type="email" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="2" /><path d="M2 8l10 6 10-6" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" /></svg>} />
              <InputRow label="TELEFON (opsiyonel)" ph="+90 555 000 0000" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="5" y="2" width="14" height="20" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="2" /><circle cx="12" cy="17" r="1" fill="rgba(255,255,255,0.4)" /></svg>} />
              <button onClick={() => setStep(1)} style={{ width: '100%', padding: '17px', background: `linear-gradient(135deg,${G.mid},${G.bright})`, color: 'white', border: 'none', borderRadius: 18, fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 8, boxShadow: `0 12px 32px ${G.mid}55` }}>İleri →</button>
            </>
          ) : (
            <>
              <InputRow label="ŞİFRE" ph="En az 8 karakter" type="password" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="2" /><path d="M7 11V7a5 5 0 0110 0v4" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" /></svg>} />
              <InputRow label="ŞİFRE TEKRAR" ph="Tekrar girin" type="password" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="2" /><path d="M7 11V7a5 5 0 0110 0v4" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" /></svg>} />
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginBottom: 6 }}>Şifre gücü</div>
                <div style={{ display: 'flex', gap: 4 }}>
                  {[0, 1, 2, 3].map(i => <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i < 3 ? G.bright : 'rgba(255,255,255,0.1)' }} />)}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 20 }}>
                <div style={{ width: 22, height: 22, borderRadius: 7, background: G.mid, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1, boxShadow: `0 4px 12px ${G.mid}55` }}>
                  <svg width="12" height="10" viewBox="0 0 12 10"><path d="M1 5l4 4 6-8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>
                  <span style={{ color: G.bright, fontWeight: 600 }}>Kullanım Şartları</span> ve <span style={{ color: G.bright, fontWeight: 600 }}>Gizlilik Politikası</span>'nı kabul ediyorum
                </span>
              </div>
              <button onClick={doRegister} style={{ width: '100%', padding: '17px', background: `linear-gradient(135deg,${G.mid},${G.bright})`, color: 'white', border: 'none', borderRadius: 18, fontSize: 15, fontWeight: 700, cursor: 'pointer', boxShadow: `0 12px 32px ${G.mid}55` }}>Hesabı Oluştur 🎉</button>
            </>
          )}
          <div style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
            Zaten hesabınız var mı? <span onClick={() => onNav('login')} style={{ color: G.bright, fontWeight: 700, cursor: 'pointer' }}>Giriş yapın</span>
          </div>
        </div>
      </div>
    </Phone>
  );
}
