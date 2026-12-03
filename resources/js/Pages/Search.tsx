import Breadcrumb from "@/Components/Custom/Breadcrumb";
import Right from "@/Components/Home/Right";
import MainLayout from "@/Layouts/MainLayout";
import { Article } from "@/types/article";
import { Journal } from "@/types/journal";
import { FiBookOpen, FiFileText, FiSearch } from "react-icons/fi";
import { useTrans } from "@/lib/i18n";

import { ArticleListCard } from "@/Components/Cards/ArticleCard";
import { JournalCard } from "@/Components/Cards/JournalCard";
interface SearchProps {
    query: string;
    articles: Article[];
    journals: Journal[];
    latest_articles: Article[];
}

function Search({ query, articles, journals, latest_articles }: SearchProps) {
    const hasResults = articles.length > 0 || journals.length > 0;
    const { t } = useTrans();

    return (
        <MainLayout
            title={t("Qidiruv")}
            description={t("BHMI jurnalida qidiruv natijalari")}
        >
            <Breadcrumb title={t("Qidiruv")} />

            <div className="container mx-auto grid min-h-[550px] max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-3 lg:gap-16 lg:px-4">
                <div className="col-span-1 space-y-8 md:col-span-2">

                    {/* Query heading */}
                    {query ? (
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-1 rounded-full bg-gradient-to-b from-emerald-700 to-teal-600" />
                            <h2 className="text-xl font-bold text-gray-900">
                                {t("Qidiruv natijalari")}:{" "}
                                <span className="text-emerald-700">
                                    &ldquo;{query}&rdquo;
                                </span>
                            </h2>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-1 rounded-full bg-gradient-to-b from-emerald-700 to-teal-600" />
                            <h2 className="text-xl font-bold text-gray-900">
                                {t("Qidiruv")}
                            </h2>
                        </div>
                    )}

                    {/* Empty states */}
                    {!query && (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-20 text-center">
                            <FiSearch className="mb-4 h-10 w-10 text-gray-300" />
                            <p className="text-base font-medium text-gray-500">
                                {t("Qidirish uchun yuqoridagi maydonga so'z kiriting")}
                            </p>
                        </div>
                    )}

                    {query && !hasResults && (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-20 text-center">
                            <FiSearch className="mb-4 h-10 w-10 text-gray-300" />
                            <p className="text-base font-medium text-gray-500">
                                {t("Natija topilmadi")}
                            </p>
                            <p className="mt-1.5 text-sm text-gray-400">
                                {t("Boshqa kalit so'zlar bilan qayta urinib ko'ring")}
                            </p>
                        </div>
                    )}

                    {/* Articles results */}
                    {articles.length > 0 && (
                        <div>
                            <div className="mb-5 flex items-center gap-3">
                                <FiFileText className="h-5 w-5 text-emerald-600" />
                                <h3 className="text-lg font-bold text-gray-900">
                                    {t("Maqolalar")}
                                </h3>
                                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-sm font-semibold text-emerald-800">
                                    {articles.length}
                                </span>
                            </div>

                            <div className="space-y-3">
                                {articles.map((article) => (
                                    <ArticleListCard key={article.id} article={article} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Journals results */}
                    {journals.length > 0 && (
                        <div>
                            <div className="mb-5 flex items-center gap-3">
                                <FiBookOpen className="h-5 w-5 text-emerald-600" />
                                <h3 className="text-lg font-bold text-gray-900">
                                    {t("Jurnal sonlari")}
                                </h3>
                                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-sm font-semibold text-emerald-800">
                                    {journals.length}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                {journals.map((journal) => (
                                    <JournalCard key={journal.id} journal={journal} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <Right articles={latest_articles} />
            </div>
        </MainLayout>
    );
}

export default Search;
