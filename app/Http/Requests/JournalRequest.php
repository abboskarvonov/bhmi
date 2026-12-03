<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\TranslatableRules;
use Illuminate\Foundation\Http\FormRequest;

class JournalRequest extends FormRequest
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
            'date'     => 'nullable|date',
            'file_url' => 'nullable|file|mimes:pdf,doc,docx|max:10240',
        ];
    }

    public function messages(): array
    {
        return [
            'name.uz.required'  => "Jurnal soni nomi (o'zbekcha) to'ldirilishi shart.",
            'name.*.max'        => "Jurnal soni nomi 255 belgidan oshmasligi kerak.",
            'date.date'         => "Sana noto'g'ri formatda kiritilgan.",
            'file_url.file'     => "Yuklangan narsa fayl bo'lishi kerak.",
            'file_url.mimes'    => "Fayl PDF, DOC yoki DOCX formatida bo'lishi kerak.",
            'file_url.max'      => "Fayl hajmi 10MB dan oshmasligi kerak.",
            'file_url.uploaded' => "Fayl yuklanmadi. Server ruxsat etgan hajmdan (10MB) oshib ketdi yoki tarmoq uzildi.",
        ];
    }

    public function attributes(): array
    {
        return $this->translatableAttributes(['name' => 'Jurnal soni nomi']);
    }
}
