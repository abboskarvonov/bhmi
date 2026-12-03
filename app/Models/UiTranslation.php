<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;

/**
 * Sayt interfeysidagi statik matnlar. Standart qiymatlar lang/{locale}.json da,
 * admin paneldan o'zgartirilganlari shu jadvalda saqlanadi va ustun turadi.
 */
class UiTranslation extends Model
{
    protected $fillable = ['key', 'uz', 'ru', 'en'];

    protected static function booted(): void
    {
        static::saved(fn () => static::flushCache());
        static::deleted(fn () => static::flushCache());
    }

    public static function flushCache(): void
    {
        foreach (config('app.available_locales') as $locale) {
            Cache::forget(static::cacheKey($locale));
        }
    }

    /** lang/{locale}.json o'zgarsa (deploy) kesh avtomatik yangilanadi */
    private static function cacheKey(string $locale): string
    {
        $path = lang_path("{$locale}.json");

        return "ui_translations.{$locale}." . (File::exists($path) ? File::lastModified($path) : 0);
    }

    /** Fayldagi standart tarjimalar: [key => text] */
    public static function defaults(string $locale): array
    {
        $path = lang_path("{$locale}.json");

        return File::exists($path) ? json_decode(File::get($path), true) ?? [] : [];
    }

    /** Barcha kalitlar (uz.json — asosiy ro'yxat) */
    public static function keys(): array
    {
        return array_keys(static::defaults('uz'));
    }

    /** Frontendga yuboriladigan lug'at: fayl + DB (DB ustun) */
    public static function dictionary(string $locale): array
    {
        return Cache::rememberForever(static::cacheKey($locale), function () use ($locale) {
            $dict = static::defaults($locale);

            static::query()->whereNotNull($locale)->where($locale, '!=', '')
                ->pluck($locale, 'key')
                ->each(function ($value, $key) use (&$dict) {
                    $dict[$key] = $value;
                });

            return $dict;
        });
    }
}
