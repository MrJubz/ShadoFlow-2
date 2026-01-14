"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const goodFit = [
    "Validated audience (10k+ followers)",
    "Ready to delegate 100%",
    "Long-term brand vision"
];

const notFit = [
    "Total beginners (no audience yet)",
    "Micromanagers",
    "Looking for quick cash grabs"
];

export const WhoThisIsFor = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-5xl">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        Fit Check
                    </span>
                    <h2 className="text-4xl md:text-6xl font-khand font-semibold text-white">
                        Who This Is For
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Good Fit */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-slate-800/60 backdrop-blur-md border border-blue-500/20 rounded-2xl p-8 shadow-lg shadow-blue-500/5"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                                <Check className="w-6 h-6 text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-khand font-semibold text-white">Good Fit</h3>
                        </div>
                        <ul className="space-y-4">
                            {goodFit.map((item, index) => (
                                <li key={index} className="flex items-center gap-3 text-gray-200 font-manrope text-lg">
                                    <Check className="w-5 h-5 text-blue-400 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Not A Fit */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 opacity-80"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                                <X className="w-6 h-6 text-red-400/70" />
                            </div>
                            <h3 className="text-2xl font-khand font-semibold text-white/70">Not A Fit</h3>
                        </div>
                        <ul className="space-y-4">
                            {notFit.map((item, index) => (
                                <li key={index} className="flex items-center gap-3 text-gray-400 font-manrope text-lg">
                                    <X className="w-5 h-5 text-red-400/50 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
