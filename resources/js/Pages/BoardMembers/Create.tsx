import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { emptyTranslations } from "@/lib/i18n";
import { Head, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import BoardMemberFields, { BoardMemberFormData } from "./BoardMemberFields";

function Create({ nextOrder }: { nextOrder: number }) {
    const { data, setData, post, errors, processing } = useForm<BoardMemberFormData>({
        group: "member",
        name: emptyTranslations(),
        position: emptyTranslations(),
        degree: emptyTranslations(),
        affiliation: emptyTranslations(),
        is_featured: false,
        sort_order: nextOrder,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("board-members.store"), {
            onError: () =>
                toast.error("Xatolik yuz berdi!", {
                    description: "Maydonlarni tekshirib, qaytadan urinib koʻring.",
                }),
        });
    };

    return (
        <AuthenticatedLayout header={<h2>Tahririyat aʼzolari</h2>}>
            <Head title="Aʼzo qoʻshish" />
            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Yangi aʼzo"
                    description="Tahririyat aʼzosi maʼlumotlarini uch tilda kiriting."
                    backHref={route("board-members.index")}
                />
                <BoardMemberFields data={data} setData={setData} errors={errors} />
                <FormActions
                    cancelHref={route("board-members.index")}
                    processing={processing}
                    submitLabel="Saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Create;
