import { FormHeader } from "@/Components/Custom/Form";
import { Button } from "@/Components/ui/button";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { cn } from "@/lib/utils";
import { Head, router, useForm } from "@inertiajs/react";
import { DragEvent, useEffect, useRef, useState } from "react";
import { FiAlertCircle, FiRotateCcw, FiSave, FiUploadCloud, FiX } from "react-icons/fi";

interface Props {
    hero_image: string;
    hero_is_custom: boolean;
    default_hero_image: string;
}

const ACCEPT = "image/jpeg,image/png,image/webp";
const MAX_MB = 4;

function HeroImageCard({ hero_image, hero_is_custom }: Props) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [dragging, setDragging] = useState(false);
    const [resetting, setResetting] = useState(false);
    const { data, setData, post, processing, progress, errors, reset, clearErrors } =
        useForm<{ image: File | null }>({ image: null });

    // Tanlangan faylni yuklashdan oldin koʻrsatish
    const [preview, setPreview] = useState<string | null>(null);
    useEffect(() => {
        if (!data.image) return setPreview(null);
        const url = URL.createObjectURL(data.image);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [data.image]);

    const pick = (file: File | undefined) => {
        if (!file) return;
        clearErrors();
        setData("image", file);
    };

    const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setDragging(false);
        pick(e.dataTransfer.files?.[0]);
    };

    const cancel = () => {
        reset();
        clearErrors();
        if (inputRef.current) inputRef.current.value = "";
    };

    const save = () => {
        post(route("settings.hero.update"), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: cancel,
        });
    };

    const restoreDefault = () => {
        setResetting(true);
        router.delete(route("settings.hero.destroy"), {
            preserveScroll: true,
            onFinish: () => setResetting(false),
        });
    };

    return (
        <section className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
            <div className="border-b border-gray-100 p-4 sm:p-5">
                <h2 className="font-semibold text-gray-900">Bosh sahifa hero rasmi</h2>
                <p className="mt-0.5 text-sm text-gray-500">
                    Bosh sahifaning yuqori qismida, oʻng tomonda koʻrinadi. Tik (portret) rasm
                    mos keladi, masalan jurnal muqovasi — taxminan 480×520 px yoki kattaroq.
                </p>
            </div>

            <div className="grid gap-6 p-4 sm:p-5 md:grid-cols-[minmax(0,260px)_1fr]">
                {/* Koʻrinish */}
                <figure className="space-y-2">
                    <div className="relative overflow-hidden rounded-xl bg-emerald-950 p-1.5 ring-1 ring-gray-200">
                        <img
                            src={preview ?? hero_image}
                            alt="Hero rasmi"
                            className="aspect-[12/13] w-full rounded-lg object-cover"
                        />
                        {preview && (
                            <span className="absolute left-3 top-3 rounded-md bg-sky-600 px-2 py-0.5 text-[11px] font-semibold text-white shadow">
                                Yangi — hali saqlanmagan
                            </span>
                        )}
                    </div>
                    <figcaption className="text-xs text-gray-500">
                        {preview
                            ? data.image?.name
                            : hero_is_custom
                              ? "Joriy rasm (yuklangan)"
                              : "Joriy rasm (standart)"}
                    </figcaption>
                </figure>

                {/* Yuklash */}
                <div className="flex flex-col gap-4">
                    <label
                        onDragOver={(e) => {
                            e.preventDefault();
                            setDragging(true);
                        }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={handleDrop}
                        className={cn(
                            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors",
                            dragging
                                ? "border-emerald-400 bg-emerald-50"
                                : "border-gray-200 hover:border-emerald-300 hover:bg-gray-50",
                        )}
                    >
                        <FiUploadCloud className="h-8 w-8 text-emerald-600" aria-hidden="true" />
                        <span className="text-sm font-medium text-gray-900">
                            Rasmni shu yerga tashlang yoki tanlang
                        </span>
                        <span className="text-xs text-gray-500">
                            JPG, PNG yoki WEBP, {MAX_MB} MB gacha
                        </span>
                        <input
                            ref={inputRef}
                            type="file"
                            accept={ACCEPT}
                            className="sr-only"
                            onChange={(e) => pick(e.target.files?.[0])}
                        />
                    </label>

                    {errors.image && (
                        <p className="flex items-center gap-1.5 text-sm text-red-600">
                            <FiAlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {errors.image}
                        </p>
                    )}

                    {progress && (
                        <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                            <div
                                className="h-full bg-emerald-600 transition-[width]"
                                style={{ width: `${progress.percentage ?? 0}%` }}
                            />
                        </div>
                    )}

                    <div className="mt-auto flex flex-wrap justify-end gap-2">
                        {data.image ? (
                            <>
                                <Button type="button" variant="ghost" onClick={cancel} disabled={processing}>
                                    <FiX className="h-4 w-4" />
                                    Bekor qilish
                                </Button>
                                <Button type="button" onClick={save} disabled={processing}>
                                    <FiSave className="h-4 w-4" />
                                    {processing ? "Yuklanmoqda..." : "Saqlash"}
                                </Button>
                            </>
                        ) : (
                            hero_is_custom && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={restoreDefault}
                                    disabled={resetting}
                                >
                                    <FiRotateCcw className="h-4 w-4" />
                                    Standart rasmga qaytarish
                                </Button>
                            )
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function Index(props: Props) {
    return (
        <AuthenticatedLayout header={<h2>Sayt sozlamalari</h2>}>
            <Head title="Sayt sozlamalari" />

            <div className="space-y-6">
                <FormHeader
                    title="Sayt sozlamalari"
                    description="Bosh sahifa koʻrinishini boshqarish."
                    backHref={route("dashboard")}
                />
                <HeroImageCard {...props} />
            </div>
        </AuthenticatedLayout>
    );
}
