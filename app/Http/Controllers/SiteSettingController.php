<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

/** Admin: sayt sozlamalari — hozircha bosh sahifa hero rasmi */
class SiteSettingController extends Controller
{
    public const DEFAULT_HERO_IMAGE = '/img/page.webp';

    /** Provayder → settings jadvalidagi kalit */
    private const API_KEYS = [
        'openai' => Setting::OPENAI_API_KEY,
        'anthropic' => Setting::ANTHROPIC_API_KEY,
        'telegram' => Setting::TELEGRAM_BOT_TOKEN,
    ];

    /** Kalitni toʻliq koʻrsatmaslik uchun: faqat oxirgi 4 belgi */
    private static function maskKey(?string $value): ?string
    {
        return $value === null ? null : '••••' . substr($value, -4);
    }

    /** Bosh sahifada koʻrsatiladigan hero rasmi URL'i (yuklanmagan boʻlsa standart rasm) */
    public static function heroImageUrl(): string
    {
        $path = Setting::get(Setting::HERO_IMAGE);

        return $path ? Storage::url($path) : self::DEFAULT_HERO_IMAGE;
    }

    public function edit()
    {
        return Inertia::render('Settings/Index', [
            'hero_image' => self::heroImageUrl(),
            'hero_is_custom' => Setting::get(Setting::HERO_IMAGE) !== null,
            'default_hero_image' => self::DEFAULT_HERO_IMAGE,
            'api_keys' => collect(self::API_KEYS)
                ->map(fn ($key) => self::maskKey(Setting::getSecret($key)))
                ->all(),
        ]);
    }

    public function updateHeroImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:4096',
        ], [], ['image' => 'rasm']);

        $old = Setting::get(Setting::HERO_IMAGE);
        Setting::set(Setting::HERO_IMAGE, $request->file('image')->store('settings', 'public'));

        if ($old) {
            Storage::disk('public')->delete($old);
        }

        return back()->with('success', 'Hero rasmi yangilandi');
    }

    public function destroyHeroImage()
    {
        if ($old = Setting::get(Setting::HERO_IMAGE)) {
            Setting::set(Setting::HERO_IMAGE, null);
            Storage::disk('public')->delete($old);
        }

        return back()->with('success', 'Standart rasm tiklandi');
    }

    public function updateApiKeys(Request $request)
    {
        $data = $request->validate([
            'openai' => ['nullable', 'string', 'max:500', 'regex:/^sk-\S+$/'],
            'anthropic' => ['nullable', 'string', 'max:500', 'regex:/^sk-ant-\S+$/'],
            'telegram' => ['nullable', 'string', 'max:100', 'regex:/^\d+:[A-Za-z0-9_-]{30,}$/'],
        ], [
            'openai.regex' => 'OpenAI kaliti "sk-" bilan boshlanishi kerak.',
            'anthropic.regex' => 'Claude kaliti "sk-ant-" bilan boshlanishi kerak.',
            'telegram.regex' => 'Telegram bot tokeni "123456789:ABC..." koʻrinishida boʻlishi kerak.',
        ], ['openai' => 'ChatGPT API kaliti', 'anthropic' => 'Claude API kaliti', 'telegram' => 'Telegram bot tokeni']);

        // Boʻsh qoldirilgan maydon — joriy kalit oʻzgarmaydi
        foreach (self::API_KEYS as $field => $key) {
            if (filled($data[$field] ?? null)) {
                Setting::setSecret($key, trim($data[$field]));
            }
        }

        return back()->with('success', 'API kalitlari saqlandi');
    }

    public function destroyApiKey(string $provider)
    {
        abort_unless(isset(self::API_KEYS[$provider]), 404);
        Setting::setSecret(self::API_KEYS[$provider], null);

        return back()->with('success', 'API kaliti oʻchirildi');
    }
}
