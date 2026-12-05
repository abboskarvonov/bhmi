<?php

namespace Tests\Feature;

use App\Models\BoardMember;
use App\Models\User;
use Database\Seeders\BoardMembersSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class BoardMemberTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()->create(['isAdmin' => 1]);
    }

    public function test_seeder_fills_groups_once(): void
    {
        $this->seed(BoardMembersSeeder::class);
        $count = BoardMember::count();

        $this->assertSame(42, $count);
        $this->assertSame(1, BoardMember::where('is_featured', true)->count());
        $chair = BoardMember::where('sort_order', 1)->first();
        $this->assertTrue($chair->is_featured);
        $this->assertSame('Tahrir kengaşi raisi', $chair->getTranslation('position', 'uz'));
        $this->assertSame('Şirinov Uluğbek Abdulazizoviç', BoardMember::where('sort_order', 3)->first()->getTranslation('name', 'uz'));

        $this->seed(BoardMembersSeeder::class); // qayta ishga tushsa takrorlamaydi
        $this->assertSame($count, BoardMember::count());
    }

    public function test_members_page_groups_board_in_current_locale(): void
    {
        $this->seed(BoardMembersSeeder::class);

        $this->get('/members?lang=ru')->assertInertia(fn (Assert $page) => $page
            ->component('Members')
            ->has('board.editorial', 5)
            ->missing('board.leadership')
            ->has('board.member', 37)
            ->where('board.editorial.0.position', 'Председатель редакционного совета')
            ->where('board.editorial.0.name', 'Пулатов Мухиддин Эгамбердиевич')
            ->where('board.editorial.1.position', 'Главный редактор'));
    }

    public function test_admin_crud(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin)->post('/dashboard/board-members', [
            'group' => 'member',
            'name' => ['uz' => 'Aliyev Vali', 'ru' => 'Алиев Вали'],
            'degree' => ['uz' => 'PhD'],
            'sort_order' => 5,
        ])->assertRedirect('/dashboard/board-members');

        $member = BoardMember::first();
        $this->assertSame('Алиев Вали', $member->getTranslation('name', 'ru'));

        $this->actingAs($admin)->get("/dashboard/board-members/{$member->id}/edit")
            ->assertInertia(fn (Assert $page) => $page->where('member.name.ru', 'Алиев Вали'));

        $this->actingAs($admin)->put("/dashboard/board-members/{$member->id}", [
            'group' => 'editorial', 'name' => ['uz' => 'Aliyev Vali'], 'is_featured' => true,
        ])->assertRedirect();
        $this->assertTrue($member->fresh()->is_featured);

        $this->actingAs($admin)->delete("/dashboard/board-members/{$member->id}")->assertRedirect();
        $this->assertSame(0, BoardMember::count());
    }

    public function test_validation_and_access(): void
    {
        $this->actingAs($this->admin())
            ->post('/dashboard/board-members', ['group' => 'boss', 'name' => ['ru' => 'X']])
            ->assertSessionHasErrors(['group', 'name.uz']);

        $this->actingAs(User::factory()->create())->get('/dashboard/board-members')->assertRedirect('/');
    }
}
