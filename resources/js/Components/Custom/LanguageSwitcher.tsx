import { cn } from "@/lib/utils";
import { LOCALE_LABELS, LOCALES, useTrans } from "@/lib/i18n";
import { router } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { FiCheck, FiChevronDown, FiGlobe } from "react-icons/fi";

const switchTo = (locale: string) =>
    router.get(route("locale.switch", locale), {}, { preserveScroll: true });

interface Props {
    /** "dark" — yashil header ustida, "light" — oq fonda (admin topbar) */
    tone?: "dark" | "light";
    className?: string;
}

/** Ochiladigan til tanlagich */
export function LanguageSwitcher({ tone = "dark", className }: Props) {
    const { locale, t } = useTrans();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const close = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) setOpen(false);
        };
        const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.addEventListener("mousedown", close);
        document.addEventListener("keydown", esc);
        return () => {
            document.removeEventListener("mousedown", close);
            document.removeEventListener("keydown", esc);
        };
    }, [open]);

    return (
        <div ref={ref} className={cn("relative", className)}>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={t("Tilni tanlash")}
                className={cn(
                    "flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors",
                    tone === "dark"
                        ? "border border-white/20 bg-white/10 text-emerald-50 backdrop-blur-sm hover:bg-white/20 hover:text-white"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                )}
            >
                <FiGlobe className="h-4 w-4" aria-hidden="true" />
                {LOCALE_LABELS[locale].short}
                <FiChevronDown
                    className={cn(
                        "h-3 w-3 opacity-70 transition-transform",
                        open && "rotate-180",
                    )}
                    aria-hidden="true"
                />
            </button>

            {open && (
                <ul
                    role="listbox"
                    aria-label={t("Tilni tanlash")}
                    className="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 text-sm shadow-lg"
                >
                    {LOCALES.map((code) => (
                        <li key={code} role="option" aria-selected={code === locale}>
                            <button
                                type="button"
                                onClick={() => {
                                    setOpen(false);
                                    if (code !== locale) switchTo(code);
                                }}
                                className={cn(
                                    "flex w-full items-center gap-2.5 px-3 py-2 text-left transition-colors hover:bg-emerald-50",
                                    code === locale
                                        ? "font-semibold text-emerald-800"
                                        : "text-gray-700",
                                )}
                            >
                                <span className="w-6 text-[11px] font-bold text-gray-400">
                                    {LOCALE_LABELS[code].short}
                                </span>
                                <span className="flex-1">
                                    {LOCALE_LABELS[code].name}
                                </span>
                                {code === locale && (
                                    <FiCheck className="h-4 w-4 text-emerald-600" />
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

/** Mobil menyu uchun: UZ | RU | EN segment tugmalari */
export function LanguageSegments({ className }: { className?: string }) {
    const { locale, t } = useTrans();

    return (
        <div
            role="group"
            aria-label={t("Tilni tanlash")}
            className={cn(
                "grid grid-cols-3 gap-1 rounded-xl border border-white/15 bg-white/5 p-1",
                className,
            )}
        >
            {LOCALES.map((code) => (
                <button
                    key={code}
                    type="button"
                    aria-pressed={code === locale}
                    onClick={() => code !== locale && switchTo(code)}
                    className={cn(
                        "rounded-lg py-2 text-xs font-semibold transition-colors",
                        code === locale
                            ? "bg-white text-emerald-900"
                            : "text-emerald-100 hover:bg-white/10",
                    )}
                >
                    {LOCALE_LABELS[code].name}
                </button>
            ))}
        </div>
    );
}
