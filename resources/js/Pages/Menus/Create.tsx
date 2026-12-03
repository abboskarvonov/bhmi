import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { emptyTranslations } from "@/lib/i18n";
import { Head, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import MenuFields, { MenuFormData } from "./MenuFields";

function Create() {
    const { data, setData, post, errors, processing } = useForm<MenuFormData>({
        name: emptyTranslations(),
        slug: "",
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("menus.store"), {
            onSuccess: () => {
                toast.success("Menyu muvaffaqiyatli qo'shildi!", {
                    description: "Yangi menyu tizimga qo'shildi.",
                });
            },
            onError: () => {
                toast.error("Xatolik yuz berdi!", {
                    description: "Menyu qo'shishda muammo yuzaga keldi.",
                });
            },
        });
    };

    return (
        <AuthenticatedLayout header={<h2>Menyular</h2>}>
            <Head title="Menyu yaratish" />

            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Yangi menyu"
                    description="Menyu nomini uch tilda va URL slug'ini kiriting."
                    backHref={route("menus.index")}
                />

                <MenuFields data={data} setData={setData} errors={errors} />

                <FormActions
                    cancelHref={route("menus.index")}
                    processing={processing}
                    submitLabel="Menyuni saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Create;
