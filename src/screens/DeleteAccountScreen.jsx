import { useState } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import Particles from '../components/Particles';
import { G } from '../tokens';

export default function DeleteAccountScreen({ onNav }) {
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  if (step === 1) return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d2218 0%,#060c08 100%)' }} />
      <Particles count={20} color="rgba(212,168,67,0.4)" />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 32px', textAlign: 'center' }}>
        <div style={{ width: 88, height: 88, background: 'rgba(58,140,85,0.15)', border: `2px solid ${G.bright}`, borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, animation: 'pulseGlowGreen 2s ease-in-out infinite' }}>
          <svg width="44" height="38" viewBox="0 0 44 38"><path d="M4 20l14 14L40 4" stroke={G.bright} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div style={{ fontSize: 26, fontWeight: 800, color: 'white', marginBottom: 10 }}>Hesap Silindi</div>
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', lineHeight: 1.65, marginBottom: 32 }}>Hesabınız ve tüm verileriniz kalıcı olarak silindi. Sizi aramızda görmekten mutluluk duyduk.</div>
        <button onClick={() => onNav('onboarding')} style={{ padding: '15px 40px', background: `linear-gradient(135deg,${G.mid},${G.bright})`, color: 'white', border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Çıkışa Dön</button>
      </div>
    </Phone>
  );

  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#1a0808 0%,#0a0505 100%)' }} />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '60px 24px 40px' }}>
        <div style={{ marginBottom: 24 }}>
          <div onClick={() => onNav('settings')} style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 19l-7-7 7-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <div style={{ width: 88, height: 88, background: 'rgba(229,62,62,0.12)', border: '2px solid rgba(229,62,62,0.3)', borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" stroke="#ff6666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 11v6M14 11v6" stroke="#ff6666" strokeWidth="2" strokeLinecap="round" /></svg>
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: 'white', marginBottom: 12 }}>Hesabı Sil</div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, marginBottom: 20 }}>Bu işlem geri alınamaz. Tüm namaz geçmişiniz, tesbih sayımlarınız ve ayarlarınız kalıcı silinecektir.</div>
          <div style={{ background: 'rgba(229,62,62,0.08)', border: '1px solid rgba(229,62,62,0.2)', borderRadius: 16, padding: '14px 18px', width: '100%', textAlign: 'left', marginBottom: 24 }}>
            {['847 namaz kaydı silinecek', '14 günlük seri kaybedilecek', 'Tesbih istatistikleri silinecek', 'Hesap bilgileri kaldırılacak'].map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', fontSize: 13, color: 'rgba(255,255,255,0.55)', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ff6666', flexShrink: 0 }} />{t}
              </div>
            ))}
          </div>
          <div onClick={() => setConfirmed(v => !v)} style={{ display: 'flex', gap: 10, alignItems: 'center', cursor: 'pointer', marginBottom: 24, width: '100%' }}>
            <div style={{ width: 22, height: 22, borderRadius: 7, background: confirmed ? '#e53e3e' : 'rgba(255,255,255,0.08)', border: `2px solid ${confirmed ? '#e53e3e' : 'rgba(255,255,255,0.15)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s' }}>
              {confirmed && <svg width="12" height="10" viewBox="0 0 12 10"><path d="M1 5l4 4 6-8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </div>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Bu işlemin geri alınamayacağını anlıyorum</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button onClick={() => confirmed && setStep(1)} style={{ width: '100%', padding: '17px', background: confirmed ? '#e53e3e' : 'rgba(255,255,255,0.06)', color: confirmed ? 'white' : 'rgba(255,255,255,0.3)', border: `1px solid ${confirmed ? '#e53e3e' : 'rgba(255,255,255,0.1)'}`, borderRadius: 18, fontSize: 15, fontWeight: 700, cursor: confirmed ? 'pointer' : 'default', transition: 'all 0.2s' }}>Hesabı Kalıcı Olarak Sil</button>
          <button onClick={() => onNav('settings')} style={{ width: '100%', padding: '17px', background: 'transparent', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Vazgeç</button>
        </div>
      </div>
    </Phone>
  );
}
