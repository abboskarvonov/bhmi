import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { emptyTranslations } from "@/lib/i18n";
import { Head, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import JournalFields, { JournalFormData } from "./JournalFields";

function Create() {
    const { data, setData, post, errors, processing, progress } =
        useForm<JournalFormData>({
            name: emptyTranslations(),
            date: null,
            file_url: null,
        });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("journal-issues.store"), {
            forceFormData: true,
            onSuccess: () => {
                toast.success("Jurnal muvaffaqiyatli qo'shildi!", {
                    description: "Yangi jurnal tizimga qo'shildi.",
                });
            },
            onError: () => {
                toast.error("Xatolik yuz berdi!", {
                    description: "Jurnal qo'shishda muammo yuzaga keldi.",
                });
            },
        });
    };

    return (
        <AuthenticatedLayout header={<h2>Jurnallar</h2>}>
            <Head title="Jurnal yaratish" />

            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Yangi jurnal soni"
                    description="Son nomi (uch tilda), chiqish sanasi va to'liq PDF faylini kiriting."
                    backHref={route("journal-issues.index")}
                />

                <JournalFields
                    data={data}
                    setData={setData}
                    errors={errors}
                    progress={progress?.percentage}
                />

                <FormActions
                    cancelHref={route("journal-issues.index")}
                    processing={processing}
                    submitLabel="Jurnalni saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Create;
