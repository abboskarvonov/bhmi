<?php

namespace Tests\Unit;

use App\Support\UzbekAlphabet;
use PHPUnit\Framework\TestCase;

class UzbekAlphabetTest extends TestCase
{
    public function test_converts_letters_to_new_alphabet(): void
    {
        $this->assertSame('Ōzbekiston, Toşkent, çop, Boğ, ŞAHAR, Çiroq', UzbekAlphabet::toNew("Oʻzbekiston, Toshkent, chop, Bog', SHAHAR, Chiroq"));
    }

    public function test_keeps_links_tags_and_english_terms(): void
    {
        $html = '<p class="shadow"><a href="https://t.me/shox">shox</a> (Research methodology) scholar.google.com x@mail.ch</p>';

        $this->assertSame(
            '<p class="shadow"><a href="https://t.me/shox">şox</a> (Research methodology) scholar.google.com x@mail.ch</p>',
            UzbekAlphabet::toNew($html),
        );
    }
}
