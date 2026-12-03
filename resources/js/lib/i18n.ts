import { usePage } from "@inertiajs/react";
import { enUS, ru, uz } from "date-fns/locale";
import { useCallback } from "react";

export type Locale = "uz" | "ru" | "en";
export type Translations = Record<Locale, string>;

export const LOCALES: Locale[] = ["uz", "ru", "en"];

export const LOCALE_LABELS: Record<Locale, { short: string; name: string }> = {
    uz: { short: "UZ", name: "Ōzbekça" },
    ru: { short: "RU", name: "Русский" },
    en: { short: "EN", name: "English" },
};

const DATE_LOCALES = { uz, ru, en: enUS };
const OG_LOCALES: Record<Locale, string> = {
    uz: "uz_UZ",
    ru: "ru_RU",
    en: "en_US",
};

export const emptyTranslations = (): Translations => ({ uz: "", ru: "", en: "" });

/** Server {uz, ru, en} yuboradi; eski/string qiymat bo'lsa ham xavfsiz o'giramiz */
export const toTranslations = (value: unknown): Translations => {
    if (value && typeof value === "object") {
        const v = value as Partial<Translations>;
        return { uz: v.uz ?? "", ru: v.ru ?? "", en: v.en ?? "" };
    }
    return { ...emptyTranslations(), uz: typeof value === "string" ? value : "" };
};

/**
 * Interfeys matnlari: t("Jurnal haqida") → joriy tildagi tarjima.
 * Kalit — o'zbekcha matn; tarjima topilmasa kalitning o'zi qaytadi.
 * Parametrlar: t(":count ta maqola", { count: 5 })
 */
export function useTrans() {
    const { locale, translations } = usePage().props;

    const t = useCallback(
        (key: string, params?: Record<string, string | number>) => {
            let text = translations?.[key] || key;
            if (params) {
                for (const [name, value] of Object.entries(params)) {
                    text = text.split(`:${name}`).join(String(value));
                }
            }
            return text;
        },
        [translations],
    );

    const current = (locale ?? "uz") as Locale;

    return {
        t,
        locale: current,
        dateLocale: DATE_LOCALES[current],
        ogLocale: OG_LOCALES[current],
    };
}
