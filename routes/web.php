<?php

use App\Http\Controllers\AboutController;
use App\Http\Controllers\ArticleController;
use App\Http\Controllers\ArticleSubmissionController;
use App\Http\Controllers\BoardMemberController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\JournalIssueController;
use App\Http\Controllers\LocaleController;
use App\Http\Controllers\MenuController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SubmissionController;
use App\Http\Controllers\SiteSettingController;
use App\Http\Controllers\UiTranslationController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/lang/{locale}', LocaleController::class)->name('locale.switch');

Route::get('/', [PageController::class, 'index'])->name('home');
Route::get('/about', [PageController::class, 'about'])->name('about');
Route::get('/members', [PageController::class, 'members'])->name('members');
Route::get('/requirements', [PageController::class, 'requirements'])->name('requirements');
Route::get('/statue', [PageController::class, 'statue'])->name('statue');
Route::get('/article', [PageController::class, 'article'])->name('article');
Route::get('/article/{article}', [PageController::class, 'articleview'])->name('articleview');
Route::get('/archive', [PageController::class, 'archive'])->name('archive');
Route::get('/archive/{archive}', [PageController::class, 'archiveview'])->name('archiveview');
Route::get('/search', [PageController::class, 'search'])->name('search');

Route::get('/dashboard', DashboardController::class)->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/submit-article', [ArticleSubmissionController::class, 'create'])->name('submissions.create');
    Route::post('/submit-article', [ArticleSubmissionController::class, 'store'])
        ->middleware('throttle:5,10')
        ->name('submissions.store');
    Route::get('/my-submissions', [ArticleSubmissionController::class, 'index'])->name('submissions.index');
    Route::get('/submissions/{submission}/download', [ArticleSubmissionController::class, 'download'])->name('submissions.download');
});

Route::middleware(['auth', 'admin'])->group(function () {
    Route::prefix('dashboard')->group(function () {
        Route::resource('menus', MenuController::class)->except('show');

        Route::resource('abouts', AboutController::class);
        Route::put('/abouts/remove-file/{about}', [AboutController::class, 'removeFile'])->name('abouts.removeFile');

        Route::resource('journal-issues', JournalIssueController::class);
        Route::put('/journal-issues/remove-file/{journal_issue}', [JournalIssueController::class, 'removeFile'])->name('journal-issues.removeFile');

        Route::resource('board-members', BoardMemberController::class)->except('show');

        Route::resource('articles', ArticleController::class);
        Route::put('/articles/remove-file/{article}', [ArticleController::class, 'removeFile'])->name('articles.removeFile');

        Route::get('submissions', [SubmissionController::class, 'index'])->name('submissions.admin.index');
        Route::get('submissions/{submission}', [SubmissionController::class, 'show'])->name('submissions.admin.show');
        Route::put('submissions/{submission}', [SubmissionController::class, 'update'])->name('submissions.admin.update');
        Route::delete('submissions/{submission}', [SubmissionController::class, 'destroy'])->name('submissions.admin.destroy');

        Route::get('users', [UserController::class, 'index'])->name('users.index');
        Route::patch('users/{user}/toggle-admin', [UserController::class, 'toggleAdmin'])->name('users.toggleAdmin');

        Route::get('settings', [SiteSettingController::class, 'edit'])->name('settings.edit');
        Route::post('settings/hero-image', [SiteSettingController::class, 'updateHeroImage'])->name('settings.hero.update');
        Route::delete('settings/hero-image', [SiteSettingController::class, 'destroyHeroImage'])->name('settings.hero.destroy');
        Route::put('settings/api-keys', [SiteSettingController::class, 'updateApiKeys'])->name('settings.apiKeys.update');
        Route::delete('settings/api-keys/{provider}', [SiteSettingController::class, 'destroyApiKey'])
            ->whereIn('provider', ['openai', 'anthropic', 'telegram'])->name('settings.apiKeys.destroy');

        Route::get('translations', [UiTranslationController::class, 'index'])->name('translations.index');
        Route::put('translations', [UiTranslationController::class, 'update'])->name('translations.update');
        Route::delete('translations', [UiTranslationController::class, 'reset'])->name('translations.reset');
    });
});

require __DIR__ . '/auth.php';