<?php

namespace Database\Seeders;

use App\Models\About;
use App\Support\UzbekAlphabet;
use Illuminate\Database\Seeder;

/**
 * Statik sahifalar ("Jurnal haqida", "Tahririyat a'zolari", "Maqola talablari", "Tahririyat nizomi")
 * kontentini 3 tilda yozadi. Oʻzbekcha — yangi alifboda (ō, ğ, ş, ç), UzbekAlphabet orqali.
 *
 * Ishga tushirish: php artisan db:seed --class=AboutTranslationsSeeder
 * Diqqat: mavjud matnlarni (uchala tilda) shu fayldagi matn bilan almashtiradi.
 */
class AboutTranslationsSeeder extends Seeder
{
    public function run(): void
    {
        foreach ($this->pages() as $type => $page) {
            $about = About::firstOrNew(['type' => $type]);
            $content = array_map(fn ($html) => $this->flatten($html), $page['content']);

            // Oʻzbekcha — yangi alifboda (ō, ğ, ş, ç)
            $page['name']['uz'] = UzbekAlphabet::toNew($page['name']['uz']);
            $content['uz'] = UzbekAlphabet::toNew($content['uz']);

            $about->setTranslations('name', $page['name']);
            $about->setTranslations('content', $content);
            $about->save();
        }
    }

    /**
     * Saytda typography plugini yoʻq: sarlavha va roʻyxatlarni mavjud kontent uslubiga
     * (qalin paragraf, "1." va "•" bilan boshlanuvchi qatorlar) oʻtkazamiz.
     */
    private function flatten(string $html): string
    {
        $html = preg_replace('~<h3>(.*?)</h3>~s', '<p><strong>$1</strong></p>', $html);

        $html = preg_replace_callback('~<ol>(.*?)</ol>~s', function ($m) {
            $i = 0;

            return preg_replace_callback('~<li>(.*?)</li>~s', function ($li) use (&$i) {
                $i++;

                return "<p>{$i}. {$li[1]}</p>";
            }, trim($m[1]));
        }, $html);

        $html = preg_replace_callback('~<ul>(.*?)</ul>~s',
            fn ($m) => preg_replace('~<li>(.*?)</li>~s', '<p>•&nbsp;$1</p>', trim($m[1])), $html);

        return trim($html);
    }

    private function pages(): array
    {
        return [
            'Jurnal haqida' => [
                'name' => [
                    'uz' => 'Jurnal haqida',
                    'ru' => 'О журнале',
                    'en' => 'About the journal',
                ],
                'content' => [
                    'uz' => $this->aboutUz(),
                    'ru' => $this->aboutRu(),
                    'en' => $this->aboutEn(),
                ],
            ],
            "Tahririyat a'zolari" => [
                'name' => [
                    'uz' => 'Tahririyat aʼzolari',
                    'ru' => 'Редакционная коллегия',
                    'en' => 'Editorial board',
                ],
                'content' => [
                    'uz' => $this->boardUz(),
                    'ru' => $this->boardRu(),
                    'en' => $this->boardEn(),
                ],
            ],
            'Maqola talablari' => [
                'name' => [
                    'uz' => 'Maqola talablari',
                    'ru' => 'Требования к статьям',
                    'en' => 'Author guidelines',
                ],
                'content' => [
                    'uz' => $this->requirementsUz(),
                    'ru' => $this->requirementsRu(),
                    'en' => $this->requirementsEn(),
                ],
            ],
            'Tahririyat nizomi' => [
                'name' => [
                    'uz' => 'Tahririyat nizomi',
                    'ru' => 'Положение о редакции',
                    'en' => 'Editorial policy',
                ],
                'content' => [
                    'uz' => $this->statueUz(),
                    'ru' => $this->statueRu(),
                    'en' => $this->statueEn(),
                ],
            ],
        ];
    }


    /* ------------------------------------------------------------------ */
    /* Jurnal haqida                                                       */
    /* ------------------------------------------------------------------ */

    /*
     * Format: kirish paragraflari + "<strong>Nomi:</strong> qiymat" qatorlari.
     * Sayt qatorlarni kartalarga ajratadi: qisqa qiymat — faktlar, uzun — eʼtirof kartasi,
     * ";" bilan ajratilgani — ixtisosliklar roʻyxati.
     */
    private function aboutUz(): string
    {
        return <<<'HTML'
<p>“Buxgalteriya hisobi va moliyaviy iqtisod jurnali” (Journal of Accounting and Financial Economics) — buxgalteriya hisobi, audit, moliya va iqtisodiyot sohasidagi ilmiy tadqiqotlarni chop etuvchi elektron ilmiy jurnal.</p>
<p>Jurnal oʻzbek, rus va ingliz tillarida maqolalar qabul qiladi va har oy yangi son eʼlon qiladi. Barcha maqolalar xalqaro andozalar asosida tahririyat tomonidan koʻrib chiqiladi.</p>
<p><strong>Davriyligi:</strong> har oy (yiliga 12 ta son)</p>
<p><strong>Tillar:</strong> oʻzbek, rus, ingliz</p>
<p><strong>ISSN:</strong> 3093-8813</p>
<p><strong>Guvohnoma:</strong> № 614192</p>
<p><strong>OAK eʼtirofi:</strong> Oʻzbekiston Respublikasi Oliy attestatsiya komissiyasi Rayosatining 2026-yil 24-sentabrdagi 390/6-son qaroriga asosan jurnal iqtisodiyot fanlari boʻyicha dissertatsiyalarning asosiy ilmiy natijalarini chop etish tavsiya etilgan milliy ilmiy nashrlar roʻyxatiga rasman kiritildi.</p>
<p><strong>Roʻyxatdan oʻtgan:</strong> Ilmiy jurnal Oʻzbekiston Respublikasi Prezidenti Administratsiyasi huzuridagi Axborot va ommaviy kommunikatsiyalar agentligining 614192-sonli guvohnomasiga ega.</p>
<p><strong>Ixtisosliklar:</strong> 08.00.01 – Iqtisodiyot nazariyasi; 08.00.03 – Sanoat iqtisodiyoti; 08.00.04 – Qishloq xoʻjaligi iqtisodiyoti; 08.00.05 – Xizmat koʻrsatish tarmoqlari iqtisodiyoti; 08.00.06 – Ekonometrika va statistika; 08.00.07 – Moliya, pul muomalasi va kredit; 08.00.08 – Buxgalteriya hisobi, iqtisodiy tahlil va audit; 08.00.10 – Demografiya. Mehnat iqtisodiyoti; 08.00.11 – Marketing; 08.00.13 – Menejment; 08.00.14 – Iqtisodiyotda axborot tizimlari va texnologiyalari; 08.00.15 – Tadbirkorlik va kichik biznes iqtisodiyoti; 08.00.16 – Raqamli iqtisodiyot va xalqaro raqamli integratsiya</p>
HTML;
    }

