# GitHub Actions ile Android Build — Adım Adım

Bu yöntemle bilgisayarına hiçbir şey kurmana gerek yok.
GitHub, Android uygulamasını bulutta derleyip sana hazır `.aab` dosyası sunar.

---

## Adım 1 — GitHub'da Yeni Repo Aç

1. [github.com/new](https://github.com/new) adresine git
2. Repository name: `qiblem-olsun`
3. **Private** seç (kodun gizli kalsın)
4. **Create repository** tıkla

---

## Adım 2 — Kodu GitHub'a Yükle

Bilgisayarında terminal/komut satırı aç, bu klasöre git ve şu 4 komutu çalıştır:

```bash
git init
git add .
git commit -m "İlk commit"
git remote add origin https://github.com/KULLANICI_ADIN/qiblem-olsun.git
git push -u origin main
```

> `KULLANICI_ADIN` yerine kendi GitHub kullanıcı adını yaz.

---

## Adım 3 — Keystore Oluştur (Bir Kez)

Bu adım için bilgisayarında Java kurulu olmalı (Android Studio ile birlikte gelir).

```bash
bash generate-keystore.sh
```

Script sana birkaç soru sorar (adın, şehir, ülke, şifre), ardından şunları ekrana yazar:

- `KEYSTORE_BASE64` — uzun bir metin
- `KEYSTORE_PASSWORD` — girdiğin şifre
- `KEY_ALIAS` — `qiblem`
- `KEY_PASSWORD` — girdiğin şifre

**Bu değerleri not al, sonraki adımda gireceksin.**

> ⚠️ `android/app/keystore/release.keystore` dosyasını USB'ye veya şifreli bir bulut klasörüne yedekle.

---

## Adım 4 — GitHub Secrets Ekle

1. GitHub'da repoyu aç
2. **Settings** sekmesine tıkla
3. Sol menüden **Secrets and variables → Actions**
4. **New repository secret** ile şu 4 secret'ı ekle:

| Secret Adı | Değer |
|---|---|
| `KEYSTORE_BASE64` | Script'in yazdığı uzun metin (tamamını kopyala) |
| `KEYSTORE_PASSWORD` | Girdiğin keystore şifresi |
| `KEY_ALIAS` | `qiblem` |
| `KEY_PASSWORD` | Girdiğin key şifresi |

---

## Adım 5 — Build'i Başlat

**Otomatik:** `main` branch'e her push'ta build otomatik başlar.

**Manuel başlatmak için:**
1. GitHub reposunda **Actions** sekmesine tıkla
2. Sol listeden **Android Release Build** seç
3. **Run workflow → Run workflow** tıkla

---

## Adım 6 — AAB Dosyasını İndir

1. **Actions** sekmesinde yeşil tik olan en son build'e tıkla
2. Sayfanın altında **Artifacts** bölümünü bul
3. **app-release.aab** dosyasına tıkla → indirilir

Build süresi: yaklaşık **8–12 dakika**.

---

## Adım 7 — Play Store'a Yükle

1. [play.google.com/console](https://play.google.com/console) → uygulamanı seç
2. **Production → Create new release**
3. İndirdiğin `app-release.aab` dosyasını sürükle
4. Release notes yaz:
   ```
   İlk sürüm! AR kıble pusulası, namaz vakitleri, tesbih sayacı ve Kabe canlı yayını.
   ```
5. **Save → Review release → Start rollout to Production**

---

## Güncelleme Yaparken

```bash
# 1. Kodu değiştir
# 2. Sürüm numarasını artır:
#    android/app/build.gradle → versionCode 2, versionName "1.1"
# 3. GitHub'a push et
git add .
git commit -m "v1.1 güncelleme"
git push
# → Build otomatik başlar, 10 dakika sonra yeni .aab hazır
```

---

## Sorun Giderme

| Sorun | Çözüm |
|---|---|
| Build kırmızıya döndü | Actions → build'e tıkla → hata mesajını oku |
| `KEYSTORE_BASE64` hatası | Secret'ı sil ve baştan ekle, baştaki/sondaki boşluk olmasın |
| `sdk.dir` hatası | Workflow dosyası bunu otomatik ayarlıyor, görmezden gel |
| AAB yüklenmiyor | Play Console'da uygulama listing bilgileri eksik olabilir, önce tamamla |
