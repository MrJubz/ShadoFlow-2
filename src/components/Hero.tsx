"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
    const scrollToSection = (targetId: string) => {
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <section id="hero" className="relative flex items-center py-20 lg:py-28 overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] left-[20%] w-[60%] h-[60%] bg-blue-500/20 blur-[150px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-20%] right-[20%] w-[50%] h-[50%] bg-indigo-500/15 blur-[150px] rounded-full" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto"
                >
                    {/* Badge */}
                    <span className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-manrope font-medium text-blue-300 backdrop-blur-sm">
                        Speed · Passive · Performance-Based
                    </span>

                    {/* Headline */}
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-semibold tracking-tight text-white font-khand leading-[1.1]">
                        Turn Your Followers Into Income —{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">
                            Without Doing Any Extra Work
                        </span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-base md:text-lg lg:text-xl text-gray-300 font-manrope leading-relaxed max-w-2xl">
                        The comprehensive backend system that turns your content and audience into predictable, passive revenue — while you stay focused on what you do best: creating.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                        <button
                            onClick={() => scrollToSection("contact")}
                            className="flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 text-lg font-medium transition-all font-manrope shadow-[0_0_40px_8px_rgba(59,130,246,0.4)] hover:shadow-[0_0_50px_12px_rgba(59,130,246,0.5)] hover:scale-105 cursor-pointer border-none"
                        >
                            Apply for Partnership
                            <ArrowRight className="h-5 w-5" />
                        </button>
                        <button
                            onClick={() => scrollToSection("launch-system")}
                            className="flex items-center gap-2 text-gray-300 hover:text-white font-manrope transition-colors px-4 py-3 cursor-pointer bg-transparent border-none"
                        >
                            How it works
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
