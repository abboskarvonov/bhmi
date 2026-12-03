import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { toTranslations, Translations } from "@/lib/i18n";
import { Head, router, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import ArticleFields, { ArticleFormData } from "./ArticleFields";

interface ArticleTranslated {
    id: number;
    name: Translations;
    author: Translations;
    pages: string;
    date: string;
    journal_issue_id: number;
    keywords: Translations;
    annotations: Translations;
    file_url?: string | null;
}

interface Props {
    article: ArticleTranslated;
    journals: { id: number; name: string }[];
}

function Edit({ article, journals }: Props) {
    const { data, setData, post, errors, processing, progress } =
        useForm<ArticleFormData>({
            name: toTranslations(article.name),
            author: toTranslations(article.author),
            pages: article.pages,
            date: article.date,
            journal_issue_id: article.journal_issue_id?.toString() || "",
            keywords: toTranslations(article.keywords),
            annotations: toTranslations(article.annotations),
            file_url: null,
            _method: "PUT",
        });

    const handleRemoveFile = (e: React.FormEvent) => {
        e.preventDefault();
        if (!article.file_url) return;
        router.put(
            route("articles.removeFile", article.id),
            {},
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => toast.success("Fayl muvaffaqiyatli o'chirildi!"),
                onError: () => toast.error("Faylni o'chirishda xatolik yuz berdi."),
            },
        );
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("articles.update", article.id), {
            forceFormData: true,
            onSuccess: () => {
                toast.success("Maqola muvaffaqiyatli o'zgartirildi!");
            },
            onError: () => {
                toast.error("Xatolik yuz berdi!", {
                    description: "Maydonlarni tekshirib, qaytadan urinib ko'ring.",
                });
            },
        });
    };

    return (
        <AuthenticatedLayout header={<h2>Maqolalar</h2>}>
            <Head title={`Maqolani o'zgartirish - ${article.name.uz}`} />

            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Maqolani tahrirlash"
                    description={article.name.uz}
                    backHref={route("articles.index")}
                />

                <ArticleFields
                    data={data}
                    setData={setData}
                    errors={errors}
                    journals={journals}
                    progress={progress?.percentage}
                    currentFile={article.file_url}
                    onRemoveFile={handleRemoveFile}
                />

                <FormActions
                    cancelHref={route("articles.index")}
                    processing={processing}
                    submitLabel="O'zgarishlarni saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Edit;
