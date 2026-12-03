import { ArticleCompactCard } from "@/Components/Cards/ArticleCard";
import { useTrans } from "@/lib/i18n";
import { Article } from "@/types/article";
import { Link } from "@inertiajs/react";
import { FiArrowRight, FiTrendingUp } from "react-icons/fi";

interface Props {
    articles: Article[];
}

function Right({ articles }: Props) {
    const { t } = useTrans();

    return (
        <div className="col-span-1">
            <div className="sticky top-32">
                <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
                    <div className="flex items-center gap-3 border-b border-gray-100 bg-gradient-to-r from-emerald-50 to-teal-50/50 px-4 py-3.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white shadow-sm">
                            <FiTrendingUp className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h2 className="font-bold text-gray-900">{t("So'nggi maqolalar")}</h2>
                    </div>

                    <div className="divide-y divide-gray-100 p-1.5">
                        {articles.map((article) => (
                            <ArticleCompactCard key={article.id} article={article} />
                        ))}
                    </div>

                    <Link
                        href="/article"
                        className="group flex items-center justify-center gap-2 border-t border-gray-100 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
                    >
                        {t("Barcha maqolalar")}
                        <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Right;
