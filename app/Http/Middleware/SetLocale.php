<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    public function handle(Request $request, Closure $next): Response
    {
        $available = config('app.available_locales');

        // ?lang=ru havolasi bilan ham tilni almashtirish mumkin (masalan, ulashilgan link)
        $locale = $request->query('lang');
        if (in_array($locale, $available, true)) {
            $request->session()->put('locale', $locale);
        }

        $locale = $request->session()->get('locale')
            ?? $request->cookie('locale')
            ?? config('app.locale');

        app()->setLocale(in_array($locale, $available, true) ? $locale : config('app.locale'));

        return $next($request);
    }
}
