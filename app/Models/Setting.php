<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Crypt;

/** Sayt sozlamalari (kalit → qiymat), admin panel "Sayt sozlamalari" sahifasidan boshqariladi */
class Setting extends Model
{
    public const HERO_IMAGE = 'hero_image';
    public const OPENAI_API_KEY = 'openai_api_key';
    public const ANTHROPIC_API_KEY = 'anthropic_api_key';
    public const TELEGRAM_BOT_TOKEN = 'telegram_bot_token';

    private const CACHE_KEY = 'settings.all';

    protected $fillable = ['key', 'value'];

    public static function get(string $key, ?string $default = null): ?string
    {
        $all = Cache::rememberForever(self::CACHE_KEY, fn () => static::pluck('value', 'key')->all());

        return $all[$key] ?? $default;
    }

    public static function set(string $key, ?string $value): void
    {
        if ($value === null) {
            static::where('key', $key)->delete();
        } else {
            static::updateOrCreate(['key' => $key], ['value' => $value]);
        }

        Cache::forget(self::CACHE_KEY);
    }

    /** Maxfiy qiymatni (API kalit) shifrlangan holda saqlash */
    public static function setSecret(string $key, ?string $value): void
    {
        static::set($key, $value === null ? null : Crypt::encryptString($value));
    }

    /** Shifrlangan qiymatni ochib olish (APP_KEY oʻzgargan boʻlsa — null) */
    public static function getSecret(string $key): ?string
    {
        $value = static::get($key);
        if ($value === null) {
            return null;
        }

        try {
            return Crypt::decryptString($value);
        } catch (DecryptException) {
            return null;
        }
    }
}
