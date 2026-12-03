import { useTrans } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Article } from "@/types/article";
import { Link } from "@inertiajs/react";
import { format } from "date-fns";
import { FiArrowUpRight, FiBookOpen, FiFileText, FiUsers } from "react-icons/fi";

/** Sana plitkasi: katta kun raqami + oy va yil (tartib raqami oʻrniga) */
function DateTile({ date, size = "md" }: { date: Date | string; size?: "sm" | "md" }) {
    const { dateLocale } = useTrans();
    const d = new Date(date);
    if (Number.isNaN(d.getTime())) return null;

    return (
        <span
            className={cn(
                "flex shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl bg-white text-center ring-1 ring-emerald-100 transition-colors group-hover:ring-emerald-300",
                size === "md" ? "h-16 w-14" : "h-12 w-11",
            )}
        >
            <span
                className={cn(
                    "w-full bg-gradient-to-r from-emerald-700 to-teal-600 font-semibold uppercase leading-none text-white",
                    size === "md" ? "py-1 text-[10px]" : "py-0.5 text-[9px]",
                )}
            >
                {format(d, "LLL", { locale: dateLocale }).replace(".", "")}
            </span>
            <span
                className={cn(
                    "flex flex-1 items-center font-extrabold tabular-nums leading-none text-gray-900",
                    size === "md" ? "text-xl" : "text-base",
                )}
            >
                {format(d, "dd")}
            </span>
            {size === "md" && (
                <span className="pb-1 text-[10px] font-medium tabular-nums leading-none text-gray-400">
                    {format(d, "yyyy")}
                </span>
            )}
        </span>
    );
}

function JournalChip({ article, className }: { article: Article; className?: string }) {
    if (!article.journal?.name) return null;
    return (
        <span
            className={cn(
                "inline-flex max-w-full items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-800 ring-1 ring-emerald-100",
                className,
            )}
        >
            <FiBookOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{article.journal.name}</span>
        </span>
    );
}

/** Keng roʻyxat kartasi — "Maqolalar", jurnal soni va qidiruv sahifalari */
export function ArticleListCard({ article, showJournal = true }: { article: Article; showJournal?: boolean }) {
    const { t } = useTrans();

    return (
        <Link
            href={`/article/${article.slug}`}
            className="group relative flex gap-4 overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 sm:gap-5 sm:p-5"
        >
            {/* Hover'da chap tomondan chiqadigan yashil chiziq */}
            <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-emerald-500 to-teal-400 transition-transform duration-300 group-hover:scale-y-100" />

            <DateTile date={article.date} />

            <div className="min-w-0 flex-1">
                {showJournal && <JournalChip article={article} className="mb-2" />}
                <h3 className="line-clamp-3 text-[15px] font-bold leading-snug text-gray-900 transition-colors group-hover:text-emerald-800">
                    {article.name}
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                    <span className="flex min-w-0 items-center gap-1.5">
                        <FiUsers className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span className="line-clamp-1">{article.author}</span>
                    </span>
                    {article.pages && (
                        <span className="flex items-center gap-1.5">
                            <FiFileText className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                            {t("Sahifalar")}: {article.pages}
                        </span>
                    )}
                </div>
            </div>

            <span className="hidden h-9 w-9 shrink-0 items-center justify-center self-center rounded-full border border-gray-200 text-gray-400 transition-all duration-300 group-hover:rotate-45 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white sm:flex">
                <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
        </Link>
    );
}

/** Grid kartasi — bosh sahifa va oʻxshash maqolalar */
export function ArticleGridCard({ article }: { article: Article }) {
    const { t, dateLocale } = useTrans();
    const d = new Date(article.date);

    return (
        <Link
            href={`/article/${article.slug}`}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5"
        >
            {/* Yuqori bezak: hujjat varagʻi + sana */}
            <div className="relative flex items-center justify-between gap-3 overflow-hidden border-b border-gray-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 px-5 py-3.5">
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-60"
                    style={{
                        backgroundImage: "radial-gradient(circle, rgb(16 185 129 / 0.18) 1px, transparent 1px)",
                        backgroundSize: "14px 14px",
                    }}
                />
                <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm ring-1 ring-emerald-100 transition-all duration-300 group-hover:bg-emerald-700 group-hover:text-white">
                    <FiFileText className="h-4 w-4" aria-hidden="true" />
                </span>
                {!Number.isNaN(d.getTime()) && (
                    <span className="relative text-xs font-semibold tabular-nums text-emerald-800">
                        {format(d, "d MMM yyyy", { locale: dateLocale })}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-3 text-sm font-bold leading-snug text-gray-900 transition-colors group-hover:text-emerald-800">
                    {article.name}
                </h3>
                <p className="mt-2 flex items-start gap-1.5 text-xs text-gray-500">
                    <FiUsers className="mt-px h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span className="line-clamp-1">{article.author}</span>
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <JournalChip article={article} className="min-w-0" />
                    <span className="ml-auto flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700">
                        {t("O'qish")}
                        <FiArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                </div>
            </div>
        </Link>
    );
}

/** Ixcham karta — oʻng sidebar */
export function ArticleCompactCard({ article }: { article: Article }) {
    return (
        <Link
            href={`/article/${article.slug}`}
            className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-emerald-50/70"
        >
            <DateTile date={article.date} size="sm" />
            <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm font-semibold leading-snug text-gray-800 transition-colors group-hover:text-emerald-800">
                    {article.name}
                </p>
                <p className="mt-1 line-clamp-1 text-xs text-gray-500">{article.author}</p>
            </div>
        </Link>
    );
}
