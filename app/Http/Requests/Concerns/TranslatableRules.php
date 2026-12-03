<?php

namespace App\Http\Requests\Concerns;

/**
 * Tarjima qilinadigan maydon {uz, ru, en} ko'rinishida keladi.
 * O'zbekcha — asosiy til (majburiy bo'lishi mumkin), ru/en ixtiyoriy.
 */
trait TranslatableRules
{
    protected function translatable(string $field, string $rules, bool $required = true): array
    {
        $result = [$field => ($required ? 'required' : 'nullable') . '|array'];

        foreach (config('app.available_locales') as $i => $locale) {
            $result["{$field}.{$locale}"] = ($required && $i === 0 ? 'required' : 'nullable') . '|' . $rules;
        }

        return $result;
    }

    /** "name.ru" → "Nom (RU)" ko'rinishidagi atribut nomlari */
    protected function translatableAttributes(array $labels): array
    {
        $result = [];
        foreach ($labels as $field => $label) {
            $result[$field] = $label;
            foreach (config('app.available_locales') as $locale) {
                $result["{$field}.{$locale}"] = $label . ' (' . strtoupper($locale) . ')';
            }
        }

        return $result;
    }
}
