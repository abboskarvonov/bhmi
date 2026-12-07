#!/usr/bin/env bash
# BHMI production deploy skripti.
# Serverda loyiha papkasida ishga tushiring:  bash deploy.sh
# Frontend (public/build) git'da saqlanadi, shuning uchun serverda npm build kerak emas.

set -euo pipefail

cd "$(dirname "$0")"

BRANCH="${BRANCH:-main}"

echo "==> Texnik xizmat rejimi yoqilmoqda"
php artisan down --retry=15 || true

# Xato bo'lsa ham sayt "down" holatida qolib ketmasin
on_error() {
    echo "!! Deploy xato bilan to'xtadi, sayt qayta yoqilmoqda"
    php artisan up
}
trap on_error ERR

echo "==> Kod yangilanmoqda ($BRANCH)"
git fetch origin "$BRANCH"
git reset --hard "origin/$BRANCH"

echo "==> Composer paketlari"
composer install --no-dev --optimize-autoloader --no-interaction --prefer-dist

echo "==> Eski cache'lar tozalanmoqda"
php artisan optimize:clear

echo "==> Migratsiyalar"
php artisan migrate --force

echo "==> Storage link"
php artisan storage:link 2>/dev/null || true

echo "==> Cache'lar qayta yaratilmoqda (config, route, view, event)"
php artisan optimize

echo "==> Queue worker'lar qayta ishga tushirilmoqda"
php artisan queue:restart || true

trap - ERR
echo "==> Sayt qayta yoqilmoqda"
php artisan up

echo "Deploy muvaffaqiyatli yakunlandi: $(git log -1 --format='%h %s')"