    private function aboutRu(): string
    {
        return <<<'HTML'
<p>«Журнал бухгалтерского учёта и финансовой экономики» (Journal of Accounting and Financial Economics) — электронный научный журнал, публикующий исследования в области бухгалтерского учёта, аудита, финансов и экономики.</p>
<p>Журнал принимает статьи на узбекском, русском и английском языках и выпускает новый номер ежемесячно. Все статьи рассматриваются редакцией в соответствии с международными стандартами.</p>
<p><strong>Периодичность:</strong> ежемесячно (12 выпусков в год)</p>
<p><strong>Языки:</strong> узбекский, русский, английский</p>
<p><strong>ISSN:</strong> 3093-8813</p>
<p><strong>Свидетельство:</strong> № 614192</p>
<p><strong>Признание ВАК:</strong> На основании постановления Президиума Высшей аттестационной комиссии Республики Узбекистан № 390/6 от 24 сентября 2026 года журнал официально включён в перечень национальных научных изданий, рекомендованных для публикации основных научных результатов диссертаций по экономическим наукам.</p>
<p><strong>Регистрация:</strong> Научный журнал имеет свидетельство № 614192 Агентства информации и массовых коммуникаций при Администрации Президента Республики Узбекистан.</p>
<p><strong>Специальности:</strong> 08.00.01 – Экономическая теория; 08.00.03 – Экономика промышленности; 08.00.04 – Экономика сельского хозяйства; 08.00.05 – Экономика сферы услуг; 08.00.06 – Эконометрика и статистика; 08.00.07 – Финансы, денежное обращение и кредит; 08.00.08 – Бухгалтерский учёт, экономический анализ и аудит; 08.00.10 – Демография. Экономика труда; 08.00.11 – Маркетинг; 08.00.13 – Менеджмент; 08.00.14 – Информационные системы и технологии в экономике; 08.00.15 – Экономика предпринимательства и малого бизнеса; 08.00.16 – Цифровая экономика и международная цифровая интеграция</p>
HTML;
    }

    private function aboutEn(): string
    {
        return <<<'HTML'
<p>The Journal of Accounting and Financial Economics is an electronic scientific journal publishing research in accounting, auditing, finance and economics.</p>
<p>The journal accepts articles in Uzbek, Russian and English and publishes a new issue every month. All submissions are reviewed by the editorial office in line with international standards.</p>
<p><strong>Frequency:</strong> monthly (12 issues per year)</p>
<p><strong>Languages:</strong> Uzbek, Russian, English</p>
<p><strong>ISSN:</strong> 3093-8813</p>
<p><strong>Certificate:</strong> No. 614192</p>
<p><strong>HAC recognition:</strong> By Resolution No. 390/6 of the Presidium of the Higher Attestation Commission of the Republic of Uzbekistan dated 24 September 2026, the journal has been officially included in the list of national scientific publications recommended for publishing the main results of dissertations in economic sciences.</p>
<p><strong>Registration:</strong> The journal holds Certificate No. 614192 issued by the Agency of Information and Mass Communications under the Administration of the President of the Republic of Uzbekistan.</p>
<p><strong>Fields:</strong> 08.00.01 – Economic theory; 08.00.03 – Industrial economics; 08.00.04 – Agricultural economics; 08.00.05 – Economics of the service sector; 08.00.06 – Econometrics and statistics; 08.00.07 – Finance, money circulation and credit; 08.00.08 – Accounting, economic analysis and audit; 08.00.10 – Demography. Labour economics; 08.00.11 – Marketing; 08.00.13 – Management; 08.00.14 – Information systems and technologies in economics; 08.00.15 – Economics of entrepreneurship and small business; 08.00.16 – Digital economy and international digital integration</p>
HTML;
    }

    /* ------------------------------------------------------------------ */
    /* Tahririyat a'zolari                                                 */
    /* ------------------------------------------------------------------ */

