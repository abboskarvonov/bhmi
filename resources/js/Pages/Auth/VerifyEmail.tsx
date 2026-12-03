import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

import { useTrans } from "@/lib/i18n";
export default function VerifyEmail({ status }: { status?: string }) {
    const { t } = useTrans();
    const { post, processing } = useForm({});

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title={t("Emailni tasdiqlash")} />

            <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                {t("Ro'yxatdan o'tganingiz uchun rahmat! Boshlashdan oldin emailingizga yuborilgan havola orqali manzilingizni tasdiqlang. Xat kelmagan bo'lsa, qayta yuboramiz.")}
            </div>

            {status === 'verification-link-sent' && (
                <div className="mb-4 text-sm font-medium text-green-600 dark:text-green-400">
                    {t("Ro'yxatdan o'tishda ko'rsatgan email manzilingizga yangi tasdiqlash havolasi yuborildi.")}
                </div>
            )}

            <form onSubmit={submit}>
                <div className="mt-4 flex items-center justify-between">
                    <PrimaryButton disabled={processing}>
                        {t("Tasdiqlash xatini qayta yuborish")}
                    </PrimaryButton>

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:text-gray-400 dark:hover:text-gray-100 dark:focus:ring-offset-gray-800"
                    >
                        {t("Chiqish")}
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
