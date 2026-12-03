import { Link, router, useForm, usePage } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { FaUser, FaUserPlus } from "react-icons/fa6";
import { FiLogIn, FiLogOut, FiSearch } from "react-icons/fi";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { LanguageSwitcher } from "../Custom/LanguageSwitcher";
import Mobile from "./Mobile";
import { NAV_LINKS } from "@/lib/navLinks";
import { useTrans } from "@/lib/i18n";


function Header() {
    const { post } = useForm();
    const user = usePage().props.auth.user;
    const { t } = useTrans();
    const [open, setOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 50);
        } else {
            setSearchQuery("");
        }
    }, [open]);

    // Ichki sahifalar ham oʻz boʻlimini belgilaydi (maqola → Maqolalar)
    const isActive = (name: string) =>
        route().current(name) ||
        (name === "article" && route().current("articleview")) ||
        (name === "archive" && route().current("archiveview"));

    const handleLogout = () => {
        post(route("logout"));
    };

    const handleSearch = () => {
        if (searchQuery.trim() !== "") {
            setOpen(false);
            router.get(route("search"), { q: searchQuery.trim() });
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleSearch();
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-800 shadow-lg">
            {/* Top accent line */}
            <div className="h-0.5 w-full bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400" />

            <div className="container flex items-center justify-between gap-4 py-3">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex min-w-0 items-center gap-3 text-base font-bold text-white transition-opacity hover:opacity-90 sm:text-lg"
                    aria-label={t("Bosh sahifaga o'tish")}
                >
                    <div className="shrink-0 rounded-xl bg-white p-1">
                        <img
                            src="/img/logo_min.webp"
                            className="w-10 sm:w-12"
                            alt={t("BHMI logotipi")}
                            width={48}
                            height={48}
                            loading="eager"
                        />
                    </div>
                    <span className="min-w-0 leading-tight text-emerald-50 sm:whitespace-nowrap">
                        {t("Buxgalteriya hisobi")}
                        <br />
                        <span className="text-sm font-medium text-emerald-200">
                            {t("va moliyaviy iqtisod jurnali")}
                        </span>
                    </span>
                </Link>

                {/* Amallar: til, qidiruv, kirish */}
                <div className="flex shrink-0 items-center gap-2 text-sm font-medium sm:gap-3">
                    {/* Til tanlash */}
                    <LanguageSwitcher className="hidden sm:block" />

                    {/* Search button */}
                    <button
                        onClick={() => setOpen(true)}
                        aria-label={t("Qidirish")}
                        className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-emerald-100 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white"
                    >
                        <FiSearch className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {/* Divider */}
                    <div className="mx-1 h-6 w-px bg-emerald-600" />

                    {/* Auth buttons */}
                    {user ? (
                        <>
                            <Link href={route("dashboard")}>
                                <button
                                    aria-label={t("Boshqaruv paneli")}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-emerald-100 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white"
                                >
                                    <FaUser
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                </button>
                            </Link>
                            <button
                                onClick={handleLogout}
                                aria-label={t("Chiqish")}
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-emerald-100 backdrop-blur-sm transition-all hover:bg-red-500/30 hover:text-red-200"
                            >
                                <FiLogOut
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href={route("login")}>
                                <button
                                    aria-label={t("Kirish")}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-emerald-100 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white"
                                >
                                    <FiLogIn
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                </button>
                            </Link>
                            <Link href={route("register")}>
                                <button
                                    aria-label={t("Ro'yxatdan o'tish")}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-emerald-100 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white"
                                >
                                    <FaUserPlus
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                </button>
                            </Link>
                        </>
                    )}

                    <Mobile />
                </div>
            </div>

            {/* 2-qator: menyu (lg dan katta ekranlarda) */}
            <nav
                aria-label={t("Asosiy navigatsiya")}
                className="hidden border-t border-white/10 bg-black/10 lg:block"
            >
                <ul className="container flex items-center gap-1">
                    {NAV_LINKS.map((link) => {
                        const active = isActive(link.route);
                        return (
                            <li key={link.route}>
                                <Link
                                    href={route(link.route)}
                                    aria-current={active ? "page" : undefined}
                                    className={
                                        "relative flex h-12 items-center whitespace-nowrap px-4 text-sm font-medium transition-colors " +
                                        (active
                                            ? "text-white"
                                            : "text-emerald-100/80 hover:text-white")
                                    }
                                >
                                    {t(link.label)}
                                    <span
                                        className={
                                            "absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-emerald-300 transition-transform duration-300 " +
                                            (active ? "scale-x-100" : "scale-x-0")
                                        }
                                    />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Search modal */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>{t("Qidirish")}</DialogTitle>
                    </DialogHeader>
                    <div className="flex items-center gap-2 pt-2">
                        <div className="relative flex-1">
                            <FiSearch
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                aria-hidden="true"
                            />
                            <input
                                ref={inputRef}
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={t("Kalit so'z kiriting...")}
                                className="w-full rounded-md border border-gray-300 bg-white py-2 pl-9 pr-4 text-sm text-gray-700 placeholder-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                aria-label={t("Qidiruv maydoni")}
                            />
                        </div>
                        <button
                            onClick={handleSearch}
                            aria-label={t("Qidirish")}
                            className="flex items-center gap-2 rounded-md bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
                        >
                            <FiSearch className="h-4 w-4" aria-hidden="true" />
                            {t("Qidirish")}
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </header>
    );
}

export default Header;
