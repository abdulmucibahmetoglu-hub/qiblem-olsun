# Qiblem Olsun — Mağaza Yayınlama Rehberi

## Genel İş Akışı

```
kod değişikliği → npm run build → npx cap sync → Android Studio / Xcode → mağaza
```

---

## 1. İkon ve Splash Oluşturma

`assets/icon.svg` ve `assets/splash.svg` dosyaları mevcut.
Otomatik boyut üretimi için:

```bash
npm install -g @capacitor/assets
npx @capacitor/assets generate --iconBackgroundColor '#07100a' --splashBackgroundColor '#07100a'
```

Bu komut tüm platform için gerekli boyutları (mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi / 1x, 2x, 3x) otomatik üretir.

---

## 2. Android — Google Play Store

### 2a. Gereksinimler
- [Android Studio](https://developer.android.com/studio) kurulu
- Java 17+
- [Google Play Developer Hesabı](https://play.google.com/console) ($25 tek seferlik)

### 2b. İmzalama Anahtarı Oluştur (bir kez yapılır)

```bash
mkdir -p android/app/keystore
keytool -genkey -v \
  -keystore android/app/keystore/release.keystore \
  -alias qiblem \
  -keyalg RSA -keysize 2048 \
  -validity 10000
```

> ⚠️ Bu dosyayı ASLA git'e commit etme. `.gitignore`'a ekle:
> ```
> android/app/keystore/
> ```

### 2c. Build Al

```bash
# Web'i derle ve Android'e kopyala
npm run build
npx cap sync android

# Ortam değişkenlerini ayarla
export KEYSTORE_PATH="keystore/release.keystore"
export KEYSTORE_PASSWORD="şifreni_gir"
export KEY_ALIAS="qiblem"
export KEY_PASSWORD="şifreni_gir"

# Android Studio'da aç
npx cap open android
```

Android Studio'da:
1. **Build → Generate Signed Bundle / APK**
2. **Android App Bundle** seç (Play Store için .aab önerilir)
3. Keystore bilgilerini gir
4. `release` build variant'ı seç
5. Finish → `app/release/app-release.aab` oluşur

### 2d. Play Console'a Yükle

1. [play.google.com/console](https://play.google.com/console) → **Uygulama Oluştur**
2. Uygulama adı: `Qiblem Olsun` | Kategori: Araçlar / Yaşam Tarzı
3. **Production → Sürüm Oluştur → .aab dosyasını yükle**
4. Gerekli ekran görüntülerini yükle (en az 2 adet, 16:9 veya 9:16)
5. Mağaza açıklaması, ikon (512×512 PNG), feature graphic (1024×500)
6. İncelemeye gönder → 1-3 iş günü

---

## 3. iOS — App Store

### 3a. Gereksinimler (Mac'te yapılır)
- macOS + Xcode 15+
- Apple Developer hesabı ($99/yıl — mevcut ✓)
- CocoaPods: `sudo gem install cocoapods`

### 3b. Mac'te Kurulum

```bash
# Projeyi Mac'e kopyala (veya git pull)
cd qiblem-olsun

npm install
npm run build
npx cap sync ios

# CocoaPods bağımlılıklarını kur
cd ios/App
pod install
cd ../..

# Xcode'da aç
npx cap open ios
```

### 3c. Xcode Ayarları

1. **App → Signing & Capabilities** sekmesi
2. Team: Apple Developer hesabını seç
3. Bundle Identifier: `com.qiblemolusun.app`
4. **Automatically manage signing** ✓

### 3d. App Store Connect'te Uygulama Oluştur

1. [appstoreconnect.apple.com](https://appstoreconnect.apple.com) → **Yeni Uygulama**
2. Platform: iOS | Ad: `Qiblem Olsun`
3. Bundle ID: `com.qiblemolusun.app`
4. SKU: `qiblem-olsun-v1`

### 3e. Build Al ve Yükle

Xcode'da:
1. Device target: **Any iOS Device (arm64)**
2. **Product → Archive**
3. Arşiv hazır olunca **Distribute App → App Store Connect → Upload**
4. App Store Connect'te build görünür (10-15 dk bekle)
5. **TestFlight** ile test et, sonra **Submit for Review**
6. İnceleme: 24-48 saat

---

## 4. Sürüm Güncelleme Akışı

Her yeni sürümde:

```bash
# 1. Kod değişikliği yap
npm run build

# 2. Sürüm numarasını artır
# android/app/build.gradle → versionCode ve versionName
# ios/App/App.xcodeproj → MARKETING_VERSION ve CURRENT_PROJECT_VERSION

# 3. Platforma senkronize et
npx cap sync

# 4. İlgili IDE'yi aç ve yeni build al
npx cap open android   # veya ios
```

---

## 5. App Store Açıklama Metni (Türkçe)

```
Qiblem Olsun — Kıble, Vakitler ve Zikir

AR (Artırılmış Gerçeklik) teknolojisiyle kıble yönünü anında bul.
Konumuna göre otomatik hesaplanan 5 vakit namaz saatlerini takip et.
Ezan vaktinde tercih ettiğin sesle bildirim al.

ÖZELLİKLER:
• 🕋 AR Kıble Pusulası — %99.9 GPS hassasiyetiyle
• 🕌 Namaz Vakitleri — konum tabanlı, Diyanet & MWL metodu
• 📿 Tesbih Sayacı — 5 farklı zikir, 184.000+ toplam
• 🔥 Namaz Serisi — 14 günlük takip, rozetler
• 🎵 12 Ezan Sesi — Mekke, Medine, Osmanlı makamı...
• 📡 Kabe Canlı Yayını
• 🌙 Hicri Takvim
```

---

## 6. Gerekli Görseller

| Platform | Boyut | Adet |
|---|---|---|
| Play Store ikon | 512×512 PNG | 1 |
| Play Store feature | 1024×500 PNG | 1 |
| Play Store ekran görüntüsü | min 1080×1920 | 2-8 |
| App Store ikon | 1024×1024 PNG | 1 |
| App Store ekran görüntüsü iPhone 6.7" | 1290×2796 | min 3 |
| App Store ekran görüntüsü iPhone 5.5" | 1242×2208 | min 3 |

Tarayıcıda `npm run dev` açıp iPhone frame'ini Chrome DevTools ile 393×852 boyutuna getirip screenshot al.
