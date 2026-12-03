<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\TranslatableRules;
use Illuminate\Foundation\Http\FormRequest;

class AboutRequest extends FormRequest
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
            'type'     => 'required|string|max:255',
            ...$this->translatable('content', 'string'),
            'file_url' => 'nullable|file|mimes:pdf,doc,docx,jpg,jpeg,png|max:5120',
        ];
    }

    public function messages(): array
    {
        return [
            'name.uz.required'    => "Nom (o'zbekcha) maydoni to'ldirilishi shart.",
            'name.*.max'          => "Nom 255 belgidan oshmasligi kerak.",
            'type.required'       => "Tur maydoni to'ldirilishi shart.",
            'type.max'            => "Tur 255 belgidan oshmasligi kerak.",
            'content.uz.required' => "Kontent (o'zbekcha) maydoni to'ldirilishi shart.",
            'file_url.file'       => "Yuklangan narsa fayl bo'lishi kerak.",
            'file_url.mimes'      => "Fayl PDF, DOC, DOCX, JPG yoki PNG formatida bo'lishi kerak.",
            'file_url.max'        => "Fayl hajmi 5MB dan oshmasligi kerak.",
            'file_url.uploaded'   => "Fayl yuklanmadi. Server ruxsat etgan hajmdan (5MB) oshib ketdi yoki tarmoq uzildi.",
        ];
    }

    public function attributes(): array
    {
        return $this->translatableAttributes(['name' => 'Nom', 'content' => 'Kontent']);
    }
}
