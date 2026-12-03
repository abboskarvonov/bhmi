<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\TranslatableRules;
use App\Models\BoardMember;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class BoardMemberRequest extends FormRequest
{
    use TranslatableRules;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'group'       => ['required', Rule::in(BoardMember::GROUPS)],
            ...$this->translatable('name', 'string|max:255'),
            ...$this->translatable('position', 'string|max:255', required: false),
            ...$this->translatable('degree', 'string|max:255', required: false),
            ...$this->translatable('affiliation', 'string|max:500', required: false),
            'is_featured' => 'boolean',
            'sort_order'  => 'nullable|integer|min:0|max:100000',
        ];
    }

    public function messages(): array
    {
        return [
            'name.uz.required' => "F.I.Sh. (oʻzbekcha) toʻldirilishi shart.",
            'group.required'   => 'Boʻlim tanlanishi shart.',
            'group.in'         => "Boʻlim notoʻgʻri tanlangan.",
        ];
    }

    public function attributes(): array
    {
        return [
            ...$this->translatableAttributes([
                'name' => 'F.I.Sh.',
                'position' => 'Lavozim',
                'degree' => 'Ilmiy daraja',
                'affiliation' => 'Ish joyi',
            ]),
            'sort_order' => 'Tartib raqami',
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'is_featured' => $this->boolean('is_featured'),
            'sort_order' => $this->input('sort_order') ?? 0,
        ]);
    }
}
