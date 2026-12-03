<?php

namespace App\Models;

use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class JournalIssue extends Model
{
    use HasFactory, HasSlug, Translatable;

    public array $translatable = ['name'];

    protected $fillable = [
        'name',
        'date',
        'slug',
        'file_url'
    ];

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom(fn (self $m) => $m->getTranslation('name', 'uz')) // Slug o'zbekcha nomdan
            ->saveSlugsTo('slug')        // Slugni qaysi maydonga saqlash kerak
            ->doNotGenerateSlugsOnUpdate(); // Yangilashda slugni qayta yaratmaslik
    }

    public function articles()
    {
        return $this->hasMany(Article::class, 'journal_issue_id');
    }
}