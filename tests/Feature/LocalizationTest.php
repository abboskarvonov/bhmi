<?php

namespace Tests\Feature;

use App\Models\About;
use App\Models\Article;
use App\Models\JournalIssue;
use App\Models\UiTranslation;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class LocalizationTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()->create(['isAdmin' => 1]);
    }

    private function article(array $name): Article
    {
        $journal = JournalIssue::create(['name' => ['uz' => '1-son', 'ru' => 'Выпуск 1'], 'date' => '2026-01-01']);

        return Article::create([
            'name' => $name, 'author' => ['uz' => 'Muallif'], 'pages' => '1-2',
            'date' => '2026-01-01', 'journal_issue_id' => $journal->id,
        ]);
    }

    public function test_default_locale_is_uzbek_and_switch_persists_in_session(): void
    {
        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'uz')
            ->where('translations.Arxiv', 'Arxiv'));

        $this->from('/archive')->get('/lang/ru')->assertRedirect('/archive');

        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'ru')
            ->where('translations.Arxiv', 'Архив'));
    }

    public function test_unknown_locale_is_rejected(): void
    {
        $this->get('/lang/de')->assertNotFound();
    }

    public function test_lang_query_parameter_switches_locale(): void
    {
        $this->get('/?lang=en')->assertInertia(fn (Assert $page) => $page->where('locale', 'en'));
    }

    public function test_content_is_served_in_current_locale_with_uzbek_fallback(): void
    {
        $article = $this->article(['uz' => 'Hisob', 'ru' => 'Учёт']);

        $this->get('/lang/ru');
        $this->get("/article/{$article->slug}")->assertInertia(fn (Assert $page) => $page
            ->where('article.name', 'Учёт')
            ->where('article.author', 'Muallif') // ruscha yo'q — o'zbekcha
            ->where('article.journal.name', 'Выпуск 1'));

        $this->get('/lang/en');
        $this->get("/article/{$article->slug}")->assertInertia(fn (Assert $page) => $page
            ->where('article.name', 'Hisob'));
    }

    public function test_slug_is_generated_from_uzbek_name(): void
    {
        $article = $this->article(['uz' => 'Moliyaviy hisobot', 'ru' => 'Финансовая отчётность']);

        $this->assertSame('moliyaviy-hisobot', $article->slug);
    }

    public function test_search_matches_any_locale(): void
    {
        $this->article(['uz' => 'Soliq tizimi', 'ru' => 'Налоговая система']);

        $this->get('/search?q='.urlencode('Налоговая'))->assertInertia(fn (Assert $page) => $page->has('articles', 1));
        $this->get('/search?q=Soliq')->assertInertia(fn (Assert $page) => $page->has('articles', 1));
    }

    public function test_admin_saves_all_translations_and_edit_page_receives_them(): void
    {
        $journal = JournalIssue::create(['name' => ['uz' => 'J'], 'date' => '2026-01-01']);

        $this->actingAs($this->admin())->post('/dashboard/articles', [
            'name' => ['uz' => 'Nom', 'ru' => 'Название', 'en' => 'Title'],
            'author' => ['uz' => 'Ali', 'ru' => 'Али', 'en' => ''],
            'pages' => '1', 'date' => '2026-01-01', 'journal_issue_id' => $journal->id,
        ])->assertRedirect('/dashboard/articles');

        $article = Article::first();
        $this->assertSame('Title', $article->getTranslation('name', 'en'));

        $this->actingAs($this->admin())->get("/dashboard/articles/{$article->id}/edit")
            ->assertInertia(fn (Assert $page) => $page
                ->where('article.name.ru', 'Название')
                ->where('article.author.en', ''));
    }

    public function test_uzbek_translation_is_required(): void
    {
        $this->actingAs($this->admin())
            ->post('/dashboard/journal-issues', ['name' => ['ru' => 'Только русский']])
            ->assertSessionHasErrors('name.uz');
    }

    public function test_admin_can_override_and_reset_ui_translation(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin)->put('/dashboard/translations', [
            'key' => 'Arxiv', 'uz' => 'Arxiv', 'ru' => 'Архив выпусков', 'en' => 'Archive',
        ])->assertRedirect();

        $this->assertSame('Архив выпусков', UiTranslation::dictionary('ru')['Arxiv']);
        $this->assertDatabaseHas('ui_translations', ['key' => 'Arxiv', 'ru' => 'Архив выпусков', 'en' => null]);

        $this->actingAs($admin)->delete('/dashboard/translations', ['key' => 'Arxiv'])->assertRedirect();
        $this->assertSame('Архив', UiTranslation::dictionary('ru')['Arxiv']);
    }

    public function test_unknown_ui_translation_key_is_rejected(): void
    {
        $this->actingAs($this->admin())
            ->put('/dashboard/translations', ['key' => 'yo\'q kalit', 'ru' => 'x'])
            ->assertStatus(422);
    }

    public function test_non_admin_cannot_manage_translations(): void
    {
        $this->actingAs(User::factory()->create())->get('/dashboard/translations')->assertRedirect();
    }

    public function test_about_pages_seeder_fills_all_locales(): void
    {
        About::create(['name' => ['uz' => 'Eski'], 'type' => 'Jurnal haqida', 'content' => ['uz' => '<p>eski</p>']]);

        $this->seed(\Database\Seeders\AboutTranslationsSeeder::class);

        $this->assertSame(4, About::count());
        foreach (About::all() as $about) {
            foreach (['uz', 'ru', 'en'] as $locale) {
                $this->assertNotEmpty($about->getTranslation('name', $locale, false));
                $this->assertNotEmpty($about->getTranslation('content', $locale, false));
            }
        }

        $this->get('/members?lang=ru')->assertInertia(fn (Assert $page) => $page
            ->where('member.name', 'Редакционная коллегия'));
    }

    public function test_journal_title_and_uzbek_strings_use_official_latin_script(): void
    {
        $this->get('/?lang=uz')->assertInertia(fn (Assert $page) => $page
            ->where("translations.Ro'yxatdan o'tish", 'Rōyxatdan ōtiş')
            ->where('translations.Buxgalteriya hisobi', 'Buxgalteriya hisobi'));

        $this->get('/?lang=ru')->assertInertia(fn (Assert $page) => $page
            ->where('translations.Buxgalteriya hisobi', 'Журнал бухгалтерского учёта'));
    }

    public function test_about_us_page_renders_with_stats(): void
    {
        $this->seed(\Database\Seeders\AboutTranslationsSeeder::class);
        $this->seed(\Database\Seeders\BoardMembersSeeder::class);

        $this->get('/about?lang=en')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('AboutUs')
            ->where('about.name', 'About the journal')
            ->where('stats.members', 34)
            ->has('leaders', 2));
    }
}
