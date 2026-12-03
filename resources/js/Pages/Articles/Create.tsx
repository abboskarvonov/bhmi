import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { emptyTranslations } from "@/lib/i18n";
import { Head, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import ArticleFields, { ArticleFormData } from "./ArticleFields";

interface Props {
    journals: { id: number; name: string }[];
}

function Create({ journals }: Props) {
    const { data, setData, post, errors, processing, progress } =
        useForm<ArticleFormData>({
            name: emptyTranslations(),
            author: emptyTranslations(),
            pages: "",
            date: null,
            journal_issue_id: "",
            keywords: emptyTranslations(),
            annotations: emptyTranslations(),
            file_url: null,
        });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("articles.store"), {
            forceFormData: true,
            onSuccess: () => {
                toast.success("Maqola muvaffaqiyatli qo'shildi!", {
                    description: "Yangi maqola tizimga qo'shildi.",
                });
            },
            onError: () => {
                toast.error("Xatolik yuz berdi!", {
                    description: "Maqola qo'shishda muammo yuzaga keldi.",
                });
            },
        });
    };

    return (
        <AuthenticatedLayout header={<h2>Maqolalar</h2>}>
            <Head title="Maqola yaratish" />

            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Yangi maqola"
                    description="Maqola ma'lumotlarini uch tilda kiriting va jurnal soniga biriktiring."
                    backHref={route("articles.index")}
                />

                <ArticleFields
                    data={data}
                    setData={setData}
                    errors={errors}
                    journals={journals}
                    progress={progress?.percentage}
                />

                <FormActions
                    cancelHref={route("articles.index")}
                    processing={processing}
                    submitLabel="Maqolani saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Create;
