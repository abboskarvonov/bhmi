<?php

namespace App\Models;

use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class About extends Model
{
    use HasFactory, Translatable;

    public array $translatable = ['name', 'content'];

    // Sarlavha tarjimasi bo'lmasa bo'sh qaytadi — frontend interfeys tarjimasini (t()) ko'rsatadi
    protected array $translatableWithoutFallback = ['name'];

    protected $fillable = [
        'name',
        'type',
        'content',
        'file_url',
    ];
}