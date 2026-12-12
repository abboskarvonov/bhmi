import { FormHeader } from "@/Components/Custom/Form";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { cn } from "@/lib/utils";
import { Head, router, useForm } from "@inertiajs/react";
import { DragEvent, useEffect, useRef, useState } from "react";
import {
    FiAlertCircle,
    FiEye,
    FiEyeOff,
    FiKey,
    FiRotateCcw,
    FiSave,
    FiTrash2,
    FiUploadCloud,
    FiX,
} from "react-icons/fi";

interface Props {
    hero_image: string;
    hero_is_custom: boolean;
    default_hero_image: string;
    api_keys: Record<Provider, string | null>;
}

type Provider = "openai" | "anthropic" | "telegram";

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

const PROVIDERS: { id: Provider; label: string; placeholder: string; hint: string }[] = [
    {
        id: "openai",
        label: "ChatGPT (OpenAI) API kaliti",
        placeholder: "sk-...",
        hint: "platform.openai.com → API keys",
    },
    {
        id: "anthropic",
        label: "Claude (Anthropic) API kaliti",
        placeholder: "sk-ant-...",
        hint: "console.anthropic.com → API keys",
    },
    {
        id: "telegram",
        label: "Telegram bot tokeni",
        placeholder: "123456789:ABC...",
        hint: "Telegram'da @BotFather → /newbot yoki /token",
    },
];

function ApiKeysCard({ api_keys }: Pick<Props, "api_keys">) {
    const [visible, setVisible] = useState<Record<Provider, boolean>>({
        openai: false,
        anthropic: false,
        telegram: false,
    });
    const [removing, setRemoving] = useState<Provider | null>(null);
    const { data, setData, put, processing, errors, reset, clearErrors } = useForm<Record<Provider, string>>({
        openai: "",
        anthropic: "",
        telegram: "",
    });

    const dirty = Object.values(data).some((v) => v.trim() !== "");

    const save = () => {
        put(route("settings.apiKeys.update"), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const remove = (provider: Provider) => {
        setRemoving(provider);
        router.delete(route("settings.apiKeys.destroy", provider), {
            preserveScroll: true,
            onFinish: () => setRemoving(null),
        });
    };

    return (
        <section className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
            <div className="border-b border-gray-100 p-4 sm:p-5">
                <h2 className="font-semibold text-gray-900">API kalitlari</h2>
                <p className="mt-0.5 text-sm text-gray-500">
                    Kalitlar bazada shifrlangan holda saqlanadi va bu yerda toʻliq koʻrsatilmaydi.
                    Oʻzgartirish uchun yangi kalitni kiriting; boʻsh qoldirilgan maydon oʻzgarmaydi.
                </p>
            </div>

            <form
                className="space-y-5 p-4 sm:p-5"
                onSubmit={(e) => {
                    e.preventDefault();
                    save();
                }}
            >
                {PROVIDERS.map(({ id, label, placeholder, hint }) => {
                    const current = api_keys[id];
                    return (
                        <div key={id} className="space-y-1.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <label htmlFor={`api-${id}`} className="text-sm font-medium text-gray-900">
                                    {label}
                                </label>
                                {current ? (
                                    <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                                        <FiKey className="h-3 w-3" aria-hidden="true" />
                                        Saqlangan: <span className="font-mono">{current}</span>
                                    </span>
                                ) : (
                                    <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                                        Kiritilmagan
                                    </span>
                                )}
                            </div>
                            <div className="flex gap-2">
                                <div className="relative flex-1">
                                    <Input
                                        id={`api-${id}`}
                                        type={visible[id] ? "text" : "password"}
                                        autoComplete="off"
                                        spellCheck={false}
                                        placeholder={current ? "Yangi kalit bilan almashtirish" : placeholder}
                                        value={data[id]}
                                        onChange={(e) => {
                                            clearErrors(id);
                                            setData(id, e.target.value);
                                        }}
                                        className="pr-10 font-mono"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setVisible((v) => ({ ...v, [id]: !v[id] }))}
                                        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-gray-400 hover:text-gray-600"
                                        aria-label={visible[id] ? "Yashirish" : "Koʻrsatish"}
                                    >
                                        {visible[id] ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                                    </button>
                                </div>
                                {current && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => remove(id)}
                                        disabled={removing === id}
                                        aria-label={`${label}ni oʻchirish`}
                                    >
                                        <FiTrash2 className="h-4 w-4" />
                                        <span className="hidden sm:inline">Oʻchirish</span>
                                    </Button>
                                )}
                            </div>
                            {errors[id] ? (
                                <p className="flex items-center gap-1.5 text-sm text-red-600">
                                    <FiAlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    {errors[id]}
                                </p>
                            ) : (
                                <p className="text-xs text-gray-500">{hint}</p>
                            )}
                        </div>
                    );
                })}

                <div className="flex justify-end gap-2">
                    {dirty && (
                        <Button type="button" variant="ghost" onClick={() => reset()} disabled={processing}>
                            <FiX className="h-4 w-4" />
                            Bekor qilish
                        </Button>
                    )}
                    <Button type="submit" disabled={!dirty || processing}>
                        <FiSave className="h-4 w-4" />
                        {processing ? "Saqlanmoqda..." : "Saqlash"}
                    </Button>
                </div>
            </form>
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
                    description="Bosh sahifa koʻrinishi va API kalitlarini boshqarish."
                    backHref={route("dashboard")}
                />
                <HeroImageCard {...props} />
                <ApiKeysCard api_keys={props.api_keys} />
            </div>
        </AuthenticatedLayout>
    );
}
