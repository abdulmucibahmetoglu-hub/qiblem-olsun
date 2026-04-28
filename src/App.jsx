import { useState } from 'react';
import { GOLD } from './tokens';
import { Capacitor } from '@capacitor/core';

const isNative = Capacitor.isNativePlatform();

import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import QiblaScreen from './screens/QiblaScreen';
import TasbeehScreen from './screens/TasbeehScreen';
import TrackerScreen from './screens/TrackerScreen';
import KaabeYayinScreen from './screens/KaabeYayinScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import DeleteAccountScreen from './screens/DeleteAccountScreen';
import MoreScreen from './screens/MoreScreen';
import EzanScreen from './screens/EzanScreen';

const sections = [
  { id: 'onboarding', label: 'Onboarding' },
  { id: 'login', label: 'Giriş Yap' },
  { id: 'register', label: 'Kayıt Ol' },
  { id: 'home', label: 'Ana Sayfa' },
  { id: 'qibla', label: 'Kıble Pusulası' },
  { id: 'tasbeeh', label: 'Tesbih Sayacı' },
  { id: 'tracker', label: 'Namaz Takibi' },
  { id: 'kaabe', label: 'Kabe Yayını' },
  { id: 'profile', label: 'Profil' },
  { id: 'settings', label: 'Ayarlar' },
  { id: 'deleteaccount', label: 'Hesabı Sil' },
  { id: 'more', label: 'Daha Fazla' },
  { id: 'ezan', label: 'Ezan Ayarları' },
];

function renderScreen(active, nav) {
  switch (active) {
    case 'onboarding': return <OnboardingScreen onDone={() => nav('login')} />;
    case 'login': return <LoginScreen onNav={nav} />;
    case 'register': return <RegisterScreen onNav={nav} />;
    case 'home': return <HomeScreen onNav={nav} />;
    case 'qibla': return <QiblaScreen onNav={nav} />;
    case 'tasbeeh': return <TasbeehScreen onNav={nav} />;
    case 'tracker': return <TrackerScreen onNav={nav} />;
    case 'kaabe': return <KaabeYayinScreen onNav={nav} />;
    case 'profile': return <ProfileScreen onNav={nav} />;
    case 'settings': return <SettingsScreen onNav={nav} />;
    case 'deleteaccount': return <DeleteAccountScreen onNav={nav} />;
    case 'more': return <MoreScreen onNav={nav} />;
    case 'ezan': return <EzanScreen onBack={() => nav('settings')} />;
    default: return <HomeScreen onNav={nav} />;
  }
}

export default function App() {
  const [active, setActive] = useState('onboarding');
  const nav = id => setActive(id);

  if (isNative) {
    return renderScreen(active, nav);
  }

  return (
    <div style={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0d0d0d', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%,#0f1f14 0%,#0a0a0a 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 25% 35%, rgba(26,51,34,0.4) 0%, transparent 50%), radial-gradient(circle at 75% 65%, rgba(15,25,50,0.3) 0%, transparent 50%)' }} />
      <div style={{ position: 'absolute', top: 20, left: '50%', transform: 'translateX(-50%)', background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 99, padding: '8px 20px', zIndex: 10 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.3px' }}>Qiblem Olsun — {sections.find(s => s.id === active)?.label}</span>
      </div>
      <div style={{ position: 'absolute', left: 24, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 6, zIndex: 10 }}>
        {sections.map(s => (
          <div key={s.id} onClick={() => setActive(s.id)}
            style={{ background: active === s.id ? 'rgba(212,168,67,0.2)' : 'rgba(255,255,255,0.06)', backdropFilter: 'blur(12px)', border: `1px solid ${active === s.id ? 'rgba(212,168,67,0.4)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 10, padding: '7px 14px', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: active === s.id ? GOLD : 'rgba(255,255,255,0.4)' }}>{s.label}</span>
          </div>
        ))}
      </div>
      <div style={{ position: 'relative', zIndex: 5, transform: 'scale(0.92)', transformOrigin: 'center center' }}>
        {renderScreen(active, nav)}
      </div>
    </div>
  );
}
