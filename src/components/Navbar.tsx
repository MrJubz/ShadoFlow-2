"use client";

import { Logo } from "./Logo";

const NAV_LINKS = [
    { label: "How It Works", targetId: "launch-system" },
    { label: "Results", targetId: "results" },
    { label: "Pricing", targetId: "pricing" },
];

export const Navbar = () => {
    const scrollToSection = (targetId: string) => {
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-4">
            <div className="flex w-full max-w-[1400px] items-center justify-between rounded-full bg-white/5 px-6 py-3 backdrop-blur-md border border-white/10 shadow-sm transition-all">
                {/* Logo */}
                <button onClick={scrollToTop} className="flex items-center gap-2 bg-transparent border-none cursor-pointer">
                    <Logo className="h-8 w-auto text-primary" />
                </button>

                {/* Links */}
                <div className="hidden md:flex items-center gap-10">
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.label}
                            onClick={() => scrollToSection(link.targetId)}
                            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors font-sans cursor-pointer bg-transparent border-none"
                        >
                            {link.label}
                        </button>
                    ))}
                </div>

                {/* CTA Button */}
                <button
                    onClick={() => scrollToSection("contact")}
                    className="hidden md:inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity font-sans cursor-pointer border-none"
                >
                    Apply
                </button>

                {/* Mobile Menu Trigger (Placeholder) */}
                <div className="md:hidden">
                    {/* Hamburger Icon */}
                    <div className="h-6 w-6 bg-white/20 rounded"></div>
                </div>
            </div>
        </nav>
    );
};
