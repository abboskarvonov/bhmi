<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\TranslatableRules;
use Illuminate\Foundation\Http\FormRequest;

class ArticleRequest extends FormRequest
{
    use TranslatableRules;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            ...$this->translatable('name', 'string|max:255'),
            ...$this->translatable('author', 'string|max:255'),
            'pages'            => 'required|string|max:255',
            'journal_issue_id' => 'required|integer|exists:journal_issues,id',
            'date'             => 'required|date',
            'file_url'         => 'nullable|file|mimes:pdf,doc,docx|max:10240',
            ...$this->translatable('keywords', 'string', required: false),
            ...$this->translatable('annotations', 'string', required: false),
        ];
    }

    public function messages(): array
    {
        return [
            'name.uz.required'          => "Maqola nomi (o'zbekcha) to'ldirilishi shart.",
            'name.*.max'                => "Maqola nomi 255 belgidan oshmasligi kerak.",
            'author.uz.required'        => "Muallif (o'zbekcha) maydoni to'ldirilishi shart.",
            'author.*.max'              => "Muallif nomi 255 belgidan oshmasligi kerak.",
            'pages.required'            => "Sahifalar maydoni to'ldirilishi shart.",
            'pages.max'                 => "Sahifalar 255 belgidan oshmasligi kerak.",
            'journal_issue_id.required' => "Jurnal soni tanlanishi shart.",
            'journal_issue_id.integer'  => "Jurnal soni noto'g'ri formatda.",
            'journal_issue_id.exists'   => "Tanlangan jurnal soni mavjud emas.",
            'date.required'             => "Sana maydoni to'ldirilishi shart.",
            'date.date'                 => "Sana noto'g'ri formatda kiritilgan.",
            'file_url.file'             => "Yuklangan narsa fayl bo'lishi kerak.",
            'file_url.mimes'            => "Fayl PDF, DOC yoki DOCX formatida bo'lishi kerak.",
            'file_url.max'              => "Fayl hajmi 10MB dan oshmasligi kerak.",
            'file_url.uploaded'         => "Fayl yuklanmadi. Server ruxsat etgan hajmdan (10MB) oshib ketdi yoki tarmoq uzildi.",
        ];
    }

    public function attributes(): array
    {
        return $this->translatableAttributes([
            'name' => 'Maqola nomi',
            'author' => 'Muallif',
            'keywords' => "Kalit so'zlar",
            'annotations' => 'Annotatsiya',
        ]);
    }
}
