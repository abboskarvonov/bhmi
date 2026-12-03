import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { toTranslations, Translations } from "@/lib/i18n";
import { Head, router, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import AboutFields, { AboutFormData } from "./AboutFields";

interface Props {
    about: {
        id: number;
        name: Translations;
        type: string;
        content: Translations;
        file_url?: string | null;
    };
}

function Edit({ about }: Props) {
    const { data, setData, post, errors, processing, progress } =
        useForm<AboutFormData>({
            name: toTranslations(about.name),
            type: about.type,
            content: toTranslations(about.content),
            file_url: null,
            _method: "PUT",
        });

    const handleRemoveFile = (e: React.FormEvent) => {
        e.preventDefault();
        if (!about.file_url) return;
        router.put(
            route("abouts.removeFile", about.id),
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
        post(route("abouts.update", about.id), {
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
        <AuthenticatedLayout header={<h2>Jurnal ma'lumotlari</h2>}>
            <Head title={`Ma'lumotni o'zgartirish - ${about.name.uz}`} />

            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Sahifa ma'lumotini tahrirlash"
                    description={about.name.uz}
                    backHref={route("abouts.index")}
                />

                <AboutFields
                    data={data}
                    setData={setData}
                    errors={errors}
                    progress={progress?.percentage}
                    currentFile={about.file_url || null}
                    onRemoveFile={handleRemoveFile}
                />

                <FormActions
                    cancelHref={route("abouts.index")}
                    processing={processing}
                    submitLabel="O'zgarishlarni saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Edit;
