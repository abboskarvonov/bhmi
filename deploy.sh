#!/usr/bin/env bash
# BHMI production deploy skripti.
# Serverda loyiha papkasida ishga tushiring:  bash deploy.sh
# Frontend (public/build) git'da saqlanadi, shuning uchun serverda npm build kerak emas.

set -euo pipefail

# Butun skript bitta blokda: git reset faylni yangilasa ham bash eski nusxani oxirigacha bajaradi
{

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
OLD_HEAD="$(git rev-parse HEAD)"
git fetch origin "$BRANCH"
git reset --hard "origin/$BRANCH"

echo "==> Composer paketlari"
# Composer'ni topish: COMPOSER_BIN env, PATH, yoki composer.phar
COMPOSER_CMD=""
if [ -n "${COMPOSER_BIN:-}" ]; then
    COMPOSER_CMD="$COMPOSER_BIN"
elif command -v composer >/dev/null 2>&1; then
    COMPOSER_CMD="composer"
else
    for phar in ./composer.phar "$HOME/composer.phar" /usr/local/bin/composer.phar /opt/cpanel/composer/bin/composer; do
        if [ -f "$phar" ]; then
            COMPOSER_CMD="php $phar"
            break
        fi
    done
fi

if [ -n "$COMPOSER_CMD" ]; then
    $COMPOSER_CMD install --no-dev --optimize-autoloader --no-interaction --prefer-dist
elif git diff --quiet "$OLD_HEAD" HEAD -- composer.lock; then
    echo "   composer topilmadi, lekin composer.lock o'zgarmagan, o'tkazib yuborildi"
else
    echo "!! composer.lock o'zgargan, lekin composer topilmadi."
    echo "   O'rnating yoki yo'lini bering: COMPOSER_BIN=/yo'l/composer bash deploy.sh"
    false
fi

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
exit 0
}
