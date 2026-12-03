<?php

namespace App\Models\Concerns;

use Illuminate\Database\Eloquent\Builder;
use Spatie\Translatable\HasTranslations;

/**
 * Ommaviy sahifalarga tarjimalar joriy tilda (string) ketadi,
 * admin tahrirlash formasi uchun esa withAllTranslations() bilan barcha tillar ({uz, ru, en}).
 */
trait Translatable
{
    use HasTranslations;

    protected bool $serializeAllTranslations = false;

    public function withAllTranslations(): static
    {
        $this->serializeAllTranslations = true;

        return $this;
    }

    /** Barcha tillardagi qiymat bo'yicha LIKE qidiruv (OR guruhga qo'shish uchun $boolean='or') */
    public function scopeWhereTranslationLike(Builder $query, string $column, string $term, string $boolean = 'and'): void
    {
        $like = '%' . addcslashes($term, '%_\\') . '%';

        $query->where(function (Builder $q) use ($column, $like) {
            foreach (config('app.available_locales') as $locale) {
                $q->orWhere("{$column}->{$locale}", 'like', $like);
            }
        }, boolean: $boolean);
    }

    public function scopeOrWhereTranslationLike(Builder $query, string $column, string $term): void
    {
        $this->scopeWhereTranslationLike($query, $column, $term, 'or');
    }

    public function attributesToArray(): array
    {
        $attributes = parent::attributesToArray();

        foreach ($this->getTranslatableAttributes() as $key) {
            if (! array_key_exists($key, $attributes)) {
                continue;
            }

            if ($this->serializeAllTranslations) {
                $translations = $this->getTranslations($key);
                $attributes[$key] = collect(config('app.available_locales'))
                    ->mapWithKeys(fn ($locale) => [$locale => $translations[$locale] ?? ''])
                    ->all();
            } else {
                $attributes[$key] = $this->getAttributeFromArray($key) === null
                    ? null
                    : $this->getTranslation($key, app()->getLocale(), ! in_array($key, $this->translatableWithoutFallback ?? [], true));
            }
        }

        return $attributes;
    }
}
