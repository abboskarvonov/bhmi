import DOMPurify from "dompurify";

/**
 * "Maqola talablari" matnini (admin RichEditor'da yozilgan HTML) kartalar uchun qismlarga ajratadi:
 *  - markazlashgan qalin paragraf      → murojaat (greeting)
 *  - "<strong>1.</strong> matn"        → talab (rule)
 *  - butunlay qalin paragraf           → maqola tuzilmasi boʻlimi (oldingi talab — uning kirish matni)
 *  - "• matn"                          → joriy talab/boʻlimning roʻyxat bandi
 *  - oʻngga tekislangan paragraf       → imzo
 *  - oxirgi talabdan keyingi matn      → muhim eslatma
 * Tuzilma topilmasa null qaytadi — sahifa oddiy matn koʻrinishida chiqadi.
 */

export interface RequirementRule {
    html: string;
    bullets: string[];
}

export interface StructureSection {
    title: string;
    subtitle: string | null;
    body: string[];
    bullets: string[];
    /** Roʻyxatdan keyin kelgan paragraflar (asl tartib saqlanadi) */
    after: string[];
}

export interface ParsedRequirements {
    greeting: string | null;
    intro: string[];
    rules: RequirementRule[];
    structure: { lead: string; sections: StructureSection[] } | null;
    notes: string[];
    signature: string | null;
}

interface RuleDraft extends RequirementRule {
    extra: string[];
}

const NUMBER = /^\d+\s*[.)]$/;
const BULLET = /^[•·\-–]\s*/;

const align = (el: Element) =>
    (el as HTMLElement).style?.textAlign || el.getAttribute("align") || "";

const isWholeStrong = (el: Element) => {
    const strong = el.querySelector("strong, b");
    return (
        !!strong &&
        el.children.length === 1 &&
        strong.textContent?.trim() === el.textContent?.trim()
    );
};

const stripBullet = (html: string) =>
    html.replace(/^(\s|&nbsp;)*[•·]\s*(&nbsp;|\s)*/, "").trim();

function splitTitle(text: string) {
    const m = text.match(/^(.*?)\s*\(([^)]+)\)\s*:?$/);
    return m ? { title: m[1], subtitle: m[2] } : { title: text.replace(/:$/, ""), subtitle: null };
}

export function parseRequirements(html: string | null | undefined): ParsedRequirements | null {
    if (!html || typeof window === "undefined") return null;

    const doc = new DOMParser().parseFromString(
        DOMPurify.sanitize(html.replace(/\\n/g, "")),
        "text/html",
    );

    // ul/ol boʻlsa ham ishlaydi: har bir li — alohida "•" qator
    const blocks: Element[] = [];
    doc.body.childNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.tagName === "UL" || node.tagName === "OL") {
            node.querySelectorAll("li").forEach((li) => {
                const p = doc.createElement("p");
                p.innerHTML = "• " + li.innerHTML;
                blocks.push(p);
            });
        } else {
            blocks.push(node);
        }
    });

    const result: ParsedRequirements = {
        greeting: null,
        intro: [],
        rules: [],
        structure: null,
        notes: [],
        signature: null,
    };
    const rules: RuleDraft[] = [];
    let structureRule: RuleDraft | null = null;
    let section: StructureSection | null = null;
    let rule: RuleDraft | null = null;

    for (const el of blocks) {
        const text = el.textContent?.replace(/ /g, " ").trim() ?? "";
        if (!text) continue;

        const first = el.firstElementChild;
        const startsWithNumber =
            first &&
            ["STRONG", "B"].includes(first.tagName) &&
            NUMBER.test(first.textContent?.trim() ?? "") &&
            el.innerHTML.trim().startsWith(first.outerHTML);

        if (align(el) === "center" && !rules.length && !result.greeting) {
            result.greeting = text;
        } else if (align(el) === "right") {
            result.signature = text;
        } else if (startsWithNumber) {
            const clone = el.cloneNode(true) as Element;
            clone.firstElementChild?.remove();
            rule = { html: clone.innerHTML.replace(/^(\s|&nbsp;)+/, "").trim(), bullets: [], extra: [] };
            rules.push(rule);
            section = null;
        } else if (isWholeStrong(el) && rules.length) {
            // Birinchi boʻlim sarlavhasi — undan oldingi talab "tuzilma" kirish matni boʻladi
            if (!structureRule && rule) structureRule = rule;
            section = { ...splitTitle(text), body: [], bullets: [], after: [] };
            if (!result.structure) result.structure = { lead: structureRule?.html ?? "", sections: [] };
            result.structure.sections.push(section);
            rule = null;
        } else if (BULLET.test(text)) {
            const item = stripBullet(el.innerHTML);
            if (section) section.bullets.push(item);
            else if (rule) rule.bullets.push(item);
            else result.intro.push(item);
        } else if (section) {
            (section.bullets.length ? section.after : section.body).push(el.innerHTML);
        } else if (rule) {
            rule.extra.push(el.innerHTML);
        } else {
            result.intro.push(el.innerHTML);
        }
    }

    // Oxirgi talabdan keyingi paragraflar — umumiy eslatma
    const last = rules[rules.length - 1];
    if (last && last !== structureRule) {
        result.notes = last.extra;
        last.extra = [];
    }

    result.rules = rules
        .filter((r) => r !== structureRule)
        .map((r) => ({
            html: [r.html, ...r.extra].join("<br />"),
            bullets: r.bullets,
        }));

    return result.rules.length >= 2 ? result : null;
}
