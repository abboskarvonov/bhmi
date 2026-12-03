import { Field, FileField, FormSection } from "@/Components/Custom/Form";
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
import { ABOUT_TYPES } from "@/lib/aboutTypes";
import { Translations } from "@/lib/i18n";
import { FormEvent } from "react";

export interface AboutFormData {
    name: Translations;
    type: string;
    content: Translations;
    file_url: File | string | null;
    _method?: string;
}

interface Props {
    data: AboutFormData;
    setData: <K extends keyof AboutFormData>(key: K, value: AboutFormData[K]) => void;
    errors: Partial<Record<string, string>>;
    progress?: number | null;
    currentFile?: string | null;
    onRemoveFile?: (e: FormEvent) => void;
}

function AboutFields({ data, setData, errors, progress, currentFile, onRemoveFile }: Props) {
    const tabs = useLocaleTabs([data.name, data.content], errors, ["name", "content"]);
    const { locale } = tabs;
    const required = locale === "uz";

    return (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
                <FormSection
                    title="Kontent"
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
                        label="Sarlavha"
                        htmlFor="name"
                        required={required}
                        error={localeError(errors, "name", locale)}
                    >
                        <Input
                            id="name"
                            lang={locale}
                            value={data.name[locale]}
                            placeholder="Sahifa sarlavhasi"
                            onChange={(e) =>
                                setData("name", { ...data.name, [locale]: e.target.value })
                            }
                        />
                    </Field>
                    <Field
                        label="Matn"
                        required={required}
                        error={localeError(errors, "content", locale)}
                    >
                        <RichEditor
                            key={`content-${locale}`}
                            value={data.content[locale]}
                            onChange={(val) =>
                                setData("content", { ...data.content, [locale]: val })
                            }
                            placeholder="Kontent kiriting..."
                            minHeight={360}
                        />
                    </Field>
                </FormSection>
            </div>

            <div className="space-y-6">
                <FormSection title="Sozlamalar">
                    <Field
                        label="Sahifa turi"
                        required
                        hint="Kontent saytning qaysi sahifasida chiqishini belgilaydi."
                        error={errors.type}
                    >
                        <Select value={data.type} onValueChange={(value) => setData("type", value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Sahifa turini tanlang" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {ABOUT_TYPES.map((type) => (
                                        <SelectItem key={type} value={type}>
                                            {type}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Field>
                </FormSection>

                <FormSection title="Ilova fayl">
                    <Field label="Fayl" error={errors.file_url}>
                        <FileField
                            file={data.file_url}
                            onChange={(file) => setData("file_url", file)}
                            currentPath={currentFile}
                            onRemoveCurrent={onRemoveFile}
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            hint="PDF, DOC, DOCX, JPG yoki PNG · 5 MB gacha"
                            progress={progress}
                        />
                    </Field>
                </FormSection>
            </div>
        </div>
    );
}

export default AboutFields;
