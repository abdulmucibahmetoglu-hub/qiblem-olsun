#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────
# Qiblem Olsun — Keystore Oluştur ve GitHub Secrets için Hazırla
# Bir kez çalıştır, çıktıyı GitHub'a kopyala
# ─────────────────────────────────────────────────────────────────
set -e

CYAN='\033[0;36m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; BOLD='\033[1m'; NC='\033[0m'

echo -e "${CYAN}${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${CYAN}${BOLD}  Qiblem Olsun — Keystore Oluşturucu${NC}"
echo -e "${CYAN}${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "${YELLOW}⚠ Bu script'i sadece bir kez çalıştır!${NC}"
echo -e "${YELLOW}  Oluşan keystore'u asla kaybetme — Play Store güncellemeleri için gerekli.${NC}"
echo ""

read -p "  Ad Soyad: " DNAME_CN
read -p "  Şehir: " DNAME_L
read -p "  Ülke kodu (TR): " DNAME_C
DNAME_C=${DNAME_C:-TR}
echo ""
read -p "  Keystore şifresi (en az 6 karakter): " -s KS_PASS; echo
read -p "  Key şifresi (aynısını girebilirsin): " -s KEY_PASS; echo
echo ""

mkdir -p android/app/keystore

keytool -genkey -v \
  -keystore android/app/keystore/release.keystore \
  -alias qiblem \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass "$KS_PASS" -keypass "$KEY_PASS" \
  -dname "CN=$DNAME_CN, O=Qiblem, L=$DNAME_L, C=$DNAME_C"

KEYSTORE_B64=$(base64 -w 0 android/app/keystore/release.keystore)

echo ""
echo -e "${GREEN}${BOLD}✓ Keystore oluşturuldu!${NC}"
echo ""
echo -e "${CYAN}${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${CYAN}${BOLD}  GitHub Secrets'e şunları ekle:${NC}"
echo -e "${CYAN}${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "  GitHub → repo → Settings → Secrets → Actions → New repository secret"
echo ""
echo -e "  ${BOLD}Secret Adı          Değer${NC}"
echo -e "  ──────────────────────────────────────────────"
echo -e "  KEYSTORE_BASE64     (aşağıdaki uzun metin)"
echo -e "  KEYSTORE_PASSWORD   $KS_PASS"
echo -e "  KEY_ALIAS           qiblem"
echo -e "  KEY_PASSWORD        $KEY_PASS"
echo ""
echo -e "${YELLOW}${BOLD}KEYSTORE_BASE64 değeri (tamamını kopyala):${NC}"
echo ""
echo "$KEYSTORE_B64"
echo ""
echo -e "${CYAN}${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${YELLOW}⚠ android/app/keystore/release.keystore dosyasını${NC}"
echo -e "${YELLOW}  güvenli bir yere yedekle (USB, Google Drive şifreli klasör vb.)${NC}"
echo -e "${CYAN}${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
