import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { emptyTranslations } from "@/lib/i18n";
import { Head, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import AboutFields, { AboutFormData } from "./AboutFields";

function Create() {
    const { data, setData, post, errors, processing, progress } =
        useForm<AboutFormData>({
            name: emptyTranslations(),
            type: "",
            content: emptyTranslations(),
            file_url: null,
        });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("abouts.store"), {
            forceFormData: true,
            onSuccess: () => {
                toast.success("Ma'lumot muvaffaqiyatli qo'shildi!");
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
            <Head title="Ma'lumot yaratish" />

            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Yangi sahifa ma'lumoti"
                    description="Saytdagi “Jurnal haqida”, “Tahririyat a'zolari” kabi sahifalar kontenti — uch tilda."
                    backHref={route("abouts.index")}
                />

                <AboutFields
                    data={data}
                    setData={setData}
                    errors={errors}
                    progress={progress?.percentage}
                />

                <FormActions
                    cancelHref={route("abouts.index")}
                    processing={processing}
                    submitLabel="Saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Create;
