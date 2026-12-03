import Breadcrumb from "@/Components/Custom/Breadcrumb";
import SafeHtml from "@/Components/Custom/SafeHtml";
import Right from "@/Components/Home/Right";
import MainLayout from "@/Layouts/MainLayout";
import { useTrans } from "@/lib/i18n";
import { cn, stripHtml } from "@/lib/utils";
import { About } from "@/types/about";
import { Article } from "@/types/article";
import { BoardGroup, BoardMember } from "@/types/board";
import { FiAward, FiMapPin } from "react-icons/fi";

interface Props {
    member: About | null;
    articles: Article[];
    board: Partial<Record<BoardGroup, BoardMember[]>>;
}

/** "Urazov Komil Baxromoviç" → "UK" */
const initials = (name: string) =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("");

function SectionTitle({ title, count }: { title: string; count?: number }) {
    return (
        <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="text-balance text-2xl font-bold text-gray-900 sm:text-[1.75rem]">
                {title}
                {count != null && (
                    <span className="ml-2 align-middle text-base font-semibold tabular-nums text-emerald-700">
                        {count}
                    </span>
                )}
            </h2>
            <span className="mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-emerald-700 to-teal-500" />
        </div>
    );
}

function Avatar({
    name,
    variant = "soft",
    className,
}: {
    name: string;
    variant?: "solid" | "soft" | "square";
    className?: string;
}) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "flex shrink-0 items-center justify-center font-bold",
                variant === "solid" &&
                    "h-14 w-14 rounded-full bg-emerald-700 text-lg text-white shadow-md shadow-emerald-900/20",
                variant === "soft" &&
                    "h-11 w-11 rounded-full bg-emerald-50 text-sm text-emerald-700 ring-1 ring-emerald-200",
                variant === "square" &&
                    "h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 text-base text-white shadow-sm",
                className,
            )}
        >
            {initials(name)}
        </span>
    );
}

function Position({ children, tone = "text" }: { children: string; tone?: "text" | "pill" }) {
    return tone === "pill" ? (
        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-700 ring-1 ring-emerald-200">
            {children}
        </span>
    ) : (
        <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
            {children}
        </p>
    );
}

function FeaturedCard({ m }: { m: BoardMember }) {
    return (
        <article className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50/60 p-6 shadow-sm sm:p-8">
            <FiAward
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 h-32 w-32 text-emerald-100"
            />
            <div className="relative flex items-center gap-5">
                <Avatar name={m.name} variant="solid" className="sm:h-16 sm:w-16 sm:text-xl" />
                <div className="min-w-0">
                    {m.position && <Position>{m.position}</Position>}
                    <h3 className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                        {m.name}
                    </h3>
                    {m.degree && (
                        <p className="mt-1 text-sm text-gray-600">{m.degree}</p>
                    )}
                    {m.affiliation && (
                        <p className="mt-1 text-sm text-gray-500">{m.affiliation}</p>
                    )}
                </div>
            </div>
        </article>
    );
}

function TeamCard({ m }: { m: BoardMember }) {
    return (
        <article className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <Avatar name={m.name} />
            <div className="min-w-0">
                {m.position && <Position>{m.position}</Position>}
                <h3 className="mt-0.5 font-bold leading-snug text-gray-900">{m.name}</h3>
                {m.degree && <p className="mt-0.5 text-xs text-gray-500">{m.degree}</p>}
                {m.affiliation && (
                    <p className="mt-0.5 text-xs text-gray-500">{m.affiliation}</p>
                )}
            </div>
        </article>
    );
}

