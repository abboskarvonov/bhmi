import DeleteModal from "@/Components/Custom/DeleteModal";
import { FormHeader } from "@/Components/Custom/Form";
import { Button } from "@/Components/ui/button";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { BoardGroup, BoardMember } from "@/types/board";
import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import { FiEdit2, FiExternalLink, FiPlus, FiStar, FiTrash2 } from "react-icons/fi";
import { toast } from "sonner";
import { GROUP_LABELS } from "./BoardMemberFields";

function Index({ members }: { members: BoardMember[] }) {
    const [deleting, setDeleting] = useState<BoardMember | null>(null);

    const confirmDelete = () => {
        if (!deleting) return;
        router.delete(route("board-members.destroy", deleting.id), {
            preserveScroll: true,
            onSuccess: () => toast.success("Aʼzo oʻchirildi"),
            onFinish: () => setDeleting(null),
        });
    };

    return (
        <AuthenticatedLayout header={<h2>Tahririyat aʼzolari</h2>}>
            <Head title="Tahririyat aʼzolari" />

            <div className="space-y-6">
                <FormHeader
                    title="Tahririyat aʼzolari"
                    description="Saytdagi “Tahririyat aʼzolari” sahifasidagi kartalar. Tartib raqami boʻyicha saralanadi."
                    backHref={route("dashboard")}
                    actions={
                        <>
                            <Button asChild variant="outline" className="rounded-xl">
                                <a href={route("members")} target="_blank" rel="noopener">
                                    <FiExternalLink className="h-4 w-4" />
                                    Saytda koʻrish
                                </a>
                            </Button>
                            <Button asChild className="rounded-xl">
                                <Link href={route("board-members.create")}>
                                    <FiPlus className="h-4 w-4" />
                                    Aʼzo qoʻshish
                                </Link>
                            </Button>
                        </>
                    }
                />

                {(Object.keys(GROUP_LABELS) as BoardGroup[]).map((group) => {
                    const list = members.filter((m) => m.group === group);
                    return (
                        <section
                            key={group}
                            className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm"
                        >
                            <div className="flex items-baseline justify-between gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
                                <div>
                                    <h2 className="font-semibold text-gray-900">
                                        {GROUP_LABELS[group].title}
                                    </h2>
                                    <p className="text-sm text-gray-500">{GROUP_LABELS[group].hint}</p>
                                </div>
                                <span className="text-sm tabular-nums text-gray-400">{list.length}</span>
                            </div>

                            {list.length === 0 ? (
                                <p className="px-6 py-8 text-center text-sm text-gray-400">
                                    Hozircha aʼzo yoʻq
                                </p>
                            ) : (
                                <ul className="divide-y divide-gray-100">
                                    {list.map((m) => (
                                        <li key={m.id} className="flex items-center gap-4 px-5 py-3 sm:px-6">
                                            <span className="w-8 shrink-0 text-right text-xs tabular-nums text-gray-400">
                                                {m.sort_order}
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <p className="flex items-center gap-1.5 truncate text-sm font-medium text-gray-900">
                                                    {m.is_featured && (
                                                        <FiStar className="h-3.5 w-3.5 shrink-0 text-amber-500" title="Katta karta" />
                                                    )}
                                                    {m.name}
                                                </p>
                                                <p className="truncate text-xs text-gray-500">
                                                    {[m.position, m.degree, m.affiliation].filter(Boolean).join(" · ")}
                                                </p>
                                            </div>
                                            <div className="flex shrink-0 gap-1">
                                                <Button asChild variant="ghost" size="icon" className="h-8 w-8 text-gray-500" title="Tahrirlash">
                                                    <Link href={route("board-members.edit", m.id)}>
                                                        <FiEdit2 className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-red-600 hover:bg-red-50 hover:text-red-700"
                                                    title="Oʻchirish"
                                                    onClick={() => setDeleting(m)}
                                                >
                                                    <FiTrash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    );
                })}
            </div>

            <DeleteModal
                isOpen={!!deleting}
                onClose={() => setDeleting(null)}
                onConfirm={confirmDelete}
                itemName={deleting?.name}
            />
        </AuthenticatedLayout>
    );
}

export default Index;
