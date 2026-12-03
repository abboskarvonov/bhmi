import Pagination from "@/Components/Custom/Pagination";
import Breadcrumb from "@/Components/Custom/Breadcrumb";
import Right from "@/Components/Home/Right";
import MainLayout from "@/Layouts/MainLayout";
import { Article as ArticleItem } from "@/types/article";
import { Paginated } from "@/types/pagination";
import { useTrans } from "@/lib/i18n";

import { ArticleListCard } from "@/Components/Cards/ArticleCard";
function Article({ articles }: { articles: Paginated<ArticleItem> }) {
    const { data, from } = articles;
    const { t } = useTrans();

    return (
        <MainLayout
            title={t("Maqolalar")}
            description={t(
                "BHMI jurnalida chop etilgan barcha ilmiy maqolalar. Buxgalteriya hisobi va moliyaviy iqtisod sohasidagi tadqiqotlar.",
            )}
        >
            <Breadcrumb title={t("Maqolalar")} />

            <div className="bg-gray-100">
                <div className="container mx-auto grid min-h-[550px] max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-3 lg:gap-16 lg:px-4">
                    <div className="col-span-1 md:col-span-2">
                        <div className="mb-8 flex items-center gap-3">
                            <div className="h-8 w-1 rounded-full bg-gradient-to-b from-emerald-700 to-teal-600" />
                            <h2 className="text-2xl font-bold text-gray-900">
                                {t("Barcha maqolalar")}
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {data.map((article) => (
                                <ArticleListCard key={article.id} article={article} />
                            ))}
                        </div>

                        {/* Pagination */}
                        <Pagination
                            meta={articles}
                            label={t("maqola")}
                            variant="public"
                        />
                    </div>

                    <Right articles={data.slice(0, 5)} />
                </div>
            </div>
        </MainLayout>
    );
}

export default Article;
