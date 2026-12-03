import Breadcrumb from "@/Components/Custom/Breadcrumb";
import SafeHtml from "@/Components/Custom/SafeHtml";
import { FACT_ICONS } from "@/Components/Home/AboutJournal";
import MainLayout from "@/Layouts/MainLayout";
import { CONTACTS } from "@/lib/contacts";
import { useTrans } from "@/lib/i18n";
import { groupFields, splitCode } from "@/lib/parseFields";
import { cn, stripHtml } from "@/lib/utils";
import { About } from "@/types/about";
import { BoardMember } from "@/types/board";
import { Journal } from "@/types/journal";
import { Link } from "@inertiajs/react";
import { useMemo } from "react";
import { IconType } from "react-icons";
import {
    FiArrowRight,
    FiArrowUpRight,
    FiAward,
    FiBookOpen,
    FiCheckCircle,
    FiFileText,
    FiLayers,
    FiMail,
    FiMapPin,
    FiPhone,
    FiSend,
    FiUsers,
} from "react-icons/fi";

interface Props {
    about: About | null;
    stats: { journals: number; articles: number; members: number };
    leaders: BoardMember[];
    latest_journal: Journal | null;
}

function Html({ html, className }: { html: string; className?: string }) {
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function SectionTitle({ eyebrow, title, center }: { eyebrow: string; title: string; center?: boolean }) {
    return (
        <div className={cn("mb-10", center && "text-center")}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">{eyebrow}</p>
            <h2 className="mt-2 text-balance text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
        </div>
    );
}

const initials = (name: string) =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

function AboutUs({ about, stats, leaders, latest_journal }: Props) {
    const { t } = useTrans();
    const title = t("Biz haqimizda");
    const data = useMemo(() => groupFields(about?.content), [about?.content]);
    const description = about?.content ? stripHtml(about.content, 160) : undefined;

    const fields = data?.lists[0];
    const issn = data?.facts.find((f) => /ISSN/i.test(f.label))?.text;

    const statItems: { icon: IconType; value: number; label: string }[] = [
        { icon: FiBookOpen, value: stats.journals, label: t("Jurnal sonlari") },
        { icon: FiFileText, value: stats.articles, label: t("Ilmiy maqolalar") },
        { icon: FiUsers, value: stats.members, label: t("Tahririyat a'zolari") },
        ...(fields ? [{ icon: FiLayers, value: fields.items.length, label: t("Ilmiy yo'nalishlar") }] : []),
    ];

    const contactCards: { icon: IconType; label: string; value: string; href?: string }[] = [
        { icon: FiMapPin, label: t("Manzil"), value: t(CONTACTS.address) },
        { icon: FiPhone, label: t("Telefon"), value: CONTACTS.phone.label, href: CONTACTS.phone.href },
        { icon: FiSend, label: "Telegram", value: CONTACTS.telegram.label, href: CONTACTS.telegram.href },
        { icon: FiMail, label: "E-mail", value: CONTACTS.email.label, href: CONTACTS.email.href },
    ];

    return (
        <MainLayout title={title} description={description}>
            <Breadcrumb title={title} />

            {/* ── Kirish ─────────────────────────────────────────── */}
            <section className="px-4 py-16 sm:px-6">
                <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                            {about?.name || t("Jurnal haqida")}
                        </p>
                        <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                            <span className="bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent">
                                {t("Buxgalteriya hisobi")}
                            </span>{" "}
                            {t("va moliyaviy iqtisod jurnali")}
                        </h2>

                        <div className="mt-6 space-y-4">
                            {data ? (
                                data.intro.map((html, i) => (
                                    <Html
                                        key={i}
                                        html={html}
                                        className={cn(
                                            "leading-relaxed",
                                            i === 0 ? "text-lg text-gray-800" : "text-gray-600",
                                        )}
                                    />
                                ))
                            ) : (
                                <SafeHtml className="leading-relaxed text-gray-700" html={about?.content} />
                            )}
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href={route("submissions.create")}
                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-emerald-800 active:scale-[0.98]"
                            >
                                <FiSend className="h-4 w-4" aria-hidden="true" />
                                {t("Maqola yuborish")}
                            </Link>
                            <Link
                                href={route("archive")}
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:border-emerald-300 hover:text-emerald-800"
                            >
                                {t("Arxiv")}
                                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    {/* Muqova */}
                    <div className="relative mx-auto w-full max-w-sm">
                        <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-3xl bg-gradient-to-br from-emerald-200 to-teal-100" />
                        <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                            <img
                                src="/img/page.webp"
                                alt={t("BHMI jurnal sahifasi")}
                                className="aspect-[3/4] w-full object-cover"
                                loading="lazy"
                            />
                        </div>
                        {issn && (
                            <div className="absolute -left-4 top-8 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-gray-100">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">ISSN</p>
                                <p className="font-mono text-sm font-bold text-gray-900">{issn}</p>
                            </div>
                        )}
                        {latest_journal && (
                            <Link
                                href={`/archive/${latest_journal.slug}`}
                                className="group absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl bg-emerald-800 px-4 py-3 text-white shadow-xl transition hover:bg-emerald-900"
                            >
                                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
                                <span>
                                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                                        {t("Oxirgi son")}
                                    </span>
                                    <span className="block max-w-[11rem] truncate text-sm font-semibold">
                                        {latest_journal.name}
                                    </span>
                                </span>
                                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {/* ── Raqamlar ───────────────────────────────────────── */}
            <section className="px-4 sm:px-6">
                <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 p-8 shadow-xl shadow-emerald-900/20 sm:p-10">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.06]"
                        style={{
                            backgroundImage: "radial-gradient(circle, #fff 1.5px, transparent 1.5px)",
                            backgroundSize: "24px 24px",
                        }}
                    />
                    <dl className={cn("relative grid grid-cols-2 gap-8", statItems.length === 4 && "lg:grid-cols-4")}>
                        {statItems.map(({ icon: Icon, value, label }) => (
                            <div key={label} className="text-center lg:text-left">
                                <Icon className="mx-auto h-6 w-6 text-emerald-300 lg:mx-0" aria-hidden="true" />
                                <dd className="mt-3 text-4xl font-extrabold tabular-nums text-white sm:text-5xl">
                                    {value}
                                    <span className="text-emerald-300">+</span>
                                </dd>
                                <dt className="mt-1 text-sm text-emerald-100/80">{label}</dt>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ── Asosiy maʼlumotlar + eʼtirof ───────────────────── */}
            {data && (data.facts.length > 0 || data.highlights.length > 0) && (
                <section className="px-4 py-20 sm:px-6">
                    <div className="mx-auto max-w-6xl">
                        <SectionTitle eyebrow={t("Jurnal haqida")} title={t("Asosiy ma'lumotlar")} />

                        {data.facts.length > 0 && (
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {data.facts.map((f, i) => {
                                    const Icon = FACT_ICONS[i % FACT_ICONS.length];
                                    return (
                                        <article
                                            key={f.label}
                                            className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg"
                                        >
                                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 transition-colors group-hover:bg-emerald-700 group-hover:text-white">
                                                <Icon className="h-5 w-5" aria-hidden="true" />
                                            </span>
                                            <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                                                {f.label}
                                            </p>
                                            <p className="mt-1 text-lg font-bold leading-snug text-gray-900 first-letter:uppercase">
                                                {f.text}
                                            </p>
                                        </article>
                                    );
                                })}
                            </div>
                        )}

                        {data.highlights.length > 0 && (
                            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
                                {data.highlights.map((h, i) => (
                                    <article
                                        key={h.label}
                                        className={cn(
                                            "relative overflow-hidden rounded-2xl p-6 sm:p-7",
                                            i === 0
                                                ? "bg-gradient-to-br from-amber-50 to-orange-50 ring-1 ring-amber-200"
                                                : "bg-gradient-to-br from-sky-50 to-indigo-50 ring-1 ring-sky-200",
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                "flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm",
                                                i === 0 ? "text-amber-600" : "text-sky-600",
                                            )}
                                        >
                                            {i === 0 ? <FiAward className="h-5 w-5" /> : <FiCheckCircle className="h-5 w-5" />}
                                        </span>
                                        <h3 className="mt-4 font-bold text-gray-900">{h.label}</h3>
                                        <Html html={h.html} className="mt-2 text-sm leading-relaxed text-gray-700" />
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* ── Ilmiy yoʻnalishlar ─────────────────────────────── */}
            {fields && (
                <section className="bg-gray-50 px-4 py-20 sm:px-6">
                    <div className="mx-auto max-w-6xl">
                        <SectionTitle eyebrow={fields.label} title={t("Ilmiy yo'nalishlar")} />
                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {fields.items.map((item) => {
                                const { code, name } = splitCode(item);
                                return (
                                    <li
                                        key={item}
                                        className="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:border-emerald-300 hover:shadow-md"
                                    >
                                        {code && (
                                            <span className="shrink-0 rounded-lg bg-emerald-50 px-2 py-1 font-mono text-xs font-bold text-emerald-700 ring-1 ring-emerald-100 transition-colors group-hover:bg-emerald-700 group-hover:text-white">
                                                {code}
                                            </span>
                                        )}
                                        <span className="text-sm font-medium leading-snug text-gray-800">{name}</span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </section>
            )}

            {/* ── Rahbariyat ─────────────────────────────────────── */}
            {leaders.length > 0 && (
                <section className="px-4 py-20 sm:px-6">
                    <div className="mx-auto max-w-6xl">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <SectionTitle eyebrow={t("Tahririyat a'zolari")} title={t("Rahbariyat")} />
                            <Link
                                href={route("members")}
                                className="group mb-10 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
                            >
                                {t("Barcha tahririyat a'zolari")}
                                <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {leaders.map((m) => (
                                <article
                                    key={m.id}
                                    className="flex items-center gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                                >
                                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-600 text-xl font-bold text-white shadow-md">
                                        {initials(m.name)}
                                    </span>
                                    <div className="min-w-0">
                                        {m.position && (
                                            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                                                {m.position}
                                            </p>
                                        )}
                                        <h3 className="mt-0.5 text-lg font-bold leading-snug text-gray-900">{m.name}</h3>
                                        {m.degree && <p className="mt-0.5 text-sm text-gray-500">{m.degree}</p>}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── Bogʻlanish ─────────────────────────────────────── */}
            <section className="px-4 pb-20 sm:px-6">
                <div className="mx-auto max-w-6xl rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 sm:p-10">
                    <div className="mb-8 max-w-xl">
                        <h2 className="text-2xl font-bold text-gray-900">{t("Biz bilan bog'laning")}</h2>
                        <p className="mt-2 text-gray-600">
                            {t("Savollar va takliflar bo'yicha tahririyatga murojaat qiling.")}
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {contactCards.map(({ icon: Icon, label, value, href }) => {
                            const body = (
                                <>
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-sm">
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                                        {label}
                                    </p>
                                    <p className="mt-1 break-words text-sm font-semibold leading-snug text-gray-900">
                                        {value}
                                    </p>
                                </>
                            );
                            const cls =
                                "block h-full rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition-all";
                            return href ? (
                                <a
                                    key={label}
                                    href={href}
                                    target={href.startsWith("http") ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    className={cn(cls, "hover:-translate-y-0.5 hover:shadow-lg hover:ring-emerald-200")}
                                >
                                    {body}
                                </a>
                            ) : (
                                <div key={label} className={cls}>
                                    {body}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}

export default AboutUs;
