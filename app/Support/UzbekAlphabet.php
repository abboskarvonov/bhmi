<?php

namespace App\Support;

/**
 * Oʻzbek lotin yozuvini yangi koʻrinishga oʻtkazish: oʻ → ō, gʻ → ğ, sh → ş, ch → ç.
 * HTML teglar, havolalar, email va inglizcha atamalar oʻzgartirilmaydi.
 */
class UzbekAlphabet
{
    private const PROTECTED = '~(<[^>]+>|&[a-z]+;|https?://[^\s<"]+|www\.[^\s<"]+|[\w.+-]+@[\w.-]+\.\w+|[\w-]+\.com\b'
        . '|\b(?:Research|Acknowledgement|scholar|Times New Roman|Journal of Accounting and Financial Economics)\b)~u';

    private const MAP = [
        "Oʻ" => 'Ō', "oʻ" => 'ō', "Gʻ" => 'Ğ', "gʻ" => 'ğ',
        "O'" => 'Ō', "o'" => 'ō', "G'" => 'Ğ', "g'" => 'ğ',
        'O‘' => 'Ō', 'o‘' => 'ō', 'G‘' => 'Ğ', 'g‘' => 'ğ',
        'O’' => 'Ō', 'o’' => 'ō', 'G’' => 'Ğ', 'g’' => 'ğ',
        'SH' => 'Ş', 'Sh' => 'Ş', 'sh' => 'ş',
        'CH' => 'Ç', 'Ch' => 'Ç', 'ch' => 'ç',
    ];

    public static function toNew(string $text): string
    {
        $parts = preg_split(self::PROTECTED, $text, -1, PREG_SPLIT_DELIM_CAPTURE);

        foreach ($parts as $i => $part) {
            if ($i % 2 === 0) {
                $parts[$i] = strtr($part, self::MAP);
            }
        }

        return implode('', $parts);
    }
}
