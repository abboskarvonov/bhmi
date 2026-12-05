<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

/** Sayt sozlamalari (kalit → qiymat), admin panel "Sayt sozlamalari" sahifasidan boshqariladi */
class Setting extends Model
{
    public const HERO_IMAGE = 'hero_image';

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
}
