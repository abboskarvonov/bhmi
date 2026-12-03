import { FormHeader } from "@/Components/Custom/Form";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { LOCALE_LABELS, LOCALES, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Head, router } from "@inertiajs/react";
import { useMemo, useState } from "react";
import { FiRotateCcw, FiSave, FiSearch } from "react-icons/fi";

interface Item {
    key: string;
    customized: boolean;
    uz: string;
    ru: string;
    en: string;
}

type Filter = "all" | "missing" | "customized";

const FILTERS: { value: Filter; label: string }[] = [
    { value: "all", label: "Barchasi" },
    { value: "missing", label: "Tarjimasi yo'q" },
    { value: "customized", label: "O'zgartirilgan" },
];

const isMissing = (item: Item) => LOCALES.some((l) => !item[l]?.trim());

function Row({ item }: { item: Item }) {
    const [values, setValues] = useState<Record<Locale, string>>({
        uz: item.uz,
        ru: item.ru,
        en: item.en,
    });
    const [saving, setSaving] = useState(false);
    const dirty = LOCALES.some((l) => values[l] !== item[l]);

    const save = () => {
        setSaving(true);
        router.put(
            route("translations.update"),
            { key: item.key, ...values },
            {
                preserveScroll: true,
                preserveState: true,
                onFinish: () => setSaving(false),
            },
        );
    };

    const reset = () => {
        router.delete(route("translations.reset"), {
            data: { key: item.key },
            preserveScroll: true,
            preserveState: true,
        });
    };

    return (
        <li className="space-y-3 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
                <p className="min-w-0 break-words text-xs text-gray-500">
                    <span className="mr-1.5 font-mono text-[10px] uppercase tracking-wide text-gray-400">
                        Kalit
                    </span>
                    {item.key}
                </p>
                {item.customized && (
                    <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 ring-1 ring-amber-200">
                        O'zgartirilgan
                    </span>
                )}
            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                {LOCALES.map((locale) => (
                    <label key={locale} className="block space-y-1">
                        <span className="text-[11px] font-semibold text-gray-500">
                            {LOCALE_LABELS[locale].name}
                        </span>
                        <textarea
                            lang={locale}
                            rows={Math.min(5, Math.max(1, Math.ceil(item.key.length / 45)))}
                            value={values[locale]}
                            onChange={(e) =>
                                setValues((v) => ({ ...v, [locale]: e.target.value }))
                            }
                            className={cn(
                                "w-full resize-y rounded-lg border px-3 py-2 text-sm text-gray-800 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500",
                                values[locale].trim()
                                    ? "border-gray-200 bg-white"
                                    : "border-amber-300 bg-amber-50/50",
                            )}
                        />
                    </label>
                ))}
            </div>

            {(dirty || item.customized) && (
                <div className="flex justify-end gap-2">
                    {item.customized && !dirty && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={reset}
                            className="text-gray-500"
                        >
                            <FiRotateCcw className="h-3.5 w-3.5" />
                            Standart matnga qaytarish
                        </Button>
                    )}
                    {dirty && (
                        <>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    setValues({ uz: item.uz, ru: item.ru, en: item.en })
                                }
                            >
                                Bekor qilish
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                onClick={save}
                                disabled={saving}
                            >
                                <FiSave className="h-3.5 w-3.5" />
                                {saving ? "Saqlanmoqda..." : "Saqlash"}
                            </Button>
                        </>
                    )}
                </div>
            )}
        </li>
    );
}

function Index({ items }: { items: Item[] }) {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<Filter>("all");

    const counts = useMemo(
        () => ({
            all: items.length,
            missing: items.filter(isMissing).length,
            customized: items.filter((i) => i.customized).length,
        }),
        [items],
    );

    const visible = useMemo(() => {
        const q = search.trim().toLowerCase();
        return items.filter((item) => {
            if (filter === "missing" && !isMissing(item)) return false;
            if (filter === "customized" && !item.customized) return false;
            if (!q) return true;
            return [item.key, item.uz, item.ru, item.en].some((v) =>
                v?.toLowerCase().includes(q),
            );
        });
    }, [items, search, filter]);

    return (
        <AuthenticatedLayout header={<h2>Tarjimalar</h2>}>
            <Head title="Tarjimalar" />

            <div className="space-y-6">
                <FormHeader
                    title="Sayt interfeysi tarjimalari"
                    description="Menyu, tugmalar, sarlavhalar va boshqa statik matnlar. Maqola, jurnal va sahifa kontenti esa o'z bo'limida uch tilda kiritiladi."
                    backHref={route("dashboard")}
                />

                <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
                    <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                        <div className="relative w-full sm:max-w-sm">
                            <FiSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <Input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Matn bo'yicha qidirish..."
                                className="pl-9"
                                aria-label="Tarjimalarni qidirish"
                            />
                        </div>
                        <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5">
                            {FILTERS.map((f) => (
                                <button
                                    key={f.value}
                                    type="button"
                                    onClick={() => setFilter(f.value)}
                                    aria-pressed={filter === f.value}
                                    className={cn(
                                        "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                                        filter === f.value
                                            ? "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200"
                                            : "text-gray-500 hover:text-gray-800",
                                    )}
                                >
                                    {f.label}
                                    <span className="ml-1.5 tabular-nums text-gray-400">
                                        {counts[f.value]}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {visible.length > 0 ? (
                        <ul className="divide-y divide-gray-100">
                            {visible.map((item) => (
                                <Row
                                    key={`${item.key}|${item.uz}|${item.ru}|${item.en}`}
                                    item={item}
                                />
                            ))}
                        </ul>
                    ) : (
                        <p className="px-5 py-16 text-center text-sm text-gray-500">
                            Hech narsa topilmadi.
                        </p>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

export default Index;
