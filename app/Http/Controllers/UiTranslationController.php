<?php

namespace App\Http\Controllers;

use App\Models\UiTranslation;
use Illuminate\Http\Request;
use Inertia\Inertia;

/**
 * Sayt interfeysidagi matnlar (menyu, tugmalar, sarlavhalar...) tarjimasini admin paneldan boshqarish.
 */
class UiTranslationController extends Controller
{
    public function index()
    {
        $locales = config('app.available_locales');
        $defaults = collect($locales)->mapWithKeys(fn ($l) => [$l => UiTranslation::defaults($l)]);
        $overrides = UiTranslation::all()->keyBy('key');

        $items = collect(UiTranslation::keys())->map(function ($key) use ($locales, $defaults, $overrides) {
            $row = ['key' => $key, 'customized' => $overrides->has($key)];
            foreach ($locales as $locale) {
                $custom = $overrides->get($key)?->{$locale};
                $row[$locale] = filled($custom) ? $custom : ($defaults[$locale][$key] ?? '');
            }

            return $row;
        })->values();

        return Inertia::render('Translations/Index', [
            'items' => $items,
        ]);
    }

    public function update(Request $request)
    {
        $locales = config('app.available_locales');

        $validated = $request->validate([
            'key' => 'required|string|max:500',
            ...collect($locales)->mapWithKeys(fn ($l) => [$l => 'nullable|string|max:5000'])->all(),
        ]);

        abort_unless(in_array($validated['key'], UiTranslation::keys(), true), 422, "Noma'lum kalit");

        // Standart qiymatga teng bo'lsa saqlamaymiz — fayl yangilansa o'shanisi ko'rinadi
        $values = [];
        foreach ($locales as $locale) {
            $value = $validated[$locale] ?? null;
            $default = UiTranslation::defaults($locale)[$validated['key']] ?? '';
            $values[$locale] = ($value === null || $value === $default) ? null : $value;
        }

        if (array_filter($values, fn ($v) => $v !== null) === []) {
            UiTranslation::where('key', $validated['key'])->first()?->delete();
        } else {
            UiTranslation::updateOrCreate(['key' => $validated['key']], $values);
        }

        return back()->with('success', 'Tarjima saqlandi');
    }

    public function reset(Request $request)
    {
        $request->validate(['key' => 'required|string|max:500']);
        UiTranslation::where('key', $request->input('key'))->first()?->delete();

        return back()->with('success', 'Standart matn tiklandi');
    }
}
