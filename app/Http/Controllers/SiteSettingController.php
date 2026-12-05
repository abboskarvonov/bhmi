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
}
