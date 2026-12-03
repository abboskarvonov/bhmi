import { DateField, Field, FileField, FormSection } from "@/Components/Custom/Form";
import { localeError, LocaleTabs, useLocaleTabs } from "@/Components/Custom/LocaleTabs";
import { Input } from "@/Components/ui/input";
import RichEditor from "@/Components/ui/RichEditor";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";
import { Translations } from "@/lib/i18n";
import { FormEvent } from "react";

export interface ArticleFormData {
    name: Translations;
    author: Translations;
    pages: string;
    date: Date | string | null;
    journal_issue_id: string;
    keywords: Translations;
    annotations: Translations;
    file_url: File | string | null;
    _method?: string;
}

type TranslatableKey = "name" | "author" | "keywords" | "annotations";

interface Props {
    data: ArticleFormData;
    setData: <K extends keyof ArticleFormData>(key: K, value: ArticleFormData[K]) => void;
    errors: Partial<Record<string, string>>;
    journals: { id: number | string; name: string }[];
    progress?: number | null;
    currentFile?: string | null;
    onRemoveFile?: (e: FormEvent) => void;
}

function ArticleFields({
    data,
    setData,
    errors,
    journals,
    progress,
    currentFile,
    onRemoveFile,
}: Props) {
    const tabs = useLocaleTabs(
        [data.name, data.author, data.keywords, data.annotations],
        errors,
        ["name", "author", "keywords", "annotations"],
    );
    const { locale } = tabs;

    const setTr = (key: TranslatableKey, value: string) =>
        setData(key, { ...data[key], [locale]: value });

    const localeTabs = (
        <LocaleTabs
            value={locale}
            onChange={tabs.setLocale}
            filled={tabs.filled}
            invalid={tabs.invalid}
        />
    );

    const required = locale === "uz";

    return (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="space-y-6 xl:col-span-2">
                <FormSection
                    title="Asosiy ma'lumotlar"
                    description="O'zbekcha majburiy; ruscha va inglizcha bo'sh qolsa, o'zbekcha ko'rsatiladi."
                    actions={localeTabs}
                >
                    <Field
                        label="Maqola nomi"
                        htmlFor="name"
                        required={required}
                        error={localeError(errors, "name", locale)}
                    >
                        <Input
                            id="name"
                            lang={locale}
                            value={data.name[locale]}
                            placeholder="Maqola sarlavhasi"
                            onChange={(e) => setTr("name", e.target.value)}
                        />
                    </Field>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                        <Field
                            label="Muallif(lar)"
                            htmlFor="author"
                            required={required}
                            error={localeError(errors, "author", locale)}
                            className="sm:col-span-2"
                        >
                            <Input
                                id="author"
                                lang={locale}
                                value={data.author[locale]}
                                placeholder="F.I.Sh."
                                onChange={(e) => setTr("author", e.target.value)}
                            />
                        </Field>
                        <Field
                            label="Sahifalar"
                            htmlFor="pages"
                            required
                            hint="Barcha tillar uchun bir xil. Masalan: 12-18"
                            error={errors.pages}
                        >
                            <Input
                                id="pages"
                                value={data.pages}
                                placeholder="12-18"
                                onChange={(e) => setData("pages", e.target.value)}
                            />
                        </Field>
                    </div>
                </FormSection>

                <FormSection
                    title="Mazmuni"
                    description="Saytdagi maqola sahifasida ko'rsatiladi."
                    actions={localeTabs}
                >
                    <Field
                        label="Kalit so'zlar"
                        error={localeError(errors, "keywords", locale)}
                    >
                        <RichEditor
                            key={`keywords-${locale}`}
                            value={data.keywords[locale]}
                            onChange={(val) => setTr("keywords", val)}
                            placeholder="Kalit so'zlarni kiriting..."
                            minHeight={140}
                        />
                    </Field>
                    <Field
                        label="Annotatsiya"
                        error={localeError(errors, "annotations", locale)}
                    >
                        <RichEditor
                            key={`annotations-${locale}`}
                            value={data.annotations[locale]}
                            onChange={(val) => setTr("annotations", val)}
                            placeholder="Annotatsiya kiriting..."
                            minHeight={260}
                        />
                    </Field>
                </FormSection>
            </div>

            <div className="space-y-6">
                <FormSection title="Nashr">
                    <Field label="Jurnal soni" required error={errors.journal_issue_id}>
                        <Select
                            value={data.journal_issue_id}
                            onValueChange={(value) => setData("journal_issue_id", value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Jurnal sonini tanlang" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {journals.map((journal) => (
                                        <SelectItem
                                            key={journal.id}
                                            value={journal.id.toString()}
                                        >
                                            {journal.name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Nashr sanasi" required error={errors.date}>
                        <DateField
                            value={data.date}
                            invalid={!!errors.date}
                            onChange={(date) => setData("date", date ?? null)}
                        />
                    </Field>
                </FormSection>

                <FormSection title="Maqola fayli">
                    <Field label="PDF fayl" error={errors.file_url}>
                        <FileField
                            file={data.file_url}
                            onChange={(file) => setData("file_url", file)}
                            currentPath={currentFile}
                            onRemoveCurrent={onRemoveFile}
                            accept=".pdf,.doc,.docx"
                            hint="PDF, DOC yoki DOCX · 10 MB gacha"
                            progress={progress}
                        />
                    </Field>
                </FormSection>
            </div>
        </div>
    );
}

export default ArticleFields;
