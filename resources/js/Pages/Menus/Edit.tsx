import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { toTranslations, Translations } from "@/lib/i18n";
import { Head, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import MenuFields, { MenuFormData } from "./MenuFields";

interface Props {
    menu: { id: number; name: Translations; slug: string };
}

function Edit({ menu }: Props) {
    const { data, setData, put, errors, processing } = useForm<MenuFormData>({
        name: toTranslations(menu.name),
        slug: menu.slug,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route("menus.update", menu.id), {
            onSuccess: () => {
                toast.success("Menyu muvaffaqiyatli o'zgartirildi!");
            },
            onError: () => {
                toast.error("Xatolik yuz berdi!", {
                    description: "Maydonlarni tekshirib, qaytadan urinib ko'ring.",
                });
            },
        });
    };

    return (
        <AuthenticatedLayout header={<h2>Menyular</h2>}>
            <Head title={`Menyuni o'zgartirish - ${menu.name.uz}`} />

            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Menyuni tahrirlash"
                    description={menu.name.uz}
                    backHref={route("menus.index")}
                />

                <MenuFields data={data} setData={setData} errors={errors} />

                <FormActions
                    cancelHref={route("menus.index")}
                    processing={processing}
                    submitLabel="O'zgarishlarni saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Edit;
