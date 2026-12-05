import { Field, FormSection } from "@/Components/Custom/Form";
import { localeError, LocaleTabs, useLocaleTabs } from "@/Components/Custom/LocaleTabs";
import { Input } from "@/Components/ui/input";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";
import { Translations } from "@/lib/i18n";
import { BoardGroup } from "@/types/board";

export const GROUP_LABELS: Record<BoardGroup, { title: string; hint: string }> = {
    editorial: {
        title: "Tahririyat jamoasi",
        hint: "Kengash raisi, bosh muharrir, oʻrinbosar, masʼul kotib va boshqalar",
    },
    leadership: {
        title: "Tahrir kengashi rahbariyati",
        hint: "Kengash raisi va uning oʻrinbosarlari",
    },
    member: {
        title: "Kengash aʼzolari",
        hint: "Tahririyat hayʼati va jamoatchilik kengashi aʼzolari",
    },
};

export interface BoardMemberFormData {
    group: BoardGroup;
    name: Translations;
    position: Translations;
    degree: Translations;
    affiliation: Translations;
    is_featured: boolean;
    sort_order: number | string;
}

type TrKey = "name" | "position" | "degree" | "affiliation";

interface Props {
    data: BoardMemberFormData;
    setData: <K extends keyof BoardMemberFormData>(key: K, value: BoardMemberFormData[K]) => void;
    errors: Partial<Record<string, string>>;
}

const PLACEHOLDERS: Record<TrKey, Translations> = {
    name: { uz: "Familiya Ism Otasining ismi", ru: "Фамилия Имя Отчество", en: "Surname Name Patronymic" },
    position: { uz: "Masalan: Boş muharrir", ru: "Например: Главный редактор", en: "E.g.: Editor-in-Chief" },
    degree: { uz: "Masalan: i.f.d., professor", ru: "Например: д.э.н., профессор", en: "E.g.: DSc (Econ.), Professor" },
    affiliation: { uz: "Masalan: Samarqand", ru: "Например: Самарканд", en: "E.g.: Samarkand" },
};

function BoardMemberFields({ data, setData, errors }: Props) {
    const tabs = useLocaleTabs(
        [data.name, data.position, data.degree, data.affiliation],
        errors,
        ["name", "position", "degree", "affiliation"],
    );
    const { locale } = tabs;

    const input = (key: TrKey, label: string, opts: { required?: boolean; hint?: string } = {}) => (
        <Field
            label={label}
            htmlFor={key}
            required={opts.required && locale === "uz"}
            hint={opts.hint}
            error={localeError(errors, key, locale)}
        >
            <Input
                id={key}
                lang={locale}
                value={data[key][locale]}
                placeholder={PLACEHOLDERS[key][locale]}
                onChange={(e) => setData(key, { ...data[key], [locale]: e.target.value })}
            />
        </Field>
    );

    return (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
                <FormSection
                    title="Aʼzo maʼlumotlari"
                    description="Oʻzbekcha F.I.Sh. majburiy; boshqa tillar boʻsh qolsa, oʻzbekchasi koʻrsatiladi."
                    actions={
                        <LocaleTabs
                            value={locale}
                            onChange={tabs.setLocale}
                            filled={tabs.filled}
                            invalid={tabs.invalid}
                        />
                    }
                >
                    {input("name", "F.I.Sh.", { required: true })}
                    {input("position", "Lavozim", {
                        hint: "Tahririyat jamoasi va rahbariyat kartalarida yuqorida chiqadi",
                    })}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {input("degree", "Ilmiy daraja va unvon")}
                        {input("affiliation", "Ish joyi / shahar")}
                    </div>
                </FormSection>
            </div>

            <FormSection title="Joylashuv">
                <Field label="Boʻlim" required error={errors.group}>
                    <Select
                        value={data.group}
                        onValueChange={(value) => setData("group", value as BoardGroup)}
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {(Object.keys(GROUP_LABELS) as BoardGroup[]).map((g) => (
                                    <SelectItem key={g} value={g}>
                                        {GROUP_LABELS[g].title}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">{GROUP_LABELS[data.group].hint}</p>
                </Field>

                <Field
                    label="Tartib raqami"
                    htmlFor="sort_order"
                    hint="Kichik raqam yuqorida turadi"
                    error={errors.sort_order}
                >
                    <Input
                        id="sort_order"
                        type="number"
                        min={0}
                        value={data.sort_order}
                        onChange={(e) => setData("sort_order", e.target.value)}
                        className="sm:max-w-32"
                    />
                </Field>

                {data.group === "editorial" && (
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 p-3">
                        <input
                            type="checkbox"
                            checked={data.is_featured}
                            onChange={(e) => setData("is_featured", e.target.checked)}
                            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span>
                            <span className="block text-sm font-medium text-gray-800">
                                Katta karta
                            </span>
                            <span className="block text-xs text-gray-500">
                                Bosh muharrir uchun — alohida, kengroq karta boʻlib chiqadi
                            </span>
                        </span>
                    </label>
                )}
            </FormSection>
        </div>
    );
}

export default BoardMemberFields;
