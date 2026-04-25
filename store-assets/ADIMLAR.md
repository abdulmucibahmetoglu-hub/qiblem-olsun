# Play Store'a Yükleme — Adım Adım

## Önce yap: Projeyi yerel makineye al

```bash
# Bu repoyu kopyala ya da zip olarak indir
git clone <repo-url> qiblem-olsun
cd qiblem-olsun
npm install
```

---

## Adım 1 — Build scriptini çalıştır

```bash
bash build-android.sh
```

Script sırasıyla:
1. Keystore yoksa **oluşturur** (şifre sorar)
2. Web uygulamasını derler
3. Android projeye senkronize eder
4. `app-release.aab` dosyasını üretir

> ⚠️ Bitmeden önce sorulan **keystore şifresini** bir yere kaydet.
> Bu şifreyi kaybedersen uygulamayı bir daha güncelleyemezsin.

---

## Adım 2 — AAB dosyasının yeri

```
android/app/build/outputs/bundle/release/app-release.aab
```

---

## Adım 3 — Play Console'a yükle

1. **play.google.com/console** → Uygulamanı seç
2. Sol menü → **Production** → **Create new release**
3. **App bundles** bölümüne `.aab` dosyasını sürükle
4. Release notes yaz (Türkçe):
   ```
   İlk sürüm! AR kıble pusulası, namaz vakitleri, tesbih sayacı ve Kabe canlı yayını.
   ```
5. **Save** → **Review release** → **Start rollout to Production**

---

## Adım 4 — Store listing (bir kez doldurulur)

**Ana Mağaza Girişi → Uygulama bilgileri:**

| Alan | Değer |
|---|---|
| Uygulama adı | Qiblem Olsun |
| Kısa açıklama | AR ile kıble, namaz vakitleri ve tesbih |
| Kategori | Yaşam Tarzı |
| İçerik sınıflandırması | Herkes |

**Tam açıklama:**
```
Qiblem Olsun, Müslümanların günlük ibadet hayatını kolaylaştırmak için
tasarlanmış kapsamlı bir uygulamadır.

🕋 AR KIBle PUSULASI
Artırılmış Gerçeklik teknolojisiyle Kâbe'nin tam yönünü saniyeler içinde
bul. GPS + pusula entegrasyonuyla %99.9 hassasiyet.

⏰ NAMAZ VAKİTLERİ
Konumuna göre otomatik hesaplanan 5 vakit namaz saatleri.
Diyanet İşleri ve Müslim Dünya Birliği hesaplama metodları.
Ezan vaktinde Mekke, Medine, Osmanlı makamı ve daha fazlası.

📿 TESBİH SAYACI
Sübhanallah, Elhamdülillah, Allahu Ekber ve diğer zikirler için
dokunmatik sayaç. Günlük ve toplam istatistikler.

🔥 NAMAZ SERİSİ TAKİBİ
Günlük namaz takibi, haftalık ısı haritası, rozetler ve seri sayacı
ile ibadeti alışkanlığa dönüştür.

📡 KABE CANLI YAYINI
Mekke'yi 7/24 canlı izle.

ÜCRETSİZ KULLAN
Temel özellikler tamamen ücretsiz.
Premium ile reklamları kaldır ve tüm içeriklere eriş.
```

---

## Adım 5 — Görseller

**Gerekli görseller:**

| Görsel | Boyut | Nasıl |
|---|---|---|
| Uygulama ikonu | 512×512 PNG | `assets/icon.svg`'yi PNG'ye dönüştür |
| Feature graphic | 1024×500 PNG | `store-assets/feature-graphic.svg`'yi dönüştür |
| Ekran görüntüsü | min 1080×1920 | Aşağıda anlatıldı |

**SVG → PNG dönüşümü** (inkscape, imagemagick veya online converter):
```bash
# ImageMagick kuruluysa:
convert -density 300 assets/icon.svg -resize 512x512 store-assets/icon-512.png
convert -density 150 store-assets/feature-graphic.svg store-assets/feature-graphic-1024x500.png
```

**Ekran görüntüsü almak:**
```bash
npm run dev
# Tarayıcıda aç → Chrome DevTools → Dimensions: 393×852 (iPhone 14 Pro)
# Her ekranın screenshot'ını al
```

---

## İnceleme Süreci

- Google: **1–3 iş günü** (bazen birkaç saat)
- Reddedilirse e-posta gelir, gerekçe belirtilir
- Düzelt → tekrar yükle → tekrar gönder

---

## Güncelleme Yaparken

```bash
# 1. Kodu değiştir
# 2. build.gradle'da versionCode ve versionName'i artır
#    versionCode 2
#    versionName "1.1"
# 3. Script'i tekrar çalıştır
bash build-android.sh
# 4. Yeni .aab'ı Play Console'a yükle
```
