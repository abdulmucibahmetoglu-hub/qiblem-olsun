import { useState } from 'react';
import Phone from '../components/Phone';
import StatusBar from '../components/StatusBar';
import { G, GOLD } from '../tokens';

function Toggle({ on, toggle }) {
  return (
    <div onClick={toggle} style={{ width: 48, height: 28, background: on ? G.mid : 'rgba(255,255,255,0.1)', borderRadius: 99, padding: 3, display: 'flex', alignItems: 'center', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0 }}>
      <div style={{ width: 22, height: 22, background: 'white', borderRadius: 99, transform: on ? 'translateX(20px)' : 'translateX(0)', transition: 'transform 0.2s', boxShadow: '0 1px 6px rgba(0,0,0,0.3)' }} />
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.8px', marginBottom: 10, padding: '0 4px' }}>{title}</div>
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

function Row({ icon, label, sub, right, border = true }) {
  return (
    <div style={{ padding: '14px 18px', borderTop: border ? '1px solid rgba(255,255,255,0.05)' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ fontSize: 18, width: 24, textAlign: 'center', flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

export default function SettingsScreen({ onNav }) {
  const [notifEzan, setNotifEzan] = useState(true);
  const [notifVakit, setNotifVakit] = useState(true);
  const [notifStreak, setNotifStreak] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [lang, setLang] = useState('tr');
  const [calcMethod, setCalcMethod] = useState('diyanet');

  return (
    <Phone dark bg="#07100a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg,#0d2218 0%,#060c08 100%)' }} />
      <StatusBar light />
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '60px 20px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, marginTop: 16 }}>
          <div onClick={() => onNav('profile')} style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 19l-7-7 7-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div style={{ color: 'white', fontSize: 20, fontWeight: 800, letterSpacing: '-0.4px' }}>Ayarlar</div>
        </div>
        <div style={{ background: `linear-gradient(135deg,#2a1a00,${GOLD}18)`, border: `1px solid ${GOLD}33`, borderRadius: 20, padding: '16px 18px', marginBottom: 20, display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ fontSize: 28 }}>✨</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: GOLD }}>Premium'a Geç</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Reklamsız, tüm özellikler, öncelikli destek</div>
          </div>
          <button style={{ background: GOLD, color: '#111', border: 'none', borderRadius: 12, padding: '9px 14px', fontSize: 12, fontWeight: 800, cursor: 'pointer', flexShrink: 0 }}>₺49/ay</button>
        </div>
        <Section title="BİLDİRİMLER">
          <Row border={false} icon="🔔" label="Ezan Bildirimi" sub="Her vakitte bildirim al" right={<Toggle on={notifEzan} toggle={() => setNotifEzan(v => !v)} />} />
          <Row icon="⏰" label="Vakit Öncesi Hatırlatma" sub="10 dakika önceden uyar" right={<Toggle on={notifVakit} toggle={() => setNotifVakit(v => !v)} />} />
          <Row icon="🔥" label="Seri Hatırlatıcısı" sub="Gün sonu uyarı" right={<Toggle on={notifStreak} toggle={() => setNotifStreak(v => !v)} />} />
        </Section>
        <Section title="GÖRÜNÜM">
          <Row border={false} icon="🌙" label="Koyu Mod" right={<Toggle on={darkMode} toggle={() => setDarkMode(v => !v)} />} />
          <Row icon="🌍" label="Dil" sub="Türkçe" right={
            <div style={{ display: 'flex', gap: 6 }}>
              {['tr', 'en', 'ar'].map(l => (
                <div key={l} onClick={() => setLang(l)} style={{ background: lang === l ? G.mid : 'rgba(255,255,255,0.08)', border: `1px solid ${lang === l ? G.mid : 'rgba(255,255,255,0.1)'}`, borderRadius: 8, padding: '4px 10px', cursor: 'pointer', fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.7)', transition: 'all 0.15s' }}>{l.toUpperCase()}</div>
              ))}
            </div>
          } />
        </Section>
        <Section title="NAMAZ AYARLARI">
          <Row border={false} icon="🧮" label="Hesaplama Metodu" sub={calcMethod === 'diyanet' ? 'Diyanet İşleri' : 'Müslim World League'} right={
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {['diyanet', 'mwl'].map(m => (
                <div key={m} onClick={() => setCalcMethod(m)} style={{ display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                  <div style={{ width: 14, height: 14, borderRadius: '50%', border: `2px solid ${calcMethod === m ? G.bright : 'rgba(255,255,255,0.2)'}`, background: calcMethod === m ? G.bright : 'transparent', flexShrink: 0 }} />
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{m === 'diyanet' ? 'Diyanet' : 'MWL'}</span>
                </div>
              ))}
            </div>
          } />
          <Row icon="🎵" label="Ezan Sesi" sub="Mekke Ezanı" right={<div onClick={() => onNav('ezan')} style={{ fontSize: 11, color: G.bright, fontWeight: 600, cursor: 'pointer' }}>Değiştir →</div>} />
          <Row icon="📍" label="Konum" sub="İstanbul, Türkiye" right={<div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>Otomatik</div>} />
        </Section>
        <Section title="HESAP">
          <Row border={false} icon="🔒" label="Şifre Değiştir" right={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>} />
          <Row icon="📤" label="Veri Dışa Aktar" sub="JSON formatında indir" right={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>} />
          <Row icon="🚪" label="Çıkış Yap" right={<div style={{ fontSize: 11, color: '#ff6666', fontWeight: 600, cursor: 'pointer' }}>Çıkış</div>} />
          <Row icon="🗑️" label="Hesabı Sil" right={<div onClick={() => onNav('deleteaccount')} style={{ fontSize: 11, color: '#ff6666', fontWeight: 600, cursor: 'pointer' }}>Sil →</div>} />
        </Section>
        <div style={{ textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.2)', marginTop: 4 }}>Qiblem Olsun v2.0.1 · Tüm hakları saklıdır</div>
      </div>
    </Phone>
  );
}