    /**
     * Har bir aʼzo: [uz, ru, en]. Unvon kodlari: dsc = i.f.d., cand = i.f.n., phd = PhD;
     * rank: prof = professor, doc = dotsent, doc_acting = dotsent v.b.
     */
    /** Tahririyat aʼzolari — jurnal 2026-yil 13-son (noyabr) muqovasidagi roʻyxat tartibida */
    public function members(): array
    {
        return [
            ['Pardayev Mamayunus Qarshiboyevich', 'Пардаев Мамаюнус Каршибаевич', 'Pardaev Mamayunus Karshibaevich', 'dsc', 'prof', 'sam'],
            ['Tashnazarov Samiddin Nizamovich', 'Ташназаров Самиддин Низамович', 'Tashnazarov Samiddin Nizamovich', 'dsc', 'prof', 'sam'],
            ['Aliqulov Abdimoʻmin Ismatovich', 'Аликулов Абдимумин Исматович', 'Alikulov Abdimumin Ismatovich', 'dsc', 'prof', 'sam'],
            ['Kurbanov Ziyat Niyazovich', 'Курбанов Зият Ниязович', 'Kurbanov Ziyat Niyazovich', 'dsc', 'prof', 'tash'],
            ['Bodrova Tatyana Vasilyevna', 'Бодрова Татьяна Васильевна', 'Bodrova Tatyana Vasilyevna', 'dsc', 'prof', 'coop'],
            ['Zubareva Yelena Vasilyevna', 'Зубарева Елена Васильевна', 'Zubareva Elena Vasilyevna', 'dsc', 'prof', 'mil'],
            ['Xalikova Lola Nazarovna', 'Халикова Лола Назаровна', 'Khalikova Lola Nazarovna', 'dsc', 'prof', 'sam'],
            ['Zaynalov Jahongir Rasulovich', 'Зайналов Жахонгир Расулович', 'Zaynalov Jakhongir Rasulovich', 'dsc', 'prof', 'sam'],
            ['Alimova Mashxura Toirxonovna', 'Алимова Машхура Тоирхоновна', 'Alimova Mashkhura Toirkhonovna', 'dsc', 'prof', 'sam'],
            ['Maxmudov Azamat Normurodovich', 'Махмудов Азамат Нормуродович', 'Makhmudov Azamat Normurodovich', 'dsc', 'prof', 'tash'],
            ['Boronov Bobur Farxodovich', 'Боронов Бобур Фарходович', 'Boronov Bobur Farkhodovich', 'dsc', 'prof', 'sam'],
            ['Sharipov Toʻlqin Sayidaxmedovich', 'Шарипов Тулкин Сайидахмедович', 'Sharipov Tulkin Sayidakhmedovich', 'cand', 'prof', 'sam'],
            ['Shadiyeva Gulnora Mardiyevna', 'Шадиева Гульнора Мардиевна', 'Shadieva Gulnora Mardievna', 'dsc', 'prof', 'sam'],
            ['Xudoyberdiyev Neʼmat Umarovich', 'Худойбердиев Неъмат Умарович', 'Khudoyberdiev Nemat Umarovich', 'cand', 'doc', 'sam'],
            ['Abdusaidov Sanjar Jaloliddin oʻgʻli', 'Абдусаидов Санжар Жалолиддин угли', 'Abdusaidov Sanjar Jaloliddin ugli', 'phd', 'doc_acting', 'sam'],
            ['Esonov Oybek Madatovich', 'Эсонов Ойбек Мадатович', 'Esonov Oybek Madatovich', 'phd', 'doc_acting', 'sam'],
            ['Raxmanova Yulduz Sharafitdinovna', 'Рахманова Юлдуз Шарафитдиновна', 'Rakhmanova Yulduz Sharafitdinovna', 'phd', 'doc_acting', 'sam'],
            ['Kurbanova Raxima Jamshedovna', 'Курбанова Рахима Жамшедовна', 'Kurbanova Rakhima Jamshedovna', 'phd', 'doc', 'sam'],
            ['Urazov Sadulla Shodiyevich', 'Уразов Садулла Шодиевич', 'Urazov Sadulla Shodievich', 'phd', 'doc', 'sam'],
            ['Matkerimova Ankara', 'Маткеримова Анкара', 'Matkerimova Ankara', 'dsc', 'prof', 'kg'],
            ['Artikov Zokir Sayfiddinovich', 'Артиков Зокир Сайфиддинович', 'Artikov Zokir Sayfiddinovich', 'phd', 'doc', 'sam'],
            ['Ergashev Xudoynazar Xabibullayevich', 'Эргашев Худойназар Хабибуллаевич', 'Ergashev Khudoynazar Khabibullaevich', 'cand', 'doc', 'sam'],
            ['Ibragimov Mansur Mardonovich', 'Ибрагимов Мансур Мардонович', 'Ibragimov Mansur Mardonovich', 'cand', 'doc', 'sam'],
            ['Yahyoxonov Niyozxoʻja Bahroil oʻgʻli', 'Яхёхонов Ниёзхужа Бахроил угли', 'Yakhyokhonov Niyozkhuja Bakhroil ugli', 'phd', 'doc', 'sam'],
            ['Boyjigitov Sanjar Komiljon oʻgʻli', 'Бойжигитов Санжар Комилжон угли', 'Boyjigitov Sanjar Komiljon ugli', 'phd', 'doc', 'sam'],
            ['Yahyoyev Toʻlqin Ismatullayevich', 'Яхёев Тулкин Исматуллаевич', 'Yakhyoev Tulkin Ismatullaevich', 'phd', 'doc_acting', 'sam'],
            ['Allayorov Hamdam Iris oʻgʻli', 'Аллаёров Хамдам Ирис угли', 'Allayorov Khamdam Iris ugli', 'phd', 'doc_acting', 'sam'],
            ['Kuziyev Zafar Boltayevich', 'Кузиев Зафар Болтаевич', 'Kuziev Zafar Boltaevich', 'phd', 'doc_acting', 'sam'],
            ['Xolmamatov Diyor Xaqberdiyevich', 'Холмаматов Диёр Хакбердиевич', 'Kholmamatov Diyor Khakberdievich', 'phd', 'prof', 'sam'],
            ['Mardonov Mamed Shavkatovich', 'Мардонов Мамед Шавкатович', 'Mardonov Mamed Shavkatovich', 'phd', 'doc', 'sam'],
            ['Bektemirov Abduxamid Abdumalikovich', 'Бектемиров Абдухамид Абдумаликович', 'Bektemirov Abdukhamid Abdumalikovich', 'dsc', 'doc', 'sam'],
            ['Yusupova Farizabonu Zarifovna', 'Юсупова Фаризабону Зарифовна', 'Yusupova Farizabonu Zarifovna', 'phd', 'doc_acting', 'sam'],
            ['Abdusaidov Akmal Abduvaliyevich', 'Абдусаидов Акмал Абдувалиевич', 'Abdusaidov Akmal Abduvalievich', 'phd', 'doc', 'sam'],
            ['Narkulova Shaxnoza Shakarbekovna', 'Наркулова Шахноза Шакарбековна', 'Narkulova Shakhnoza Shakarbekovna', 'phd', 'doc_acting', 'sam'],
            ['Mardonova Dilrabo Shirinboyevna', 'Мардонова Дилрабо Ширинбоевна', 'Mardonova Dilrabo Shirinboevna', 'phd', 'doc_acting', 'sam'],
            ['Usmonova Dilfuza Ilxomovna', 'Усмонова Дилфуза Илхомовна', 'Usmonova Dilfuza Ilkhomovna', 'phd', 'doc', 'sam'],
            ['Pashaxodjayeva Dildora Djabborxonovna', 'Пашаходжаева Дилдора Джабборхоновна', 'Pashakhodjaeva Dildora Djabborkhonovna', 'phd', 'doc', 'sam'],
        ];
    }

