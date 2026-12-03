import AboutJournal from "./AboutJournal";
import { About } from "@/types/about";
import { Article } from "@/types/article";
import { Journal } from "@/types/journal";
import { Link } from "@inertiajs/react";
import { FaArrowRight } from "react-icons/fa6";
import { FiFileText } from "react-icons/fi";
import Right from "./Right";
import { ArticleGridCard } from "@/Components/Cards/ArticleCard";
import { JournalCard } from "@/Components/Cards/JournalCard";
import { useTrans } from "@/lib/i18n";

interface Props {
    about: About | null;
    journals: Journal[];
    articles: Article[];
}

function SectionHeading({
    title,
    href,
    linkLabel,
}: {
    title: string;
    href: string;
    linkLabel?: string;
}) {
    const { t } = useTrans();
    return (
        <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="h-8 w-1 rounded-full bg-gradient-to-b from-emerald-700 to-teal-600" />
                <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            </div>
            <Link
                href={href}
                className="flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
            >
                {linkLabel ?? t("Barchasi")}
                <FaArrowRight className="h-3 w-3" />
            </Link>
        </div>
    );
}

function Main({ about, journals, articles }: Props) {
    const { t } = useTrans();
    return (
        <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-3 lg:gap-16 lg:px-4">
            <div className="col-span-1 space-y-16 md:col-span-2">
                <AboutJournal about={about} />

                {/* Jurnal sonlari */}
                <div>
                    <SectionHeading title={t("Jurnal sonlari")} href="/archive" />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {journals.map((journal) => (
                            <JournalCard key={journal.id} journal={journal} />
                        ))}
                    </div>
                </div>

                {/* So'nggi maqolalar */}
                <div>
                    <SectionHeading title={t("So'nggi maqolalar")} href="/article" />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {articles.map((article) => (
                            <ArticleGridCard key={article.id} article={article} />
                        ))}
                    </div>

                    {/* See all articles CTA */}
                    <Link
                        href="/article"
                        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 py-3 text-sm font-semibold text-emerald-800 transition-all hover:bg-emerald-100 hover:text-emerald-900"
                    >
                        <FiFileText className="h-4 w-4" />
                        {t("Barcha maqolalarni ko'rish")}
                        <FaArrowRight className="h-3 w-3" />
                    </Link>
                </div>
            </div>

            <Right articles={articles.slice(0, 5)} />
        </div>
    );
}

export default Main;
