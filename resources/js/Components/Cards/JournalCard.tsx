import { useTrans } from "@/lib/i18n";
import { Journal } from "@/types/journal";
import { Link } from "@inertiajs/react";
import { format } from "date-fns";
import { FiArrowRight, FiCalendar, FiFileText } from "react-icons/fi";

/** Jurnal soni — muqova (cover) uslubidagi karta */
export function JournalCard({ journal }: { journal: Journal }) {
    const { t, dateLocale } = useTrans();
    const d = journal.date ? new Date(journal.date) : null;
    const valid = d && !Number.isNaN(d.getTime());

    return (
        <Link
            href={`/archive/${journal.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-emerald-900/10"
        >
            {/* Muqova */}
            <div className="relative h-44 overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-700">
                {/* Kitob umurtqasi */}
                <span className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/30 to-transparent" />
                <span className="absolute inset-y-0 left-3 w-px bg-white/10" />
                {/* Diagonal chiziqlar */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(-55deg, transparent, transparent 9px, rgba(255,255,255,0.8) 9px, rgba(255,255,255,0.8) 10px)",
                    }}
                />
                {/* Yorugʻlik */}
                <span className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-teal-300/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />

                <div className="relative flex h-full flex-col justify-between p-5 pl-7">
                    <div className="flex items-start justify-between gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1 shadow-md">
                            <img src="/img/logo_min.webp" alt="" className="h-full w-full object-contain" loading="lazy" />
                        </span>
                        {journal.articles_count != null && (
                            <span className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
                                <FiFileText className="h-3 w-3" aria-hidden="true" />
                                {t(":count ta maqola", { count: journal.articles_count })}
                            </span>
                        )}
                    </div>
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200/80">
                            BHMI
                        </p>
                        {valid && (
                            <div className="flex items-end gap-3">
                                <p
                                    className="text-5xl font-extrabold leading-none tracking-tight text-transparent"
                                    style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.85)" }}
                                >
                                    {format(d, "yyyy")}
                                </p>
                                <p className="pb-1 text-sm font-bold capitalize text-emerald-200">
                                    {format(d, "LLLL", { locale: dateLocale })}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Tavsif */}
            <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 font-bold leading-snug text-gray-900 transition-colors group-hover:text-emerald-800">
                    {journal.name}
                </h3>
                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    {valid && (
                        <span className="flex items-center gap-1.5 text-xs text-gray-500">
                            <FiCalendar className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            {format(d, "d MMMM yyyy", { locale: dateLocale })}
                        </span>
                    )}
                    <span className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition-all duration-300 group-hover:w-20 group-hover:bg-emerald-700 group-hover:text-white">
                        <span className="hidden text-xs font-semibold group-hover:inline">{t("Ko'rish")}</span>
                        <FiArrowRight className="h-3.5 w-3.5 group-hover:ml-1" aria-hidden="true" />
                    </span>
                </div>
            </div>
        </Link>
    );
}
