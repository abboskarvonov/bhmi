import Pagination from "@/Components/Custom/Pagination";
import Breadcrumb from "@/Components/Custom/Breadcrumb";
import Right from "@/Components/Home/Right";
import MainLayout from "@/Layouts/MainLayout";
import { Article } from "@/types/article";
import { Journal } from "@/types/journal";
import { Paginated } from "@/types/pagination";
import { useTrans } from "@/lib/i18n";

import { JournalCard } from "@/Components/Cards/JournalCard";
export interface ArchiveProps {
    archives: Paginated<Journal>;
    articles: Article[];
}

function Archive({ archives, articles }: ArchiveProps) {
    const { data } = archives;
    const { t } = useTrans();

    return (
        <MainLayout
            title={t("Jurnal sonlari")}
            description={t(
                "BHMI — Buxgalteriya hisobi va moliyaviy iqtisod jurnalining barcha sonlari arxivi.",
            )}
        >
            <Breadcrumb title={t("Jurnal sonlari")} />

            <div className="container mx-auto grid min-h-[550px] max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-3 lg:gap-16 lg:px-4">
                <div className="col-span-1 md:col-span-2">
                    <div className="mb-8 flex items-center gap-3">
                        <div className="h-8 w-1 rounded-full bg-gradient-to-b from-emerald-700 to-teal-600" />
                        <h2 className="text-2xl font-bold text-gray-900">
                            {t("Barcha jurnal sonlari")}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {data.map((archive) => (
                            <JournalCard key={archive.id} journal={archive} />
                        ))}
                    </div>

                    {/* Pagination */}
                    <Pagination meta={archives} label={t("son")} variant="public" />
                </div>

                <Right articles={articles} />
            </div>
        </MainLayout>
    );
}

export default Archive;