    public function boardLabels(): array
    {
        return [
            'uz' => [
                'degree' => ['dsc' => 'i.f.d.', 'cand' => 'i.f.n.', 'phd' => 'PhD'],
                'rank' => ['prof' => 'professor', 'doc' => 'dotsent', 'doc_acting' => 'dotsent v.b.'],
                'place' => [
                    'sam' => 'Samarqand', 'tash' => 'Toshkent', 'qash' => 'Qashqadaryo',
                    'coop' => 'Rossiya kooperatsiya universiteti',
                    'mil' => 'Rossiya Federatsiyasi Mudofaa vazirligi Harbiy universiteti',
                    'kg' => 'K.Sh. Toktomamatov nomidagi Xalqaro universitet, Qirgʻiziston',
                ],
            ],
            'ru' => [
                'degree' => ['dsc' => 'д.э.н.', 'cand' => 'к.э.н.', 'phd' => 'PhD'],
                'rank' => ['prof' => 'профессор', 'doc' => 'доцент', 'doc_acting' => 'и.о. доцента'],
                'place' => [
                    'sam' => 'Самарканд', 'tash' => 'Ташкент', 'qash' => 'Кашкадарья',
                    'coop' => 'Российский университет кооперации',
                    'mil' => 'Военный университет Министерства обороны Российской Федерации',
                    'kg' => 'Международный университет им. К.Ш. Токтомаматова, Кыргызстан',
                ],
            ],
            'en' => [
                'degree' => ['dsc' => 'DSc (Econ.)', 'cand' => 'PhD (Econ.)', 'phd' => 'PhD'],
                'rank' => ['prof' => 'Professor', 'doc' => 'Associate Professor', 'doc_acting' => 'Acting Associate Professor'],
                'place' => [
                    'sam' => 'Samarkand', 'tash' => 'Tashkent', 'qash' => 'Kashkadarya',
                    'coop' => 'Russian University of Cooperation',
                    'mil' => 'Military University of the Ministry of Defence of the Russian Federation',
                    'kg' => 'K.Sh. Toktomamatov International University, Kyrgyzstan',
                ],
            ],
        ];
    }

    private function board(string $locale, array $t): string
    {
        $index = ['uz' => 0, 'ru' => 1, 'en' => 2][$locale];
        $labels = $this->boardLabels()[$locale];

        $list = collect($this->members())->map(function ($m) use ($index, $labels) {
            [$degree, $rank, $place] = array_slice($m, 3);

            return "<li>{$m[$index]} — {$labels['degree'][$degree]}, {$labels['rank'][$rank]} ({$labels['place'][$place]})</li>";
        })->implode("\n");

        return <<<HTML
<p><strong>{$t['journal']}</strong></p>
<p>{$t['type']}</p>
<h3>{$t['chair']}</h3>
<p>{$t['chairName']}</p>
<h3>{$t['editor']}</h3>
<p>{$t['editorName']}</p>
<h3>{$t['deputy']}</h3>
<p>{$t['deputyName']}</p>
<h3>{$t['secretary']}</h3>
<p>{$t['secretaryName']}</p>
<h3>{$t['webmaster']}</h3>
<p>{$t['webmasterName']}</p>
<h3>{$t['members']}</h3>
<ol>
{$list}
</ol>
HTML;
    }

    private function boardUz(): string
    {
        return $this->board('uz', [
            'journal' => 'BUXGALTERIYA HISOBI VA MOLIYAVIY IQTISOD JURNALI',
            'type' => 'Elektron ilmiy jurnal',
            'chair' => 'Tahrir kengashi raisi',
            'chairName' => 'Poʻlatov Muxiddin Egamberdiyevich — i.f.d., professor',
            'editor' => 'Bosh muharrir',
            'editorName' => 'Urazov Komil Baxromovich — i.f.d., professor',
            'deputy' => 'Bosh muharrir oʻrinbosari',
            'deputyName' => 'Shirinov Ulugʻbek Abdulazizovich — PhD, dotsent',
            'secretary' => 'Masʼul kotib',
            'secretaryName' => 'Poʻlatov Xudoyberdi Oʻktamovich — PhD, dotsent',
            'webmaster' => 'Veb-administrator',
            'webmasterName' => 'Karvonov Abbos Rustam oʻgʻli',
            'members' => 'Tahririyat hayʼati va jamoatchilik kengashi aʼzolari',
        ]);
    }

    private function boardRu(): string
    {
        return $this->board('ru', [
            'journal' => 'ЖУРНАЛ БУХГАЛТЕРСКОГО УЧЁТА И ФИНАНСОВОЙ ЭКОНОМИКИ',
            'type' => 'Электронный научный журнал',
            'chair' => 'Председатель редакционного совета',
            'chairName' => 'Пулатов Мухиддин Эгамбердиевич — д.э.н., профессор',
            'editor' => 'Главный редактор',
            'editorName' => 'Уразов Комил Бахромович — д.э.н., профессор',
            'deputy' => 'Заместитель главного редактора',
            'deputyName' => 'Ширинов Улугбек Абдулазизович — PhD, доцент',
            'secretary' => 'Ответственный секретарь',
            'secretaryName' => 'Пулатов Худойберди Уктамович — PhD, доцент',
            'webmaster' => 'Веб-администратор',
            'webmasterName' => 'Карвонов Аббос Рустам угли',
            'members' => 'Члены редакционной коллегии и общественного совета',
        ]);
    }

    private function boardEn(): string
    {
        return $this->board('en', [
            'journal' => 'JOURNAL OF ACCOUNTING AND FINANCIAL ECONOMICS',
            'type' => 'Electronic scientific journal',
            'chair' => 'Chairman of the Editorial Board',
            'chairName' => 'Pulatov Mukhiddin Egamberdievich — DSc (Econ.), Professor',
            'editor' => 'Editor-in-Chief',
            'editorName' => 'Urazov Komil Bakhromovich — DSc (Econ.), Professor',
            'deputy' => 'Deputy Editor-in-Chief',
            'deputyName' => 'Shirinov Ulugbek Abdulazizovich — PhD, Associate Professor',
            'secretary' => 'Executive Secretary',
            'secretaryName' => 'Pulatov Khudoyberdi Uktamovich — PhD, Associate Professor',
            'webmaster' => 'Webmaster',
            'webmasterName' => 'Karvonov Abbos Rustam ugli',
            'members' => 'Members of the Editorial Board and Public Council',
        ]);
    }

