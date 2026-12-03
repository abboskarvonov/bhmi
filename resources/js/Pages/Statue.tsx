import Breadcrumb from "@/Components/Custom/Breadcrumb";
import SafeHtml from "@/Components/Custom/SafeHtml";
import Right from "@/Components/Home/Right";
import MainLayout from "@/Layouts/MainLayout";
import { useTrans } from "@/lib/i18n";
import { InfoField, parseFields } from "@/lib/parseFields";
import { cn, stripHtml } from "@/lib/utils";
import { About } from "@/types/about";
import { Article } from "@/types/article";
import { useMemo } from "react";
import { IconType } from "react-icons";
import {
    FiAward,
    FiBookOpen,
    FiCalendar,
    FiDownload,
    FiExternalLink,
    FiFileText,
    FiGlobe,
    FiHash,
    FiLayers,
    FiRepeat,
    FiUser,
} from "react-icons/fi";

interface Props {
    statue: About | null;
    articles: Article[];
}

// Maydonlar tartibi barcha tillarda bir xil: nomi, tillar, muassis, yil, davriylik...
const FIELD_ICONS: IconType[] = [FiGlobe, FiUser, FiCalendar, FiRepeat, FiHash, FiAward];
const FIELD_TONES = [
    "bg-sky-50 text-sky-700 ring-sky-100",
    "bg-violet-50 text-violet-700 ring-violet-100",
    "bg-amber-50 text-amber-700 ring-amber-100",
    "bg-rose-50 text-rose-700 ring-rose-100",
    "bg-emerald-50 text-emerald-700 ring-emerald-100",
    "bg-teal-50 text-teal-700 ring-teal-100",
];

function Html({ html, className }: { html: string; className?: string }) {
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function InfoCard({ field, index }: { field: InfoField; index: number }) {
    const Icon = FIELD_ICONS[index % FIELD_ICONS.length];
    return (
        <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
            <span
                className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl ring-1",
                    FIELD_TONES[index % FIELD_TONES.length],
                )}
            >
                <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                    {field.label}
                </p>
                <Html
                    html={field.html}
                    className="mt-1 text-lg font-bold leading-snug text-gray-900 first-letter:uppercase"
                />
            </div>
        </article>
    );
}

function Statue({ statue, articles }: Props) {
    const { t } = useTrans();
    const title = statue?.name || t("Tahririyat nizomi");
    const description = statue?.content
        ? stripHtml(statue.content, 160)
        : t("BHMI jurnali tahririyat nizomi va qoidalari.");

    const parsed = useMemo(() => parseFields(statue?.content), [statue?.content]);
    const pdf = statue?.file_url ? `/storage/${statue.file_url}` : null;

    const pdfCard = pdf && (
        <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-gray-100 bg-gray-50/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100">
                        <FiFileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                        <p className="font-semibold text-gray-900">{t("Nizom hujjati")}</p>
                        <p className="text-xs text-gray-500">PDF</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <a
                        href={pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-emerald-300 hover:text-emerald-800"
                    >
                        <FiExternalLink className="h-4 w-4" aria-hidden="true" />
                        {t("Ochish")}
                    </a>
                    <a
                        href={pdf}
                        download
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
                    >
                        <FiDownload className="h-4 w-4" aria-hidden="true" />
                        {t("Yuklab olish")}
                    </a>
                </div>
            </div>
            <iframe src={pdf} className="h-[70vh] min-h-[480px] w-full" title={`${title} — PDF`} loading="lazy" />
        </section>
    );

    // Tuzilma topilmasa — oddiy matn
    if (!parsed) {
        return (
            <MainLayout title={title} description={description}>
                <Breadcrumb title={title} />
                <div className="container mx-auto grid min-h-[550px] max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-3 lg:gap-16 lg:px-4">
                    <div className="col-span-1 space-y-8 md:col-span-2">
                        <SafeHtml className="leading-relaxed text-gray-700" html={statue?.content} />
                        {pdfCard}
                    </div>
                    <Right articles={articles} />
                </div>
            </MainLayout>
        );
    }

    const [nameField, ...rest] = parsed.fields;
    const listField = rest.find((f) => f.items.length > 1);
    const infoFields = rest.filter((f) => f !== listField);

    return (
        <MainLayout title={title} description={description}>
            <Breadcrumb title={title} />

            <div className="space-y-6 px-4 py-14 sm:px-6">
                {/* ── Jurnal nomi — asosiy karta ───────────────────── */}
                <section className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 p-7 text-white shadow-xl shadow-emerald-900/20 sm:p-10">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.07]"
                        style={{
                            backgroundImage:
                                "repeating-linear-gradient(-55deg, transparent, transparent 10px, rgba(255,255,255,0.7) 10px, rgba(255,255,255,0.7) 11px)",
                        }}
                    />
                    <FiBookOpen
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-8 -right-6 h-48 w-48 text-white/5"
                    />
                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                        <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-lg">
                            <img src="/img/logo_min.webp" alt="" className="h-full w-full object-contain" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                                {nameField.label}
                            </p>
                            <Html
                                html={nameField.html}
                                className="mt-2 text-balance text-xl font-bold leading-snug first-letter:uppercase sm:text-2xl lg:text-[1.75rem]"
                            />
                        </div>
                    </div>
                </section>

                {/* ── Asosiy maʼlumotlar ───────────────────────────── */}
                {infoFields.length > 0 && (
                    <section
                        className={cn(
                            "mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2",
                            infoFields.length >= 4 && "lg:grid-cols-4",
                            infoFields.length === 3 && "lg:grid-cols-3",
                        )}
                    >
                        {infoFields.map((f, i) => (
                            <InfoCard key={f.label} field={f} index={i} />
                        ))}
                    </section>
                )}

                {/* ── Ixtisosliklar ────────────────────────────────── */}
                {listField && (
                    <section className="mx-auto max-w-6xl rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <div className="mb-6 flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 text-white shadow-sm">
                                <FiLayers className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">{listField.label}</h2>
                                <p className="text-sm text-gray-500">
                                    {t(":count ta yo'nalish", { count: listField.items.length })}
                                </p>
                            </div>
                        </div>
                        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                            {listField.items.map((item, i) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 px-4 py-3 text-sm font-medium leading-snug text-gray-800 transition-colors hover:border-emerald-200 hover:bg-emerald-50/60"
                                >
                                    <span className="mt-px flex h-5 min-w-5 items-center justify-center rounded-md bg-white px-1 text-[11px] font-bold tabular-nums text-emerald-700 ring-1 ring-emerald-100">
                                        {i + 1}
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {parsed.extra.length > 0 && (
                    <section className="mx-auto max-w-6xl space-y-3 rounded-3xl border border-gray-200 bg-white p-6 text-gray-700 shadow-sm sm:p-8">
                        {parsed.extra.map((html, i) => (
                            <Html key={i} html={html} className="leading-relaxed" />
                        ))}
                    </section>
                )}

                {pdfCard && <div className="mx-auto max-w-6xl">{pdfCard}</div>}
            </div>
        </MainLayout>
    );
}

export default Statue;
