import { useState } from "react";
import { ListIcon, RocketLaunchIcon, XIcon } from "@phosphor-icons/react";

const navigation = [
    { label: "Home", href: "#home" },
    { label: "Experience", href: "#features" },
    { label: "Contact", href: "#contact" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-6 sm:pt-5">
            <div className="relative mx-auto max-w-[1440px]">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080b12]/75 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:px-6 sm:py-4">
                    <a
                        href="#home"
                        onClick={closeMenu}
                        className="group flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline"
                        aria-label="MotionLab home"
                    >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-cyan-500/20 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
                            <RocketLaunchIcon size={21} weight="duotone" />
                        </span>
                        <span className="min-w-0">
                            <span className="block text-lg font-bold tracking-wide text-white sm:text-xl">
                                MotionLab
                            </span>
                            <span className="hidden text-[11px] tracking-wide text-slate-400 sm:block">
                                Heavy Motion Experience
                            </span>
                        </span>
                    </a>

                    <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
                        {navigation.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="group relative py-2 text-sm font-medium text-slate-300 transition hover:text-white"
                            >
                                {item.label}
                                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-blue-400 to-cyan-300 transition-transform duration-300 group-hover:scale-x-100" />
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <a
                            href="#features"
                            className="hidden rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/20 md:inline-flex"
                        >
                            Explore
                        </a>
                        <button
                            type="button"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-300/30 hover:bg-white/[0.08] focus-visible:outline md:hidden"
                            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                            onClick={() => setMenuOpen((open) => !open)}
                        >
                            {menuOpen ? <XIcon size={23} /> : <ListIcon size={23} />}
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <nav
                        id="mobile-navigation"
                        aria-label="Mobile navigation"
                        className="absolute inset-x-0 top-full mt-2 grid gap-1 rounded-2xl border border-white/10 bg-[#080b12]/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-2xl md:hidden"
                    >
                        {navigation.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={closeMenu}
                                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/[0.07] hover:text-cyan-200 focus-visible:outline"
                            >
                                {item.label}
                            </a>
                        ))}
                        <a
                            href="#features"
                            onClick={closeMenu}
                            className="mt-1 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white"
                        >
                            Explore the experience
                        </a>
                    </nav>
                )}
            </div>
        </header>
    );
}