function LeaderCard({ m }: { m: BoardMember }) {
    return (
        <article className="rounded-2xl border border-gray-200 border-t-emerald-700 bg-white p-6 shadow-md shadow-gray-200/60 [border-top-width:3px]">
            <div className="flex items-start gap-4">
                <Avatar name={m.name} variant="square" />
                <div className="min-w-0 space-y-1.5">
                    {m.position && <Position tone="pill">{m.position}</Position>}
                    <h3 className="text-lg font-bold leading-snug text-gray-900">{m.name}</h3>
                    {m.degree && <p className="text-sm text-emerald-700">{m.degree}</p>}
                    {m.affiliation && (
                        <p className="text-sm text-gray-500">{m.affiliation}</p>
                    )}
                </div>
            </div>
        </article>
    );
}

function MemberCard({ m }: { m: BoardMember }) {
    return (
        <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
            <div className="flex items-start gap-3">
                <Avatar name={m.name} variant="soft" className="h-10 w-10 bg-emerald-700 text-white ring-0" />
                <div className="min-w-0">
                    <h3 className="font-semibold leading-snug text-gray-900">{m.name}</h3>
                    {m.degree && (
                        <p className="mt-0.5 text-xs font-medium text-emerald-700">{m.degree}</p>
                    )}
                </div>
            </div>
            {m.affiliation && (
                <p className="mt-3 flex items-start gap-1.5 text-sm leading-snug text-gray-500">
                    <FiMapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" aria-hidden="true" />
                    {m.affiliation}
                </p>
            )}
        </article>
    );
}

function Members({ member, articles, board }: Props) {
    const { t } = useTrans();
    const title = member?.name || t("Tahririyat a'zolari");
    const description = t("BHMI jurnali tahririyat a'zolari haqida ma'lumot.");

    const editorial = board.editorial ?? [];
    const featured = editorial.filter((m) => m.is_featured);
    const team = editorial.filter((m) => !m.is_featured);
    const leadership = board.leadership ?? [];
    const members = board.member ?? [];
    const hasBoard = editorial.length + leadership.length + members.length > 0;

    // Aʼzolar hali kiritilmagan boʻlsa — avvalgi matnli koʻrinish
    if (!hasBoard) {
        return (
            <MainLayout
                title={title}
                description={member?.content ? stripHtml(member.content, 160) : description}
            >
                <Breadcrumb title={title} />
                <div className="container mx-auto grid min-h-[550px] max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-3 lg:gap-16 lg:px-4">
                    <div className="col-span-1 md:col-span-2">
                        <SafeHtml
                            className="prose prose-gray max-w-none leading-relaxed text-gray-700"
                            html={member?.content}
                        />
                    </div>
                    <Right articles={articles} />
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout title={title} description={description}>
            <Breadcrumb title={title} />

            {editorial.length > 0 && (
                <section className="px-4 py-16 sm:px-6">
                    <div className="mx-auto max-w-5xl">
                        <SectionTitle title={t("Tahririyat jamoasi")} />
                        <div className="space-y-5">
                            {featured.map((m) => (
                                <FeaturedCard key={m.id} m={m} />
                            ))}
                            {team.length > 0 && (
                                <div
                                    className={cn(
                                        "grid grid-cols-1 gap-5 sm:grid-cols-2",
                                        team.length % 3 === 0 && "lg:grid-cols-3",
                                    )}
                                >
                                    {team.map((m) => (
                                        <TeamCard key={m.id} m={m} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {leadership.length > 0 && (
                <section className="bg-gray-50 px-4 py-16 sm:px-6">
                    <div className="mx-auto max-w-5xl">
                        <SectionTitle title={t("Tahrir kengashi rahbariyati")} />
                        <div
                            className={cn(
                                "grid grid-cols-1 gap-5",
                                leadership.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-xl",
                            )}
                        >
                            {leadership.map((m) => (
                                <LeaderCard key={m.id} m={m} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {members.length > 0 && (
                <section className="px-4 py-16 sm:px-6">
                    <div className="mx-auto max-w-6xl">
                        <SectionTitle
                            title={t("Tahririyat hay'ati va jamoatchilik kengashi a'zolari")}
                            count={members.length}
                        />
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {members.map((m) => (
                                <MemberCard key={m.id} m={m} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </MainLayout>
    );
}

export default Members;