    /* ------------------------------------------------------------------ */
    /* Maqola talablari                                                    */
    /* ------------------------------------------------------------------ */

    private function requirementsUz(): string
    {
        return <<<'HTML'
<p style="text-align: center"><strong>HURMATLI PROFESSOR-OʻQITUVCHILAR VA TADQIQOTCHILAR!</strong></p>
<p>“Buxgalteriya hisobi va moliyaviy iqtisod jurnali” elektron ilmiy-ommabop jurnali maqolalarni elektron shaklda qabul qiladi.</p>
<p>Maqolalarni <a href="https://t.me/xudoy_PhD_2023" target="_blank" rel="noopener">https://t.me/xudoy_PhD_2023</a> manzili orqali yuborishingiz mumkin. Tel.: +998 93 727-95-55.</p>
<p>Jurnalga taqdim etiladigan ilmiy maqolalarga qoʻyiladigan asosiy talablar bu boradagi jahon andozalari hamda Oʻzbekistonda amal qilayotgan PhD tadqiqotlari tizimidagi andozalardan kelib chiqadi.</p>
<p>Jurnal bunday yuqori talablar oʻrnatish orqali mualliflarga xalqaro andozalarga bosqichma-bosqich moslashib borishda yaqindan koʻmak berish vazifasini bajaradi.</p>
<p>Qoʻshimcha savollar, talab va takliflar boʻyicha tahririyatning elektron manzili yoki koʻrsatilgan telefon raqami orqali murojaat etish mumkin.</p>
<p><strong>1.</strong> Muallif taqdim etayotgan ilmiy maqola jurnalning “Jurnal kategoriyalari” ruknida keltirilgan yoʻnalishlardan biriga mos kelishi lozim.</p>
<p><strong>2.</strong> Maqolalar empirik tadqiqot, keys-stadi, adabiyotlar tahlili va sharh, meta-tahlil, nazariya, amaliyot, uslubiyot, professional ilmiy taqriz va boshqa koʻrinishda boʻlishi mumkin.</p>
<p><strong>3.</strong> Maqola xalqaro andozalar talabi doirasida quyidagi aniq qismlarga ega boʻlishi lozim:</p>
<h3>Maqola mavzusi (Title)</h3>
<p>Maqola mavzusi imkon qadar qisqa va loʻnda shakllantirilib, maqolaning tadqiqot yoʻnalishini aniq ifodalashi lozim.</p>
<h3>Muallif toʻgʻrisida maʼlumot (Author information)</h3>
<p>Ushbu qismda muallifning familiyasi, ismi va otasining ismi, ish joyi va lavozimi, ilmiy darajasi va unvoni, elektron pochta manzili hamda telefon raqami keltiriladi.</p>
<h3>Annotatsiya (Abstract)</h3>
<p>Annotatsiya koʻpi bilan 50 soʻzdan iborat boʻlib, maqolaning umumiy mazmunini qisqacha yoritadi. Unda tadqiqot muammosi va uning dolzarbligi, qoʻllanilgan metodologiya, tadqiqot natijalari hamda muallifning ilmiy va amaliy hissasi qisqacha bayon etiladi. Annotatsiya oʻzbek, rus va ingliz tillarida taqdim etilishi shart.</p>
<h3>Tayanch soʻzlar (Keywords)</h3>
<p>Tayanch soʻzlar maqola mazmuni va maqsadini eng qisqa shaklda ochib beruvchi kalit soʻzlardir. Maqola scholar.google.com yoki google.com qidiruv tizimida oson va birinchi sahifalarda topilishi uchun har bir tayanch soʻzni asosiy matnda oʻrtacha 5–10 marta takrorlash tavsiya etiladi. Tayanch soʻzlar oʻzbek, rus va ingliz tillarida taqdim etilishi kerak.</p>
<h3>Kirish (Introduction)</h3>
<p>Kirish qismida tadqiqot muammosi, uning maqsad va vazifalari yoritiladi. Bu qism mavzuning tanlanish sababi, dolzarbligi va ilmiy ahamiyatini tushuntiradi, tadqiqot obyektini qisqacha tavsiflaydi hamda keyingi qismlar mazmunini qisqacha izohlaydi.</p>
<h3>Mavzuga oid adabiyotlar tahlili (Literature review)</h3>
<p>Bu qism muallifning tadqiq etilayotgan muammo boʻyicha bilim va tasavvurga ega ekanini namoyon etadi. Adabiyotlar tahlili mavjud ilmiy bilimlar doirasini baholash va shu asosda oʻziga xos xarita yaratishni anglatadi, mavzu boʻyicha bilimlarni boyitadi va tadqiqot savollarini aniqlashtirishga yordam beradi. Har qanday tadqiqot shu sohada avval yaratilgan bilimlar negiziga quriladi. Tahlil asosan sohadagi eng yangi jurnal maqolalari va boshqa manbalar asosida amalga oshiriladi (mavzuga oid maqolalarni kalit soʻzlar yordamida www.scholar.google.com tizimidan topish mumkin).</p>
<h3>Tadqiqot metodologiyasi (Research methodology)</h3>
<p>Metodologiya tadqiqotning eng muhim qismlaridan biri boʻlib, tadqiqot yoʻli va natijaga olib boruvchi umumiy xaritani ifodalaydi. U tadqiqot falsafasi va yondashuvini (deduktiv yoki induktiv) belgilash, tadqiqot dizaynini tuzish, zarur maʼlumotlarni olish yoʻllari va tadqiqot etikasini aniqlash, tanlanma (sampling), birlamchi yoki ikkilamchi manbalardan foydalanish hamda tadqiqot strategiyasini (kuzatish, eksperiment, keys-stadi, soʻrovnoma, etnografik yoki arxiv tadqiqoti va h.k.) tanlash boʻyicha asosli qarorlarni oʻz ichiga oladi. Metodologiyaning mukammalligi tanlangan yoʻlning ishonchliligi (reliability) va aniqligini (validity) asoslash orqali namoyon boʻladi.</p>
<h3>Tahlil va natijalar (Analysis and results)</h3>
<p>Bu qismda metodologiyada belgilangan usullar (matematik modellar va boshqalar) yordamida yigʻilgan maʼlumotlar tahlil qilinadi. Bunda faqat tahlil natijalari keltiriladi; ularni muhokama qilish keyingi qismning vazifasidir.</p>
<h3>Natijalar muhokamasi (Discussion)</h3>
<p>Tahlil natijalari adabiyotlar tahlili xulosalari bilan taqqoslanadi va muallifning shaxsiy fikrlari orqali muhokama qilinadi. Qisqasi, bu qism tadqiqot natijalarini izohlaydi.</p>
<h3>Xulosa va takliflar (Conclusion / Recommendations)</h3>
<p>Tadqiqot maqsad va vazifalariga erishilgani, tadqiqot savollariga javob topilgani, asosiy natijalar boʻyicha umumiy xulosalar, takliflar hamda kelgusidagi tadqiqot yoʻnalishlari ushbu qismning asosini tashkil etadi.</p>
<h3>Foydalanilgan adabiyotlar roʻyxati (References)</h3>
<p>Bu qismda tadqiqotda foydalanilgan barcha manbalar alifbo tartibida Garvard uslubida keltiriladi:</p>
<ul>
<li>mualliflarning familiyasi va ismi, (yili), kitob nomi, nashr joyi (Rossiya, Oʻzbekiston va h.k.), nashriyot nomi;</li>
<li>mualliflarning familiyasi va ismi, (yili), maqola nomi, jurnal nomi, nashri, soni, betlari.</li>
</ul>
<p>Yuqoridagilarga qoʻshimcha ravishda muallif ixtiyoriga koʻra ilovalar (Appendix) va tashakkurnoma (Acknowledgement) ham kiritilishi mumkin.</p>
<p><strong>4.</strong> Maqola matni “Times New Roman” shriftida, 14 kegelda, qatorlar oraligʻi 1 interval boʻlishi tavsiya etiladi. Sahifaning barcha tomonlaridan (oʻng, chap, yuqori va quyi) 2 sm joy qoldiriladi. Maqola hajmi cheklanmagan, biroq 4–6 betdan kam boʻlmasligi tavsiya etiladi. Foydalanilgan adabiyotlar kamida 10–15 manbadan iborat boʻlishi maqola sifatining muhim shartidir.</p>
<p><strong>5.</strong> Jadval nomlari jadvalning yuqorisida, chizma va rasm nomlari esa ularning ostida beriladi. Zarur oʻrinlarda jadval, chizma va rasmlardan foydalanish maqola sifatini oshiradi.</p>
<p><strong>6.</strong> Jadval, chizma va rasmlarning manbasi oʻsha betning pastida izoh (snoska) shaklida Garvard uslubida koʻrsatilishi kerak.</p>
<p><strong>7.</strong> Matn ichidagi havolalar Garvard uslubi (Harvard style) talablari asosida quyidagicha beriladi:</p>
<ul>
<li>bitta muallif: (Familiya, yil) — masalan, (Ahmedov, 2024);</li>
<li>ikki muallif: (Familiya va Familiya, yil) — masalan, (Ahmedov va Sobirov, 2024);</li>
<li>ikkitadan ortiq muallif: (Familiya va boshq., yil) — masalan, (Ahmedov va boshq., 2019);</li>
<li>bir nechta manba: (Familiya, yil; Familiya, yil…) alifbo tartibida — masalan, (Ahmedov, 2024; Sobirov, 2024).</li>
</ul>
<p><strong>8.</strong> Maqolalar oʻzbek, rus yoki ingliz tilida taqdim etilishi mumkin.</p>
<p>Yuqoridagi talablarga javob bermaydigan maqolalar tahririyat tomonidan koʻrib chiqilmaydi.</p>
<p style="text-align: right"><strong>Jurnal tahririyati</strong></p>
HTML;
    }

