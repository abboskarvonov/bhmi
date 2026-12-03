import { DateField, Field, FileField, FormSection } from "@/Components/Custom/Form";
import { localeError, LocaleTabs, useLocaleTabs } from "@/Components/Custom/LocaleTabs";
import { Input } from "@/Components/ui/input";
import { Translations } from "@/lib/i18n";
import { FormEvent } from "react";

export interface JournalFormData {
    name: Translations;
    date: Date | string | null;
    file_url: File | string | null;
    _method?: string;
}

interface Props {
    data: JournalFormData;
    setData: <K extends keyof JournalFormData>(key: K, value: JournalFormData[K]) => void;
    errors: Partial<Record<string, string>>;
    progress?: number | null;
    currentFile?: string | null;
    onRemoveFile?: (e: FormEvent) => void;
}

function JournalFields({ data, setData, errors, progress, currentFile, onRemoveFile }: Props) {
    const tabs = useLocaleTabs([data.name], errors, ["name"]);
    const { locale } = tabs;

    return (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
                <FormSection
                    title="Asosiy ma'lumotlar"
                    description="O'zbekcha majburiy; boshqa tillar bo'sh qolsa, o'zbekcha ko'rsatiladi."
                    actions={
                        <LocaleTabs
                            value={locale}
                            onChange={tabs.setLocale}
                            filled={tabs.filled}
                            invalid={tabs.invalid}
                        />
                    }
                >
                    <Field
                        label="Son nomi"
                        htmlFor="name"
                        required={locale === "uz"}
                        hint={
                            {
                                uz: "Masalan: 2026-yil 11-son, Sentyabr",
                                ru: "Например: 2026 год, выпуск 11, Сентябрь",
                                en: "E.g.: 2026, Issue 11, September",
                            }[locale]
                        }
                        error={localeError(errors, "name", locale)}
                    >
                        <Input
                            id="name"
                            lang={locale}
                            value={data.name[locale]}
                            onChange={(e) =>
                                setData("name", { ...data.name, [locale]: e.target.value })
                            }
                        />
                    </Field>
                    <Field label="Chiqish sanasi" error={errors.date} className="sm:max-w-xs">
                        <DateField
                            value={data.date}
                            invalid={!!errors.date}
                            onChange={(date) => setData("date", date ?? null)}
                        />
                    </Field>
                </FormSection>
            </div>

            <FormSection title="Jurnal fayli">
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
    );
}

export default JournalFields;
