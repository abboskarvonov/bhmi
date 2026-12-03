import Breadcrumb from "@/Components/Custom/Breadcrumb";
import SafeHtml from "@/Components/Custom/SafeHtml";
import Right from "@/Components/Home/Right";
import MainLayout from "@/Layouts/MainLayout";
import { useTrans } from "@/lib/i18n";
import { parseRequirements, StructureSection } from "@/lib/parseRequirements";
import { cn, stripHtml } from "@/lib/utils";
import { About } from "@/types/about";
import { Article } from "@/types/article";
import { Link } from "@inertiajs/react";
import { useMemo } from "react";
import { IconType } from "react-icons";
import {
    FiAlertTriangle,
    FiAlignLeft,
    FiArrowRight,
    FiAward,
    FiBarChart2,
    FiBookOpen,
    FiCheck,
    FiCheckCircle,
    FiCompass,
    FiFileText,
    FiGlobe,
    FiKey,
    FiLayers,
    FiList,
    FiLogIn,
    FiMessageSquare,
    FiPaperclip,
    FiSend,
    FiType,
    FiUser,
} from "react-icons/fi";

interface Props {
    requirements: About | null;
    articles: Article[];
}

/** Ishonchli HTML boʻlagi (parseRequirements DOMPurify'dan oʻtkazgan) */
function Html({ html, className }: { html: string; className?: string }) {
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

const LINKS =
    "[&_a]:font-medium [&_a]:text-emerald-700 [&_a]:underline [&_a]:decoration-emerald-300 [&_a]:underline-offset-2 hover:[&_a]:text-emerald-900";

const STEP_ICONS: IconType[] = [
    FiType, FiUser, FiAlignLeft, FiKey, FiLogIn, FiBookOpen,
    FiCompass, FiBarChart2, FiMessageSquare, FiCheckCircle, FiList, FiPaperclip,
];

function SectionTitle({ eyebrow, title, light }: { eyebrow: string; title: string; light?: boolean }) {
    return (
        <div className="mb-10 max-w-2xl">
            <p className={cn("text-xs font-bold uppercase tracking-[0.18em]", light ? "text-emerald-300" : "text-emerald-700")}>
                {eyebrow}
            </p>
            <h2 className={cn("mt-2 text-balance text-2xl font-bold sm:text-3xl", light ? "text-white" : "text-gray-900")}>
                {title}
            </h2>
        </div>
    );
}

function Bullets({ items, dark }: { items: string[]; dark?: boolean }) {
    if (!items.length) return null;
    return (
        <ul className="mt-4 space-y-2">
            {items.map((item, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
                    <span
                        className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            dark ? "bg-emerald-400/15 text-emerald-300" : "bg-emerald-50 text-emerald-600",
                        )}
                    >
                        <FiCheck className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <Html html={item} className={cn(dark ? "text-emerald-50/90" : "text-gray-600", LINKS)} />
                </li>
            ))}
        </ul>
    );
}

function StepCard({ section, index }: { section: StructureSection; index: number }) {
    const Icon = STEP_ICONS[index % STEP_ICONS.length];
    return (
        <li className="relative pl-16 sm:pl-20">
            {/* Raqam + ikonka */}
            <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm ring-1 ring-emerald-100 sm:h-14 sm:w-14">
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-bold tabular-nums text-white ring-2 ring-gray-50">
                    {index + 1}
                </span>
            </span>

            <article className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-emerald-200 hover:shadow-md sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-gray-900">{section.title}</h3>
                    {section.subtitle && (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-700 ring-1 ring-emerald-100">
                            {section.subtitle}
                        </span>
                    )}
                </div>
                {section.body.map((html, i) => (
                    <Html key={i} html={html} className={cn("mt-2 text-sm leading-relaxed text-gray-600", LINKS)} />
                ))}
                <Bullets items={section.bullets} />
                {section.after.map((html, i) => (
                    <Html key={i} html={html} className={cn("mt-3 text-sm leading-relaxed text-gray-600", LINKS)} />
                ))}
            </article>
        </li>
    );
}

