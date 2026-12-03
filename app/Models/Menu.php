<?php

namespace App\Models;

use App\Models\Concerns\Translatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Menu extends Model
{
    use HasFactory, Translatable;

    public array $translatable = ['name'];

    protected $fillable = [
        'name',
        'slug'
    ];
}