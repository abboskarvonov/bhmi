<?php

namespace Tests\Feature;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteSettingTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()->create(['isAdmin' => 1]);
    }

    public function test_home_uses_default_hero_image(): void
    {
        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->component('Welcome')
            ->where('hero_image', '/img/page.webp'));
    }

    public function test_admin_uploads_and_resets_hero_image(): void
    {
        Storage::fake('public');
        $admin = $this->admin();

        $this->actingAs($admin)->get('/dashboard/settings')->assertInertia(fn (Assert $page) => $page
            ->component('Settings/Index')
            ->where('hero_is_custom', false));

        $this->actingAs($admin)->post('/dashboard/settings/hero-image', [
            'image' => UploadedFile::fake()->image('cover.jpg', 480, 520),
        ])->assertRedirect()->assertSessionHasNoErrors();

        $first = Setting::get(Setting::HERO_IMAGE);
        Storage::disk('public')->assertExists($first);
        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->where('hero_image', Storage::url($first)));

        // Almashtirilganda eski fayl oʻchadi
        $this->actingAs($admin)->post('/dashboard/settings/hero-image', [
            'image' => UploadedFile::fake()->image('cover2.png'),
        ])->assertRedirect();
        Storage::disk('public')->assertMissing($first);

        $second = Setting::get(Setting::HERO_IMAGE);
        $this->actingAs($admin)->delete('/dashboard/settings/hero-image')->assertRedirect();
        Storage::disk('public')->assertMissing($second);
        $this->assertNull(Setting::get(Setting::HERO_IMAGE));
    }

    public function test_validation_and_access(): void
    {
        Storage::fake('public');

        $this->actingAs($this->admin())->post('/dashboard/settings/hero-image', [
            'image' => UploadedFile::fake()->create('doc.pdf', 100, 'application/pdf'),
        ])->assertSessionHasErrors('image');

        $this->actingAs(User::factory()->create())->get('/dashboard/settings')->assertRedirect('/');
    }
}
