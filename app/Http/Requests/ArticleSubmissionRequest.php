<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ArticleSubmissionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'     => 'required|string|max:255',
            'file_url' => 'required|file|mimes:pdf,doc,docx|max:10240',
            'comment'  => 'nullable|string|max:2000',
        ];
    }

    // Xabarlar lang/{locale}/validation.php dan, maydon nomlari joriy tilda
    public function attributes(): array
    {
        return [
            'name'     => __('Maqola nomi'),
            'file_url' => __('Maqola fayli'),
            'comment'  => __('Izoh'),
        ];
    }
}
