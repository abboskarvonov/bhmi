<?php

namespace App\Http\Controllers;

use App\Models\About;
use App\Models\Article;
use App\Models\BoardMember;
use App\Models\JournalIssue;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

class PageController extends Controller
{
    public function index()
    {
        $about = About::where('type', 'Jurnal haqida')->first();
        $journals = JournalIssue::withCount('articles')->latest()->take(4)->get();
        $articles = Article::with('journal:id,name,slug')->latest()->take(10)->get();
        return Inertia::render('Welcome', [
            'canLogin' => Route::has('login'),
            'canRegister' => Route::has('register'),
            'about' => $about,
            'journals' => $journals,
            'latest_journal' => $journals->first(),
            'articles' => $articles,
            'hero_image' => SiteSettingController::heroImageUrl(),
        ]);
    }

    public function about()
    {
        return Inertia::render('AboutUs', [
            'about' => About::where('type', 'Jurnal haqida')->first(),
            'stats' => [
                'journals' => JournalIssue::count(),
                'articles' => Article::count(),
                'members'  => BoardMember::count(),
            ],
            // Tahrir kengashi raisi + bosh muharrir (tahririyatning birinchi ikkitasi)
            'leaders' => BoardMember::ordered()->where('group', 'editorial')->take(2)->get(),
            'latest_journal' => JournalIssue::withCount('articles')->latest()->first(),
        ]);
    }

    public function members()
    {
        $member = About::where('type', "Tahririyat a'zolari")->first();
        $articles = Article::latest()->take(5)->get();
        return Inertia::render('Members', [
            'member' => $member,
            'articles' => $articles,
            'board' => BoardMember::ordered()->get()->groupBy('group'),
        ]);
    }

    public function requirements()
    {
        $requirements = About::where('type', "Maqola talablari")->first();
        $articles = Article::latest()->take(5)->get();
        return Inertia::render('Requirements', [
            'requirements' => $requirements,
            'articles' => $articles,
        ]);
    }

    public function statue()
    {
        $statue = About::where('type', "Tahririyat nizomi")->first();
        $articles = Article::latest()->take(5)->get();
        return Inertia::render('Statue', [
            'statue' => $statue,
            'articles' => $articles,
        ]);
    }

    public function article()
    {
        $articles = Article::with('journal:id,name,slug')->latest()->paginate(10);
        $articles_latest = Article::latest()->take(5)->get();
        return Inertia::render('Article', [
            'articles' => $articles,
            'articles_latest' => $articles_latest,
        ]);
    }

    public function articleview(string $slug)
    {
        $article = Article::with('journal')->where('slug', $slug)->firstOrFail();

        // Same journal OR same author, excluding current, random 4
        $related = Article::with('journal')
            ->where('id', '!=', $article->id)
            ->where(function ($q) use ($article) {
                $q->where('journal_issue_id', $article->journal_issue_id)
                  ->orWhere('author->uz', $article->getTranslation('author', 'uz'));
            })
            ->inRandomOrder()
            ->take(4)
            ->get();

        // Fill to 4 if not enough
        if ($related->count() < 4) {
            $fill = Article::with('journal')
                ->whereNotIn('id', $related->pluck('id')->push($article->id))
                ->latest()
                ->take(4 - $related->count())
                ->get();
            $related = $related->merge($fill);
        }

        $articles = Article::latest()->take(5)->get();

        return Inertia::render('ArticleView', [
            'article'          => $article,
            'related_articles' => $related,
            'articles'         => $articles,
        ]);
    }

    public function archive()
    {
        $archives = JournalIssue::withCount('articles')->latest()->paginate(10);
        $articles = Article::latest()->take(5)->get();
        return Inertia::render('Archive', [
            'archives' => $archives,
            'articles' => $articles,
        ]);
    }

    public function archiveview(string $slug)
    {
        $journal = JournalIssue::with('articles')->where('slug', $slug)->firstOrFail();
        $articles = Article::latest()->take(5)->get();
        return Inertia::render('ArchiveView', [
            'journal' => $journal,
            'articles' => $articles,
        ]);
    }

    public function search(Request $request)
    {
        $q = mb_substr(trim((string) $request->get('q', '')), 0, 100);

        $articles = collect();
        $journals  = collect();

        if ($q !== '') {
            $articles = Article::with('journal:id,name,slug')
                ->where(fn ($query) => $query->whereTranslationLike('name', $q)
                ->orWhereTranslationLike('author', $q)
                ->orWhereTranslationLike('keywords', $q)
                ->orWhereTranslationLike('annotations', $q))
                ->latest()->take(50)->get();

            $journals = JournalIssue::withCount('articles')->whereTranslationLike('name', $q)
                ->latest()->take(20)->get();
        }

        $latest_articles = Article::latest()->take(5)->get();

        return Inertia::render('Search', [
            'query'           => $q,
            'articles'        => $articles,
            'journals'        => $journals,
            'latest_articles' => $latest_articles,
        ]);
    }
}