"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const iDoItems = [
    "Design and structure monetization offers",
    "Define positioning, pricing, and packaging that fits your audience",
    "Build funnels, email sequences, and checkout systems",
    "Plan and execute launches behind the scenes",
    "Optimize conversion and revenue post-launch",
    "Own the monetization layer of your business end-to-end"
];

const youDoItems = [
    "Create content and build trust with your audience",
    "Be the face, voice, and vision of the brand",
    "Stay focused on creativity — not monetization mechanics"
];

export const ContrastTable = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-5xl">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        The Split
                    </span>
                    <h2 className="text-4xl md:text-6xl font-khand font-semibold text-white">
                        What I Do For You{" "}
                        <span className="text-gray-400">(And What You Don't Have To Do)</span>
                    </h2>
                </div>

                {/* Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* What I Do */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Glow */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />

                        <div className="bg-slate-800/70 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-8 relative z-10 shadow-xl shadow-blue-500/10 h-full">
                            <h3 className="text-2xl font-khand font-semibold text-white mb-6 flex items-center gap-3">
                                What I Do
                                <span className="text-xs font-manrope font-semibold text-blue-200 tracking-wider uppercase border border-blue-400/30 px-3 py-1 rounded-full bg-blue-500/20">
                                    Shadow Operator
                                </span>
                            </h3>
                            <ul className="space-y-4">
                                {iDoItems.map((item, index) => (
                                    <li key={index} className="flex items-start gap-4 text-white font-manrope text-lg">
                                        <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0 shadow-md mt-0.5">
                                            <Check className="w-4 h-4 text-slate-900" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    {/* What You Do */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-slate-800/50 backdrop-blur-md border border-white/10 rounded-2xl p-8 h-full"
                    >
                        <h3 className="text-2xl font-khand font-semibold text-white/70 mb-6">
                            What You Do
                        </h3>
                        <ul className="space-y-4">
                            {youDoItems.map((item, index) => (
                                <li key={index} className="flex items-start gap-4 text-gray-300 font-manrope text-lg">
                                    <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                                        <Check className="w-4 h-4 text-gray-400" />
                                    </div>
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
