import { cn } from "@/lib/utils";
import { LOCALE_LABELS, LOCALES, Locale, Translations } from "@/lib/i18n";
import { useEffect, useState } from "react";

type Errors = Partial<Record<string, string>>;

/** "name.ru" xatosi; o'zbekcha uchun eski "name" kaliti ham hisobga olinadi */
export const localeError = (
    errors: Errors,
    field: string,
    locale: Locale,
): string | undefined =>
    errors[`${field}.${locale}`] ?? (locale === "uz" ? errors[field] : undefined);

const isFilled = (html: string) =>
    html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim() !== "";

/**
 * Formadagi tarjima qilinadigan maydonlar uchun umumiy til holati.
 * Xato chiqqanda xatoli tilga avtomatik o'tadi.
 */
export function useLocaleTabs(
    values: Translations[],
    errors: Errors,
    fields: string[],
) {
    const [locale, setLocale] = useState<Locale>("uz");

    const invalid = Object.fromEntries(
        LOCALES.map((l) => [l, fields.some((f) => !!localeError(errors, f, l))]),
    ) as Record<Locale, boolean>;

    const filled = Object.fromEntries(
        LOCALES.map((l) => [l, values.some((v) => isFilled(v?.[l] ?? ""))]),
    ) as Record<Locale, boolean>;

    const errorKey = Object.keys(errors).join("|");
    useEffect(() => {
        if (invalid[locale]) return;
        const first = LOCALES.find((l) => invalid[l]);
        if (first) setLocale(first);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [errorKey]);

    return { locale, setLocale, invalid, filled };
}

interface Props {
    value: Locale;
    onChange: (locale: Locale) => void;
    filled: Record<Locale, boolean>;
    invalid: Record<Locale, boolean>;
}

/** O'zbekcha · Русский · English — har birida to'ldirilganlik belgisi */
export function LocaleTabs({ value, onChange, filled, invalid }: Props) {
    return (
        <div
            role="tablist"
            aria-label="Kontent tili"
            className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5"
        >
            {LOCALES.map((code) => {
                const active = code === value;
                return (
                    <button
                        key={code}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(code)}
                        title={
                            invalid[code]
                                ? "Xatoni tuzating"
                                : filled[code]
                                  ? "To'ldirilgan"
                                  : code === "uz"
                                    ? "Asosiy til — to'ldirilishi shart"
                                    : "Kiritilmagan — o'zbekcha matn ko'rsatiladi"
                        }
                        className={cn(
                            "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors",
                            active
                                ? "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200"
                                : "text-gray-500 hover:text-gray-800",
                        )}
                    >
                        <span
                            aria-hidden="true"
                            className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                invalid[code]
                                    ? "bg-red-500"
                                    : filled[code]
                                      ? "bg-emerald-500"
                                      : "bg-gray-300",
                            )}
                        />
                        <span className="sm:hidden">
                            {LOCALE_LABELS[code].short}
                        </span>
                        <span className="hidden sm:inline">
                            {LOCALE_LABELS[code].name}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}

/** Ko'rish sahifalari uchun: qaysi tillar to'ldirilganini ko'rsatadi */
export function LocaleBadges({ value }: { value: Translations }) {
    return (
        <span className="inline-flex gap-1">
            {LOCALES.map((code) => (
                <span
                    key={code}
                    className={cn(
                        "rounded px-1.5 py-0.5 text-[10px] font-bold",
                        isFilled(value[code] ?? "")
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                            : "bg-gray-50 text-gray-400 ring-1 ring-gray-200",
                    )}
                >
                    {LOCALE_LABELS[code].short}
                </span>
            ))}
        </span>
    );
}

/** Ko'rish sahifalari uchun: tanlangan tildagi qiymat, bo'sh bo'lsa o'zbekcha */
export function useViewLocale(values: Translations[]) {
    const [locale, setLocale] = useState<Locale>("uz");
    const filled = Object.fromEntries(
        LOCALES.map((l) => [l, values.some((v) => isFilled(v?.[l] ?? ""))]),
    ) as Record<Locale, boolean>;
    const none = { uz: false, ru: false, en: false };
    const pick = (v: Translations) => (v?.[locale] || v?.uz || "") as string;

    const tabs = (
        <LocaleTabs value={locale} onChange={setLocale} filled={filled} invalid={none} />
    );

    return { locale, pick, tabs };
}
