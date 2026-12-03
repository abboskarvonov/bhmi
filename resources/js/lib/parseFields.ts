import DOMPurify from "dompurify";

/**
 * "<p><strong>Nomi:</strong> qiymat</p>" koʻrinishidagi matnni maydonlarga ajratadi
 * ("Tahririyat nizomi" sahifasi uchun). Qolgan paragraflar — `extra`.
 * Qiymatda ";" boʻlsa — roʻyxat (`items`), masalan ixtisosliklar.
 */
export interface InfoField {
    label: string;
    html: string;
    text: string;
    items: string[];
}

export function parseFields(html: string | null | undefined): { fields: InfoField[]; extra: string[] } | null {
    if (!html || typeof window === "undefined") return null;

    const doc = new DOMParser().parseFromString(
        DOMPurify.sanitize(html.replace(/\\n/g, "")),
        "text/html",
    );

    const fields: InfoField[] = [];
    const extra: string[] = [];

    doc.body.querySelectorAll(":scope > *").forEach((el) => {
        const text = el.textContent?.replace(/ /g, " ").trim() ?? "";
        if (!text) return;

        const first = el.firstElementChild;
        const label = first?.textContent?.trim() ?? "";
        const isField =
            first &&
            ["STRONG", "B"].includes(first.tagName) &&
            /:$/.test(label) &&
            el.innerHTML.trim().startsWith(first.outerHTML);

        if (!isField) {
            extra.push(el.innerHTML);
            return;
        }

        const clone = el.cloneNode(true) as Element;
        clone.firstElementChild?.remove();
        const value = clone.textContent?.replace(/ /g, " ").trim() ?? "";

        fields.push({
            label: label.replace(/:$/, "").trim(),
            html: clone.innerHTML.replace(/^(\s|&nbsp;)+/, "").trim(),
            text: value,
            items: value.includes(";")
                ? value.replace(/\.$/, "").split(";").map((s) => s.trim()).filter(Boolean)
                : [],
        });
    });

    return fields.length >= 2 ? { fields, extra } : null;
}

export interface GroupedFields {
    intro: string[];
    /** Qisqa qiymatlar — fakt kartalari (ISSN, tillar...) */
    facts: InfoField[];
    /** Uzun matnlar — eʼtirof/izoh kartalari */
    highlights: InfoField[];
    /** ";" bilan ajratilgan roʻyxatlar — ixtisosliklar */
    lists: InfoField[];
}

/** "Jurnal haqida" matnini bosh sahifa va "Biz haqimizda" kartalari uchun guruhlaydi */
export function groupFields(html: string | null | undefined): GroupedFields | null {
    const parsed = parseFields(html);
    if (!parsed) return null;

    return {
        intro: parsed.extra,
        lists: parsed.fields.filter((f) => f.items.length > 1),
        highlights: parsed.fields.filter((f) => f.items.length <= 1 && f.text.length > 90),
        facts: parsed.fields.filter((f) => f.items.length <= 1 && f.text.length <= 90),
    };
}

/** "08.00.01 – Iqtisodiyot nazariyasi" → { code, name } */
export function splitCode(item: string) {
    const m = item.match(/^([\d.]+)\s*[–—-]\s*(.+)$/);
    return m ? { code: m[1], name: m[2] } : { code: null, name: item };
}
