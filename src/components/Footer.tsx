"use client";

import { Logo } from "./Logo";

export const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative py-16 overflow-hidden">
            {/* Background matching site theme */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/80" />

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                {/* Main Footer Content */}
                <div className="flex flex-col items-center text-center space-y-8">
                    {/* Logo */}
                    <button
                        onClick={scrollToTop}
                        className="cursor-pointer bg-transparent border-none"
                    >
                        <Logo className="w-[140px] h-auto opacity-80 hover:opacity-100 transition-opacity" />
                    </button>

                    {/* Tagline */}
                    <p className="text-gray-400 font-manrope text-sm max-w-md leading-relaxed">
                        The behind-the-scenes partner for creators ready to monetize — without becoming marketers.
                    </p>

                    {/* Navigation Links */}
                    <nav className="flex flex-wrap justify-center gap-6 text-sm font-manrope">
                        <button
                            onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })}
                            className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer bg-transparent border-none"
                        >
                            Home
                        </button>
                        <button
                            onClick={() => document.getElementById("launch-system")?.scrollIntoView({ behavior: "smooth" })}
                            className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer bg-transparent border-none"
                        >
                            Process
                        </button>
                        <button
                            onClick={() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" })}
                            className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer bg-transparent border-none"
                        >
                            Results
                        </button>
                        <button
                            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                            className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer bg-transparent border-none"
                        >
                            Contact
                        </button>
                    </nav>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-blue-500/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-gray-500 font-manrope">
                        © {new Date().getFullYear()} ShadoFlow. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs text-gray-500 font-manrope">
                        {/* <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a> */}
                    </div>
                </div>
            </div>
        </footer>
    );
};
