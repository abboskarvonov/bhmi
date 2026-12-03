import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { toTranslations, Translations } from "@/lib/i18n";
import { Head, router, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import JournalFields, { JournalFormData } from "./JournalFields";

interface Props {
    journal_issue: {
        id: number;
        name: Translations;
        date: string | null;
        file_url?: string | null;
    };
}

function Edit({ journal_issue }: Props) {
    const { data, setData, post, errors, processing, progress } =
        useForm<JournalFormData>({
            name: toTranslations(journal_issue.name),
            date: journal_issue.date,
            file_url: null,
            _method: "PUT",
        });

    const handleRemoveFile = (e: React.FormEvent) => {
        e.preventDefault();
        if (!journal_issue.file_url) return;
        router.put(
            route("journal-issues.removeFile", journal_issue.id),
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
        post(route("journal-issues.update", journal_issue.id), {
            forceFormData: true,
            onSuccess: () => {
                toast.success("Ma'lumot muvaffaqiyatli o'zgartirildi!");
            },
            onError: () => {
                toast.error("Xatolik yuz berdi!", {
                    description: "Maydonlarni tekshirib, qaytadan urinib ko'ring.",
                });
            },
        });
    };

    return (
        <AuthenticatedLayout header={<h2>Jurnallar</h2>}>
            <Head title={`Jurnalni o'zgartirish - ${journal_issue.name.uz}`} />

            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Jurnal sonini tahrirlash"
                    description={journal_issue.name.uz}
                    backHref={route("journal-issues.index")}
                />

                <JournalFields
                    data={data}
                    setData={setData}
                    errors={errors}
                    progress={progress?.percentage}
                    currentFile={journal_issue.file_url || null}
                    onRemoveFile={handleRemoveFile}
                />

                <FormActions
                    cancelHref={route("journal-issues.index")}
                    processing={processing}
                    submitLabel="O'zgarishlarni saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Edit;
