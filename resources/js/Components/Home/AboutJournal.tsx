import SafeHtml from "@/Components/Custom/SafeHtml";
import { CONTACTS } from "@/lib/contacts";
import { useTrans } from "@/lib/i18n";
import { groupFields } from "@/lib/parseFields";
import { About } from "@/types/about";
import { Link } from "@inertiajs/react";
import { useMemo } from "react";
import { IconType } from "react-icons";
import {
    FiArrowRight,
    FiAward,
    FiGlobe,
    FiHash,
    FiMail,
    FiMapPin,
    FiPhone,
    FiRepeat,
    FiSend,
    FiShield,
} from "react-icons/fi";

export const FACT_ICONS: IconType[] = [FiRepeat, FiGlobe, FiHash, FiShield];

function Html({ html, className }: { html: string; className?: string }) {
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Bosh sahifadagi "Jurnal haqida" bloki */
function AboutJournal({ about }: { about: About | null }) {
    const { t } = useTrans();
    const data = useMemo(() => groupFields(about?.content), [about?.content]);
    const heading = about?.name || t("Jurnal haqida");

    const header = (
        <div className="mb-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <div className="h-8 w-1 rounded-full bg-gradient-to-b from-emerald-700 to-teal-600" />
                <h2 className="text-2xl font-bold text-gray-900">{heading}</h2>
            </div>
            <Link
                href={route("about")}
                className="group flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
            >
                {t("Batafsil")}
                <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
        </div>
    );

    if (!data) {
        return (
            <div>
                {header}
                <SafeHtml className="leading-relaxed text-gray-700" html={about?.content} />
            </div>
        );
    }

    const highlight = data.highlights[0];

    const contacts = [
        { icon: FiPhone, label: t("Telefon"), value: CONTACTS.phone.label, href: CONTACTS.phone.href },
        { icon: FiSend, label: "Telegram", value: CONTACTS.telegram.label, href: CONTACTS.telegram.href },
        { icon: FiMail, label: "E-mail", value: CONTACTS.email.label, href: CONTACTS.email.href },
        { icon: FiMapPin, label: t("Manzil"), value: t(CONTACTS.address), href: undefined },
    ];

    return (
        <div>
            {header}

            <div className="relative overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-8">
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-emerald-100 to-teal-50 opacity-70 blur-2xl"
                />

                {/* Kirish matni */}
                <div className="relative space-y-3">
                    {data.intro.map((html, i) => (
                        <Html
                            key={i}
                            html={html}
                            className={
                                i === 0
                                    ? "text-lg font-medium leading-relaxed text-gray-800"
                                    : "leading-relaxed text-gray-600"
                            }
                        />
                    ))}
                </div>

                {/* Faktlar */}
                {data.facts.length > 0 && (
                    <dl className="relative mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {data.facts.slice(0, 4).map((f, i) => {
                            const Icon = FACT_ICONS[i % FACT_ICONS.length];
                            return (
                                <div
                                    key={f.label}
                                    className="rounded-2xl border border-emerald-100 bg-gradient-to-b from-emerald-50/80 to-white p-4"
                                >
                                    <Icon className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                                    <dt className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                                        {f.label}
                                    </dt>
                                    <dd className="mt-0.5 text-sm font-bold leading-snug text-gray-900 first-letter:uppercase">
                                        {f.text}
                                    </dd>
                                </div>
                            );
                        })}
                    </dl>
                )}

                {/* Eʼtirof */}
                {highlight && (
                    <div className="relative mt-4 flex gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-800 p-5 text-white">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300 ring-1 ring-white/20">
                            <FiAward className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                                {highlight.label}
                            </p>
                            <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-emerald-50/90">
                                {highlight.text}
                            </p>
                        </div>
                    </div>
                )}

                {/* Bogʻlanish */}
                <div className="relative mt-6 border-t border-gray-100 pt-6">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
                        {t("Bog'lanish")}
                    </p>
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {contacts.map(({ icon: Icon, label, value, href }) => {
                            const body = (
                                <>
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 transition-colors group-hover:bg-emerald-700 group-hover:text-white">
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-[11px] font-medium text-gray-500">{label}</span>
                                        <span className="block break-words text-sm font-semibold leading-snug text-gray-800">
                                            {value}
                                        </span>
                                    </span>
                                </>
                            );
                            const cls = "group flex h-full items-center gap-3 rounded-xl border border-gray-100 p-3 transition-colors";
                            return (
                                <li key={label}>
                                    {href ? (
                                        <a
                                            href={href}
                                            target={href.startsWith("http") ? "_blank" : undefined}
                                            rel="noopener noreferrer"
                                            className={cls + " hover:border-emerald-200 hover:bg-emerald-50/50"}
                                        >
                                            {body}
                                        </a>
                                    ) : (
                                        <div className={cls}>{body}</div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default AboutJournal;