    private function requirementsRu(): string
    {
        return <<<'HTML'
<p style="text-align: center"><strong>УВАЖАЕМЫЕ ПРЕПОДАВАТЕЛИ И ИССЛЕДОВАТЕЛИ!</strong></p>
<p>Электронный научно-популярный «Журнал бухгалтерского учёта и финансовой экономики» принимает статьи в электронном виде.</p>
<p>Статьи можно отправить по адресу <a href="https://t.me/xudoy_PhD_2023" target="_blank" rel="noopener">https://t.me/xudoy_PhD_2023</a>. Тел.: +998 93 727-95-55.</p>
<p>Основные требования к научным статьям основаны на мировых стандартах, а также на стандартах системы PhD-исследований, действующей в Узбекистане.</p>
<p>Устанавливая высокие требования, журнал помогает авторам постепенно адаптироваться к международным стандартам.</p>
<p>С дополнительными вопросами, пожеланиями и предложениями можно обращаться по электронному адресу редакции или по указанному телефону.</p>
<p><strong>1.</strong> Представляемая статья должна соответствовать одному из направлений, указанных в разделе «Категории журнала».</p>
<p><strong>2.</strong> Статьи могут представлять собой эмпирическое исследование, кейс-стади, обзор литературы, мета-анализ, теоретическую, практическую или методологическую работу, профессиональную научную рецензию и т.д.</p>
<p><strong>3.</strong> В соответствии с международными стандартами статья должна содержать следующие разделы:</p>
<h3>Название статьи (Title)</h3>
<p>Название должно быть по возможности кратким и ёмким и чётко отражать направление исследования.</p>
<h3>Сведения об авторе (Author information)</h3>
<p>Указываются фамилия, имя и отчество автора, место работы и должность, учёная степень и звание, адрес электронной почты и номер телефона.</p>
<h3>Аннотация (Abstract)</h3>
<p>Аннотация объёмом не более 50 слов кратко раскрывает содержание статьи: проблему исследования и её актуальность, применённую методологию, полученные результаты, научный и практический вклад автора. Аннотация предоставляется на узбекском, русском и английском языках.</p>
<h3>Ключевые слова (Keywords)</h3>
<p>Ключевые слова кратко раскрывают содержание и цель статьи. Чтобы статья легко находилась на первых страницах scholar.google.com или google.com, рекомендуется повторять каждое ключевое слово в основном тексте в среднем 5–10 раз. Ключевые слова предоставляются на узбекском, русском и английском языках.</p>
<h3>Введение (Introduction)</h3>
<p>Во введении раскрываются проблема исследования, его цель и задачи, обосновываются выбор темы, её актуальность и научная значимость, кратко описывается объект исследования и содержание последующих разделов.</p>
<h3>Обзор литературы (Literature review)</h3>
<p>Этот раздел показывает знания и представления автора об исследуемой проблеме. Обзор литературы оценивает существующее поле научных знаний и формирует своего рода карту темы, углубляет знания и помогает уточнить исследовательские вопросы. Любое исследование строится на ранее накопленных знаниях. Обзор проводится преимущественно по новейшим журнальным статьям и другим источникам (статьи по теме можно найти по ключевым словам в www.scholar.google.com).</p>
<h3>Методология исследования (Research methodology)</h3>
<p>Методология — один из важнейших разделов статьи: это общая карта исследования, его путь к результату. Она включает определение философии и подхода исследования (дедуктивного или индуктивного), разработку дизайна исследования, способы получения необходимой информации и этические нормы, выборку (sampling), использование первичных или вторичных источников, выбор стратегии (наблюдение, эксперимент, кейс-стади, анкетирование, этнографическое или архивное исследование и т.д.). Качество методологии подтверждается обоснованием надёжности (reliability) и достоверности (validity) выбранного пути.</p>
<h3>Анализ и результаты (Analysis and results)</h3>
<p>В этом разделе собранные данные анализируются методами, определёнными в методологии (математические модели и др.). Приводятся только результаты анализа; их обсуждение — задача следующего раздела.</p>
<h3>Обсуждение (Discussion)</h3>
<p>Результаты анализа сопоставляются с выводами обзора литературы и обсуждаются с позиций автора. Иными словами, раздел интерпретирует результаты исследования.</p>
<h3>Выводы и рекомендации (Conclusion / Recommendations)</h3>
<p>Основу раздела составляют достижение цели и задач исследования, ответы на исследовательские вопросы, общие выводы по основным результатам, рекомендации и направления будущих исследований.</p>
<h3>Список литературы (References)</h3>
<p>Все использованные источники приводятся в алфавитном порядке в Гарвардском стиле:</p>
<ul>
<li>фамилия и имя авторов, (год), название книги, место издания (Россия, Узбекистан и т.д.), издательство;</li>
<li>фамилия и имя авторов, (год), название статьи, название журнала, выпуск, номер, страницы.</li>
</ul>
<p>По желанию автора могут быть добавлены приложения (Appendix) и благодарности (Acknowledgement).</p>
<p><strong>4.</strong> Рекомендуемое оформление: шрифт «Times New Roman», кегль 14, межстрочный интервал 1, поля со всех сторон — 2 см. Объём статьи не ограничен, но должен составлять не менее 4–6 страниц. Важное условие качества — не менее 10–15 источников в списке литературы.</p>
<p><strong>5.</strong> Названия таблиц размещаются над таблицами, названия рисунков и схем — под ними. Таблицы, схемы и рисунки в нужных местах повышают качество статьи.</p>
<p><strong>6.</strong> Источники таблиц, схем и рисунков указываются в сноске внизу страницы в Гарвардском стиле.</p>
<p><strong>7.</strong> Ссылки в тексте оформляются по Гарвардскому стилю (Harvard style):</p>
<ul>
<li>один автор: (Фамилия, год) — например, (Ахмедов, 2024);</li>
<li>два автора: (Фамилия и Фамилия, год) — например, (Ахмедов и Собиров, 2024);</li>
<li>более двух авторов: (Фамилия и др., год) — например, (Ахмедов и др., 2019);</li>
<li>несколько источников: (Фамилия, год; Фамилия, год…) в алфавитном порядке — например, (Ахмедов, 2024; Собиров, 2024).</li>
</ul>
<p><strong>8.</strong> Статьи принимаются на узбекском, русском или английском языке.</p>
<p>Статьи, не соответствующие указанным требованиям, редакцией не рассматриваются.</p>
<p style="text-align: right"><strong>Редакция журнала</strong></p>
HTML;
    }

