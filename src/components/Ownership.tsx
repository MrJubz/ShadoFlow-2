"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const ownershipAreas = [
    {
        title: "High-Ticket Offers",
        description: "We design and package your knowledge into premium assets that sell for $2k - $10k+."
    },
    {
        title: "The Conversion Funnel",
        description: "I build the landing pages, VSLs, and checkout flows that turn traffic into buyers."
    },
    {
        title: "Email Automation",
        description: "Writing and installing the backend sequences that sell while you sleep."
    },
    {
        title: "Team & Operations",
        description: "Hiring and managing the support staff so you never deal with 'admin' work."
    },
    {
        title: "The Growth Loop",
        description: "Reinvesting profit into paid traffic to scale your audience on autopilot."
    }
];

export const Ownership = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                    {/* Left Column: List */}
                    <div className="flex flex-col gap-12">
                        {/* Header Content */}
                        <div>
                            <h2 className="text-4xl md:text-6xl font-khand font-semibold mb-6 text-white">
                                The Monetization System
                            </h2>
                            <p className="text-lg md:text-xl text-gray-400 font-manrope max-w-md leading-relaxed">
                                I don't just "manage" things. I install assets that belong to you.
                                This is the infrastructure of a 7-figure creator business.
                            </p>
                        </div>

                        {/* Interactive List */}
                        <div className="flex flex-col gap-2">
                            {ownershipAreas.map((area, index) => (
                                <div
                                    key={index}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    className="cursor-pointer group py-2"
                                >
                                    <h3
                                        className={cn(
                                            "text-3xl md:text-5xl font-khand font-medium transition-all duration-300",
                                            activeIndex === index
                                                ? "text-white translate-x-4"
                                                : "text-white/30 group-hover:text-white/60"
                                        )}
                                    >
                                        {area.title}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Detail Panel */}
                    <div className="sticky top-24">
                        <div className="relative aspect-[4/5] w-full max-h-[600px] rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-white/10 overflow-hidden flex flex-col items-center justify-center p-8 md:p-12 text-center shadow-2xl shadow-blue-900/5">

                            {/* Decorative gradient blob */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeIndex}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    className="relative z-10 flex flex-col items-center gap-6"
                                >
                                    <span className="text-sm font-manrope font-bold tracking-widest text-white/40 uppercase">
                                        0{activeIndex + 1} — Asset
                                    </span>
                                    <h4 className="text-3xl md:text-5xl font-khand font-bold text-white leading-tight">
                                        {ownershipAreas[activeIndex].title}
                                    </h4>
                                    <div className="h-px w-24 bg-white/20 my-2" />
                                    <p className="text-xl md:text-2xl font-manrope text-gray-300 leading-relaxed max-w-md">
                                        {ownershipAreas[activeIndex].description}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
