import { FormActions, FormHeader, FormShell } from "@/Components/Custom/Form";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { toTranslations } from "@/lib/i18n";
import { BoardMemberTranslated } from "@/types/board";
import { Head, useForm } from "@inertiajs/react";
import { toast } from "sonner";
import BoardMemberFields, { BoardMemberFormData } from "./BoardMemberFields";

function Edit({ member }: { member: BoardMemberTranslated }) {
    const { data, setData, put, errors, processing } = useForm<BoardMemberFormData>({
        group: member.group,
        name: toTranslations(member.name),
        position: toTranslations(member.position),
        degree: toTranslations(member.degree),
        affiliation: toTranslations(member.affiliation),
        is_featured: member.is_featured,
        sort_order: member.sort_order,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route("board-members.update", member.id), {
            onError: () =>
                toast.error("Xatolik yuz berdi!", {
                    description: "Maydonlarni tekshirib, qaytadan urinib koʻring.",
                }),
        });
    };

    return (
        <AuthenticatedLayout header={<h2>Tahririyat aʼzolari</h2>}>
            <Head title={`Tahrirlash - ${member.name.uz}`} />
            <FormShell onSubmit={submit}>
                <FormHeader
                    title="Aʼzoni tahrirlash"
                    description={member.name.uz}
                    backHref={route("board-members.index")}
                />
                <BoardMemberFields data={data} setData={setData} errors={errors} />
                <FormActions
                    cancelHref={route("board-members.index")}
                    processing={processing}
                    submitLabel="Oʻzgarishlarni saqlash"
                />
            </FormShell>
        </AuthenticatedLayout>
    );
}

export default Edit;
