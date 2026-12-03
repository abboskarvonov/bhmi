<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('board_members', function (Blueprint $table) {
            $table->id();
            // editorial — tahririyat jamoasi, leadership — tahrir kengashi rahbariyati, member — kengash aʼzolari
            $table->string('group', 20)->default('member')->index();
            $table->text('position')->nullable();    // {uz, ru, en} — lavozim (Bosh muharrir...)
            $table->text('name');                    // {uz, ru, en}
            $table->text('degree')->nullable();      // {uz, ru, en} — i.f.d., professor
            $table->text('affiliation')->nullable(); // {uz, ru, en} — ish joyi / shahar
            $table->boolean('is_featured')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('board_members');
    }
};
