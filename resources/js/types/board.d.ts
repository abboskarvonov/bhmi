import { Translations } from "@/lib/i18n";

export type BoardGroup = "editorial" | "leadership" | "member";

/** Ommaviy sahifa uchun (joriy tilda) */
export interface BoardMember {
    id: number;
    group: BoardGroup;
    position: string | null;
    name: string;
    degree: string | null;
    affiliation: string | null;
    is_featured: boolean;
    sort_order: number;
}

/** Admin tahrirlash uchun (barcha tillar) */
export interface BoardMemberTranslated
    extends Omit<BoardMember, "position" | "name" | "degree" | "affiliation"> {
    position: Translations;
    name: Translations;
    degree: Translations;
    affiliation: Translations;
}