    private function requirementsEn(): string
    {
        return <<<'HTML'
<p style="text-align: center"><strong>DEAR LECTURERS AND RESEARCHERS!</strong></p>
<p>The electronic popular-science “Journal of Accounting and Financial Economics” accepts manuscripts in electronic form.</p>
<p>Manuscripts can be sent via <a href="https://t.me/xudoy_PhD_2023" target="_blank" rel="noopener">https://t.me/xudoy_PhD_2023</a>. Phone: +998 93 727-95-55.</p>
<p>Our main requirements for research articles follow international standards as well as the standards of the PhD research system in Uzbekistan.</p>
<p>By setting high requirements, the journal helps its authors gradually adapt to international standards.</p>
<p>For further questions, requests and suggestions, please contact the editorial office by e-mail or by the phone number above.</p>
<p><strong>1.</strong> The submitted article must fall within one of the fields listed under “Journal categories”.</p>
<p><strong>2.</strong> Articles may be empirical studies, case studies, literature reviews, meta-analyses, theoretical, practical or methodological papers, professional scientific reviews, etc.</p>
<p><strong>3.</strong> In line with international standards, the article must contain the following sections:</p>
<h3>Title</h3>
<p>The title should be as short and concise as possible and clearly reflect the research focus.</p>
<h3>Author information</h3>
<p>Full name of the author, place of work and position, academic degree and title, e-mail address and phone number.</p>
<h3>Abstract</h3>
<p>The abstract (no more than 50 words) briefly summarises the article: the research problem and its relevance, the methodology used, the results, and the author's scientific and practical contribution. The abstract must be provided in Uzbek, Russian and English.</p>
<h3>Keywords</h3>
<p>Keywords briefly convey the content and purpose of the article. For the article to be found easily on the first pages of scholar.google.com or google.com, each keyword should appear in the main text about 5–10 times. Keywords must be provided in Uzbek, Russian and English.</p>
<h3>Introduction</h3>
<p>The introduction presents the research problem, aims and objectives, explains the choice of topic, its relevance and scientific significance, briefly describes the object of research and outlines the following sections.</p>
<h3>Literature review</h3>
<p>This section demonstrates the author's knowledge of the problem under study. A literature review assesses the existing body of knowledge and maps the field, deepens understanding of the topic and helps sharpen the research questions. Every study builds on previous knowledge in its field. The review is based mainly on the latest journal articles and other sources (relevant articles can be found by keyword at www.scholar.google.com).</p>
<h3>Research methodology</h3>
<p>Methodology is one of the most important parts of the study: the overall map of the research and its route to the results. It covers the research philosophy and approach (deductive or inductive), the research design, ways of obtaining the necessary data and research ethics, sampling, the use of primary or secondary sources, and the choice of strategy (observation, experiment, case study, survey, ethnographic or archival research, etc.). A sound methodology justifies the reliability and validity of the chosen approach.</p>
<h3>Analysis and results</h3>
<p>This section analyses the collected data using the methods defined in the methodology (mathematical models, etc.). Only the results are presented here; their discussion belongs to the next section.</p>
<h3>Discussion</h3>
<p>The results are compared with the findings of the literature review and discussed from the author's perspective. In short, this section interprets the research results.</p>
<h3>Conclusion / Recommendations</h3>
<p>This section shows how the aims and objectives were achieved and the research questions answered, and gives overall conclusions on the main results, recommendations and directions for future research.</p>
<h3>References</h3>
<p>All sources used are listed in alphabetical order in Harvard style:</p>
<ul>
<li>authors' surnames and names, (year), book title, place of publication (Russia, Uzbekistan, etc.), publisher;</li>
<li>authors' surnames and names, (year), article title, journal title, volume, issue, pages.</li>
</ul>
<p>At the author's discretion, appendices and acknowledgements may also be included.</p>
<p><strong>4.</strong> Recommended formatting: “Times New Roman”, 14 pt, single line spacing, 2 cm margins on all sides. There is no maximum length, but the article should be at least 4–6 pages. At least 10–15 references are an important condition of quality.</p>
<p><strong>5.</strong> Table captions are placed above tables; figure and chart captions below them. Tables, charts and figures used where appropriate improve the quality of the article.</p>
<p><strong>6.</strong> Sources of tables, charts and figures are given in a footnote at the bottom of the page in Harvard style.</p>
<p><strong>7.</strong> In-text citations follow the Harvard style:</p>
<ul>
<li>one author: (Surname, year) — e.g. (Ahmedov, 2024);</li>
<li>two authors: (Surname and Surname, year) — e.g. (Ahmedov and Sobirov, 2024);</li>
<li>more than two authors: (Surname et al., year) — e.g. (Ahmedov et al., 2019);</li>
<li>several sources: (Surname, year; Surname, year…) in alphabetical order — e.g. (Ahmedov, 2024; Sobirov, 2024).</li>
</ul>
<p><strong>8.</strong> Articles may be submitted in Uzbek, Russian or English.</p>
<p>Articles that do not meet these requirements will not be considered by the editorial office.</p>
<p style="text-align: right"><strong>Editorial office</strong></p>
HTML;
    }

