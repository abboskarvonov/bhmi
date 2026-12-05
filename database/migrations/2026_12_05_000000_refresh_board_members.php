<?php

use App\Models\BoardMember;
use Database\Seeders\BoardMembersSeeder;
use Illuminate\Database\Migrations\Migration;

/**
 * Tahririyat aʼzolarini jurnal 2026-yil 13-son muqovasidagi roʻyxat bilan almashtiradi
 * (tahrir kengashi raisi birinchi). Faqat maʼlumot — sxema oʻzgarmaydi.
 */
return new class extends Migration
{
    public function up(): void
    {
        // Testlar oʻz maʼlumotini oʻzi yaratadi
        if (app()->runningUnitTests()) {
            return;
        }

        BoardMember::query()->delete();
        (new BoardMembersSeeder)->run();
    }

    public function down(): void
    {
        // Maʼlumot almashtirildi — orqaga qaytarib boʻlmaydi
    }
};