function Requirements({ requirements, articles }: Props) {
    const { t } = useTrans();
    const title = requirements?.name || t("Maqola talablari");
    const description = requirements?.content
        ? stripHtml(requirements.content, 160)
        : t("BHMI jurnalida maqola chop etish talablari va ko'rsatmalari.");

    const parsed = useMemo(() => parseRequirements(requirements?.content), [requirements?.content]);

    // Tuzilma aniqlanmasa — avvalgi oddiy matnli koʻrinish
    if (!parsed) {
        return (
            <MainLayout title={title} description={description}>
                <Breadcrumb title={title} />
                <div className="container mx-auto grid min-h-[550px] max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-3 lg:gap-16 lg:px-4">
                    <div className="col-span-1 md:col-span-2">
                        <SafeHtml className="leading-relaxed text-gray-700" html={requirements?.content} />
                    </div>
                    <Right articles={articles} />
                </div>
            </MainLayout>
        );
    }

    const facts: { icon: IconType; label: string; value: string }[] = [
        { icon: FiType, label: t("Shrift"), value: t("Times New Roman, 14 kegel") },
        { icon: FiFileText, label: t("Hajmi"), value: t("Kamida 4–6 bet") },
        { icon: FiLayers, label: t("Adabiyotlar"), value: t("Kamida 10–15 manba") },
        { icon: FiGlobe, label: t("Tillar"), value: t("O'zbek, rus, ingliz") },
    ];

    return (
        <MainLayout title={title} description={description}>
            <Breadcrumb title={title} />

            {/* ── Murojaat + yuborish kartasi ─────────────────────── */}
            <section className="px-4 pb-6 pt-14 sm:px-6">
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
                    <article className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-6 -top-10 select-none font-serif text-[11rem] leading-none text-emerald-50"
                        >
                            “
                        </span>
                        {parsed.greeting && (
                            <p className="relative text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">
                                {parsed.greeting}
                            </p>
                        )}
                        <div className="relative mt-4 space-y-3">
                            {parsed.intro.map((html, i) => (
                                <Html
                                    key={i}
                                    html={html}
                                    className={cn(
                                        "leading-relaxed text-gray-600",
                                        i === 0 && "text-lg font-medium text-gray-800",
                                        LINKS,
                                    )}
                                />
                            ))}
                        </div>
                    </article>

                    <aside className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-700 p-6 text-white shadow-lg shadow-emerald-900/20 sm:p-8">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-[0.07]"
                            style={{
                                backgroundImage: "radial-gradient(circle, #fff 1.5px, transparent 1.5px)",
                                backgroundSize: "22px 22px",
                            }}
                        />
                        <div className="relative">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                                <FiSend className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <h2 className="mt-5 text-xl font-bold">{t("Maqolangiz tayyormi?")}</h2>
                            <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                                {t("Talablarga mos maqolani onlayn yuboring va uning holatini kuzatib boring.")}
                            </p>
                        </div>
                        <Link
                            href={route("submissions.create")}
                            className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50 active:scale-[0.98]"
                        >
                            {t("Maqola yuborish")}
                            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </aside>
                </div>

                {/* Qisqacha koʻrsatkichlar */}
                <div className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-3 lg:grid-cols-4">
                    {facts.map(({ icon: Icon, label, value }) => (
                        <div
                            key={label}
                            className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4"
                        >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700/80">
                                    {label}
                                </p>
                                <p className="text-sm font-semibold leading-snug text-gray-900">{value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Asosiy talablar ─────────────────────────────────── */}
            <section className="px-4 py-14 sm:px-6">
                <div className="mx-auto max-w-6xl">
                    <SectionTitle eyebrow={t("Qoidalar")} title={t("Asosiy talablar")} />
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {parsed.rules.map((rule, i) => (
                            <article
                                key={i}
                                className={cn(
                                    "group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg",
                                    // Toq sonli boʻlsa oxirgisi toʻliq kenglikda
                                    parsed.rules.length % 2 === 1 && i === parsed.rules.length - 1 && "md:col-span-2",
                                )}
                            >
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -bottom-6 -right-2 select-none text-[7rem] font-extrabold leading-none text-gray-50 transition-colors group-hover:text-emerald-50"
                                >
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <div className="relative flex gap-4">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 text-sm font-bold tabular-nums text-white shadow-sm">
                                        {i + 1}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <Html html={rule.html} className={cn("leading-relaxed text-gray-700", LINKS)} />
                                        <Bullets items={rule.bullets} />
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Maqola tuzilmasi ────────────────────────────────── */}
            {parsed.structure && parsed.structure.sections.length > 0 && (
                <section className="bg-gray-50 px-4 py-16 sm:px-6">
                    <div className="mx-auto max-w-4xl">
                        <SectionTitle eyebrow={t("Xalqaro andoza")} title={t("Maqola tuzilmasi")} />
                        {parsed.structure.lead && (
                            <Html
                                html={parsed.structure.lead}
                                className="-mt-6 mb-10 max-w-2xl leading-relaxed text-gray-600"
                            />
                        )}
                        <ol className="relative space-y-5 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-px before:bg-gradient-to-b before:from-emerald-200 before:via-emerald-200 before:to-transparent sm:before:left-7">
                            {parsed.structure.sections.map((s, i) => (
                                <StepCard key={i} section={s} index={i} />
                            ))}
                        </ol>
                    </div>
                </section>
            )}

            {/* ── Muhim eslatma + imzo ────────────────────────────── */}
            {(parsed.notes.length > 0 || parsed.signature) && (
                <section className="px-4 py-14 sm:px-6">
                    <div className="mx-auto max-w-4xl">
                        {parsed.notes.length > 0 && (
                            <div className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                                    <FiAlertTriangle className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="font-semibold text-amber-900">{t("Muhim")}</p>
                                    {parsed.notes.map((html, i) => (
                                        <Html key={i} html={html} className="mt-1 text-sm leading-relaxed text-amber-900/80" />
                                    ))}
                                </div>
                            </div>
                        )}
                        {parsed.signature && (
                            <p className="mt-6 flex items-center justify-end gap-2 text-sm font-semibold text-gray-700">
                                <FiAward className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                                {parsed.signature.replace(/^[^\p{L}]+/u, "")}
                            </p>
                        )}
                    </div>
                </section>
            )}
        </MainLayout>
    );
}

export default Requirements;
