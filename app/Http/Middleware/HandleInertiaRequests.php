<?php

namespace App\Http\Middleware;

use App\Models\ArticleSubmission;
use App\Models\UiTranslation;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
                'isSuperAdmin' => $request->user()?->isSuperAdmin() ?? false,
            ],
            // Sidebar'dagi "Arizalar" badge'i uchun
            'pendingSubmissions' => fn () => $request->user()?->isAdmin
                ? ArticleSubmission::where('status', 'pending')->count()
                : 0,
            'locale' => app()->getLocale(),
            'locales' => config('app.available_locales'),
            'translations' => fn () => UiTranslation::dictionary(app()->getLocale()),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ];
    }
}
