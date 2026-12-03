<?php

namespace App\Models;

use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/** Tahririyat aʼzosi ("Tahririyat aʼzolari" sahifasidagi karta) */
class BoardMember extends Model
{
    use Translatable;

    public const GROUPS = ['editorial', 'leadership', 'member'];

    public array $translatable = ['position', 'name', 'degree', 'affiliation'];

    protected $fillable = ['group', 'position', 'name', 'degree', 'affiliation', 'is_featured', 'sort_order'];

    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function scopeOrdered(Builder $query): void
    {
        $query->orderBy('sort_order')->orderBy('id');
    }
}