    /* ------------------------------------------------------------------ */
    /* Tahririyat nizomi                                                   */
    /* ------------------------------------------------------------------ */

    private function statueUz(): string
    {
        return <<<'HTML'
<p><strong>Nomlanishi:</strong> “Buxgalteriya hisobi va moliyaviy iqtisod jurnali” (Journal of Accounting and Financial Economics) elektron ilmiy jurnali</p>
<p><strong>Tillari:</strong> oʻzbek, rus va ingliz</p>
<p><strong>Muassis:</strong> Poʻlatov Xudoyberdi Oʻktamovich</p>
<p><strong>Nashr boshlangan yil:</strong> 2025</p>
<p><strong>Davriyligi:</strong> yiliga 12 ta son</p>
<p><strong>Ixtisosligi (sohalar):</strong> Iqtisodiyot nazariyasi; Sanoat iqtisodiyoti; Qishloq xoʻjaligi iqtisodiyoti; Xizmat koʻrsatish tarmoqlari iqtisodiyoti; Ekonometrika va statistika; Moliya, pul muomalasi va kredit; Buxgalteriya hisobi, iqtisodiy tahlil va audit; Demografiya; Mehnat iqtisodiyoti; Marketing; Menejment; Iqtisodiyotda axborot tizimlari va texnologiyalari; Tadbirkorlik va kichik biznes iqtisodiyoti; Raqamli iqtisodiyot va xalqaro raqamli integratsiya.</p>
HTML;
    }

    private function statueRu(): string
    {
        return <<<'HTML'
<p><strong>Название:</strong> электронный научный «Журнал бухгалтерского учёта и финансовой экономики» (Journal of Accounting and Financial Economics)</p>
<p><strong>Языки:</strong> узбекский, русский и английский</p>
<p><strong>Учредитель:</strong> Пулатов Худойберди Уктамович</p>
<p><strong>Год основания:</strong> 2025</p>
<p><strong>Периодичность:</strong> 12 выпусков в год</p>
<p><strong>Специализация (направления):</strong> Экономическая теория; Экономика промышленности; Экономика сельского хозяйства; Экономика сферы услуг; Эконометрика и статистика; Финансы, денежное обращение и кредит; Бухгалтерский учёт, экономический анализ и аудит; Демография; Экономика труда; Маркетинг; Менеджмент; Информационные системы и технологии в экономике; Экономика предпринимательства и малого бизнеса; Цифровая экономика и международная цифровая интеграция.</p>
HTML;
    }

    private function statueEn(): string
    {
        return <<<'HTML'
<p><strong>Title:</strong> Journal of Accounting and Financial Economics, an electronic scientific journal</p>
<p><strong>Languages:</strong> Uzbek, Russian and English</p>
<p><strong>Founder:</strong> Pulatov Khudoyberdi Uktamovich</p>
<p><strong>First published:</strong> 2025</p>
<p><strong>Frequency:</strong> 12 issues per year</p>
<p><strong>Scope (fields):</strong> Economic theory; Industrial economics; Agricultural economics; Economics of the service sector; Econometrics and statistics; Finance, money circulation and credit; Accounting, economic analysis and audit; Demography; Labour economics; Marketing; Management; Information systems and technologies in economics; Economics of entrepreneurship and small business; Digital economy and international digital integration.</p>
HTML;
    }
}
