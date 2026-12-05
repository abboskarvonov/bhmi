<?php

namespace Database\Seeders;

use App\Models\BoardMember;
use App\Support\UzbekAlphabet;
use Illuminate\Database\Seeder;

/**
 * "Tahririyat aʼzolari" kartalari uchun boshlangʻich maʼlumot (3 tilda).
 * Jadval boʻsh boʻlsagina toʻldiradi — admin paneldagi oʻzgarishlar ustidan yozmaydi.
 *
 * php artisan db:seed --class=BoardMembersSeeder
 */
class BoardMembersSeeder extends Seeder
{
    public function run(): void
    {
        if (BoardMember::exists()) {
            $this->command?->warn('board_members boʻsh emas — oʻtkazib yuborildi.');

            return;
        }

        $order = 0;
        foreach ($this->rows() as $row) {
            foreach (['position', 'name', 'degree', 'affiliation'] as $field) {
                if (isset($row[$field]['uz'])) {
                    $row[$field]['uz'] = UzbekAlphabet::toNew($row[$field]['uz']);
                }
            }

            BoardMember::create([...$row, 'sort_order' => ++$order]);
        }
    }

    private function rows(): array
    {
        $about = new AboutTranslationsSeeder;
        $labels = $about->boardLabels();

        $degree = fn (string $d, string $r) => collect($labels)
            ->map(fn ($l) => "{$l['degree'][$d]}, {$l['rank'][$r]}")->all();

        // Tartib jurnal muqovasidagidek: tahrir kengashi raisi eng birinchi
        $rows = [
            [
                'group' => 'editorial', 'is_featured' => true,
                'position' => ['uz' => 'Tahrir kengashi raisi', 'ru' => 'Председатель редакционного совета', 'en' => 'Chairman of the Editorial Board'],
                'name' => ['uz' => 'Poʻlatov Muxiddin Egamberdiyevich', 'ru' => 'Пулатов Мухиддин Эгамбердиевич', 'en' => 'Pulatov Mukhiddin Egamberdievich'],
                'degree' => $degree('dsc', 'prof'),
            ],
            [
                'group' => 'editorial',
                'position' => ['uz' => 'Bosh muharrir', 'ru' => 'Главный редактор', 'en' => 'Editor-in-Chief'],
                'name' => ['uz' => 'Urazov Komil Baxromovich', 'ru' => 'Уразов Комил Бахромович', 'en' => 'Urazov Komil Bakhromovich'],
                'degree' => $degree('dsc', 'prof'),
            ],
            [
                'group' => 'editorial',
                'position' => ['uz' => 'Bosh muharrir oʻrinbosari', 'ru' => 'Заместитель главного редактора', 'en' => 'Deputy Editor-in-Chief'],
                'name' => ['uz' => 'Shirinov Ulugʻbek Abdulazizovich', 'ru' => 'Ширинов Улугбек Абдулазизович', 'en' => 'Shirinov Ulugbek Abdulazizovich'],
                'degree' => $degree('phd', 'doc'),
            ],
            [
                'group' => 'editorial',
                'position' => ['uz' => 'Masʼul kotib', 'ru' => 'Ответственный секретарь', 'en' => 'Executive Secretary'],
                'name' => ['uz' => 'Poʻlatov Xudoyberdi Oʻktamovich', 'ru' => 'Пулатов Худойберди Уктамович', 'en' => 'Pulatov Khudoyberdi Uktamovich'],
                'degree' => $degree('phd', 'doc'),
            ],
            [
                'group' => 'editorial',
                'position' => ['uz' => 'Veb-administrator', 'ru' => 'Веб-администратор', 'en' => 'Webmaster'],
                'name' => ['uz' => 'Karvonov Abbos Rustam oʻgʻli', 'ru' => 'Карвонов Аббос Рустам угли', 'en' => 'Karvonov Abbos Rustam ugli'],
            ],
        ];

        foreach ($about->members() as [$uz, $ru, $en, $d, $r, $place]) {
            $rows[] = [
                'group' => 'member',
                'name' => ['uz' => $uz, 'ru' => $ru, 'en' => $en],
                'degree' => $degree($d, $r),
                'affiliation' => collect($labels)->map(fn ($l) => $l['place'][$place])->all(),
            ];
        }

        return $rows;
    }
}
