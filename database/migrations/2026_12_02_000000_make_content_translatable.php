<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Kontent maydonlari 3 tilli bo'ladi: {"uz": "...", "ru": "...", "en": "..."}.
 * Mavjud qiymatlar o'zbekcha ("uz") tarjima sifatida saqlanadi.
 */
return new class extends Migration
{
    private array $columns = [
        'menus'          => ['name'],
        'abouts'         => ['name', 'content'],
        'journal_issues' => ['name'],
        'articles'       => ['name', 'author', 'keywords', 'annotations'],
    ];

    public function up(): void
    {
        foreach ($this->columns as $table => $columns) {
            // JSON varchar(255) ga sig'maydi — text/longtext ga o'tkazamiz
            Schema::table($table, function (Blueprint $t) use ($columns, $table) {
                foreach ($columns as $column) {
                    $nullable = in_array($column, ['keywords', 'annotations']);
                    $col = in_array($column, ['content', 'annotations']) ? $t->longText($column) : $t->text($column);
                    $col->nullable($nullable)->change();
                }
            });

            DB::table($table)->orderBy('id')->each(function ($row) use ($table, $columns) {
                $update = [];
                foreach ($columns as $column) {
                    $value = $row->{$column};
                    if ($value === null || $this->isTranslated($value)) {
                        continue;
                    }
                    $update[$column] = json_encode(['uz' => $value], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
                }
                if ($update) {
                    DB::table($table)->where('id', $row->id)->update($update);
                }
            });
        }

        Schema::create('ui_translations', function (Blueprint $table) {
            $table->id();
            $table->string('key', 500)->unique();
            $table->text('uz')->nullable();
            $table->text('ru')->nullable();
            $table->text('en')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ui_translations');

        foreach ($this->columns as $table => $columns) {
            DB::table($table)->orderBy('id')->each(function ($row) use ($table, $columns) {
                $update = [];
                foreach ($columns as $column) {
                    if ($row->{$column} !== null && $this->isTranslated($row->{$column})) {
                        $decoded = json_decode($row->{$column}, true);
                        $update[$column] = $decoded['uz'] ?? reset($decoded) ?: '';
                    }
                }
                if ($update) {
                    DB::table($table)->where('id', $row->id)->update($update);
                }
            });
        }
    }

    private function isTranslated(string $value): bool
    {
        $decoded = json_decode($value, true);

        return is_array($decoded) && $decoded !== [] && ! array_is_list($decoded)
            && array_diff(array_keys($decoded), ['uz', 'ru', 'en']) === [];
    }
};
