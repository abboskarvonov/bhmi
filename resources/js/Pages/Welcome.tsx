import Hero from "@/Components/Home/Hero";
import Main from "@/Components/Home/Main";
import MainLayout from "@/Layouts/MainLayout";
import { stripHtml } from "@/lib/utils";
import { About } from "@/types/about";
import { Article } from "@/types/article";
import { Journal } from "@/types/journal";
import { useTrans } from "@/lib/i18n";

interface Props {
    about: About | null;
    journals: Journal[];
    latest_journal: Journal | null;
    articles: Article[];
    hero_image: string;
}

export default function Welcome({
    about,
    journals,
    latest_journal,
    articles,
    hero_image,
}: Props) {
    const { t } = useTrans();
    const description = about?.content
        ? stripHtml(about.content, 160)
        : undefined;

    return (
        <MainLayout title={t("Bosh sahifa")} description={description}>
            <Hero latest_journal={latest_journal} image={hero_image} />
            <Main about={about} journals={journals} articles={articles} />
        </MainLayout>
    );
}
