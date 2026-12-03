<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\TranslatableRules;
use Illuminate\Foundation\Http\FormRequest;

class MenuRequest extends FormRequest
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
            'slug' => 'required|string|max:255',
        ];
    }

    public function messages(): array
    {
        return [
            'name.uz.required' => "Nom (o'zbekcha) maydoni to'ldirilishi shart.",
            'name.*.max'       => "Nom 255 belgidan oshmasligi kerak.",
            'slug.required'    => "Slug maydoni to'ldirilishi shart.",
            'slug.max'         => "Slug 255 belgidan oshmasligi kerak.",
        ];
    }

    public function attributes(): array
    {
        return $this->translatableAttributes(['name' => 'Nom']);
    }
}
