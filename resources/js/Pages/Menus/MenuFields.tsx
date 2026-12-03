import { Field, FormSection } from "@/Components/Custom/Form";
import { localeError, LocaleTabs, useLocaleTabs } from "@/Components/Custom/LocaleTabs";
import { Input } from "@/Components/ui/input";
import { Translations } from "@/lib/i18n";

export interface MenuFormData {
    name: Translations;
    slug: string;
    _method?: string;
}

interface Props {
    data: MenuFormData;
    setData: <K extends keyof MenuFormData>(key: K, value: MenuFormData[K]) => void;
    errors: Partial<Record<string, string>>;
}

function MenuFields({ data, setData, errors }: Props) {
    const tabs = useLocaleTabs([data.name], errors, ["name"]);
    const { locale } = tabs;

    return (
        <div className="max-w-2xl">
            <FormSection
                title="Menyu ma'lumotlari"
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
                    label="Nomi"
                    htmlFor="name"
                    required={locale === "uz"}
                    error={localeError(errors, "name", locale)}
                >
                    <Input
                        id="name"
                        lang={locale}
                        value={data.name[locale]}
                        placeholder={
                            { uz: "Masalan: Jurnal haqida", ru: "Например: О журнале", en: "E.g.: About the journal" }[locale]
                        }
                        onChange={(e) =>
                            setData("name", { ...data.name, [locale]: e.target.value })
                        }
                    />
                </Field>
                <Field
                    label="Slug"
                    htmlFor="slug"
                    required
                    hint="URL qismi (barcha tillar uchun bitta): kichik lotin harflari va tire, masalan jurnal-haqida"
                    error={errors.slug}
                >
                    <Input
                        id="slug"
                        value={data.slug}
                        placeholder="jurnal-haqida"
                        onChange={(e) => setData("slug", e.target.value)}
                    />
                </Field>
            </FormSection>
        </div>
    );
}

export default MenuFields;
