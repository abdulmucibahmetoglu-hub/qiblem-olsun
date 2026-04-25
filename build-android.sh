#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────
# Qiblem Olsun — Android Release Build Script
# Çalıştır: bash build-android.sh
# ─────────────────────────────────────────────────────────────────
set -e

CYAN='\033[0;36m'; GREEN='\033[0;32m'; RED='\033[0;31m'; YELLOW='\033[1;33m'; NC='\033[0m'
info()  { echo -e "${CYAN}▶ $1${NC}"; }
ok()    { echo -e "${GREEN}✓ $1${NC}"; }
warn()  { echo -e "${YELLOW}⚠ $1${NC}"; }
error() { echo -e "${RED}✗ $1${NC}"; exit 1; }

# ── Keystore ──────────────────────────────────────────────────────
KEYSTORE_DIR="android/app/keystore"
KEYSTORE_FILE="$KEYSTORE_DIR/release.keystore"
LOCAL_PROPS="android/local.properties"

if [ ! -f "$KEYSTORE_FILE" ]; then
  warn "İmzalama anahtarı bulunamadı. Şimdi oluşturuluyor..."
  mkdir -p "$KEYSTORE_DIR"

  read -p "  Keystore şifresi: " -s KS_PASS; echo
  read -p "  Key şifresi (aynısını girebilirsiniz): " -s KEY_PASS; echo
  read -p "  Ad Soyad: " DNAME_CN
  read -p "  Şirket/Kuruluş (veya boş): " DNAME_O
  read -p "  Şehir: " DNAME_L
  read -p "  Ülke kodu (örn. TR): " DNAME_C

  keytool -genkey -v \
    -keystore "$KEYSTORE_FILE" \
    -alias qiblem \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$KS_PASS" -keypass "$KEY_PASS" \
    -dname "CN=$DNAME_CN, O=${DNAME_O:-Qiblem}, L=$DNAME_L, C=$DNAME_C"

  ok "Keystore oluşturuldu: $KEYSTORE_FILE"
  warn "Bu dosyayı güvenli bir yere yedekle! Kaybedersen Play Store'u güncelleyemezsin."

  # local.properties'e yaz
  SDK_PATH=$(grep "^sdk.dir" android/local.properties 2>/dev/null | cut -d= -f2 || echo "")
  cat > "$LOCAL_PROPS" <<EOF
sdk.dir=$SDK_PATH
storeFile=keystore/release.keystore
storePassword=$KS_PASS
keyAlias=qiblem
keyPassword=$KEY_PASS
EOF
  ok "Signing bilgileri android/local.properties'e kaydedildi"
else
  ok "Keystore mevcut: $KEYSTORE_FILE"
fi

# ── Web Build ─────────────────────────────────────────────────────
info "Web uygulaması derleniyor..."
npm run build
ok "Web build tamamlandı (dist/)"

# ── Capacitor Sync ────────────────────────────────────────────────
info "Android'e senkronize ediliyor..."
npx cap sync android
ok "Capacitor sync tamamlandı"

# ── Gradle Build ─────────────────────────────────────────────────
info "Signed AAB derleniyor..."
cd android
./gradlew bundleRelease
cd ..

AAB_PATH="android/app/build/outputs/bundle/release/app-release.aab"
if [ -f "$AAB_PATH" ]; then
  ok "Build başarılı!"
  echo ""
  echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
  echo -e "${GREEN}  AAB dosyası hazır:${NC}"
  echo -e "${GREEN}  $AAB_PATH${NC}"
  echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
  echo ""
  echo "  Sonraki adım:"
  echo "  play.google.com/console → Uygulamanı seç"
  echo "  → Production → Create new release → .aab'ı yükle"
else
  error "AAB bulunamadı. Gradle logunu kontrol et."
fi
