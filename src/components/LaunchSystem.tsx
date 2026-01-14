"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const statCards = [
    {
        stat: "Day 1",
        label: "Audit & clarity"
    },
    {
        stat: "Days 2–14",
        label: "Build the system"
    },
    {
        stat: "Day 15+",
        label: "Launch & iterate"
    }
];

export const LaunchSystem = () => {
    return (
        <section id="launch-system" className="py-20 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        Process
                    </span>
                    <h2 className="text-3xl md:text-5xl font-khand font-semibold text-white mb-3">
                        The Shadow Partnership{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                            Launch System
                        </span>
                    </h2>
                    <p className="text-gray-400 font-manrope text-base md:text-lg max-w-2xl mx-auto">
                        A behind-the-scenes way to turn your audience into revenue — without turning you into a marketer.
                    </p>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {statCards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-800/40 backdrop-blur-md border border-blue-500/20 rounded-2xl p-6 text-center hover:border-blue-400/40 transition-all"
                        >
                            <div className="text-3xl md:text-4xl font-khand font-semibold text-white mb-1">
                                {card.stat}
                            </div>
                            <div className="text-gray-400 font-manrope text-sm">
                                {card.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Content Box */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-slate-800/60 backdrop-blur-md border border-blue-500/20 rounded-2xl p-8 md:p-10"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Left Column */}
                        <div>
                            <h3 className="text-xl md:text-2xl font-khand font-semibold text-white mb-6">
                                How the partnership works:
                            </h3>

                            <div className="space-y-5">
                                <div className="flex gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mt-0.5">
                                        <Check className="w-3.5 h-3.5 text-blue-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-manrope font-semibold mb-1">
                                            Step 1 — The Audit
                                        </h4>
                                        <p className="text-gray-400 font-manrope text-sm leading-relaxed">
                                            We review your audience, content, and existing assets to identify the clearest monetization opportunity.
                                        </p>
                                    </div>
                                </div>

                                <div className="pl-9">
                                    <p className="text-gray-300 font-manrope text-sm leading-relaxed italic border-l-2 border-blue-500/30 pl-4">
                                        The goal is simple: clarity on what to sell, who it's for, and how it should be positioned.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div>
                            <h3 className="text-xl md:text-2xl font-khand font-semibold text-white mb-6">
                                What happens next:
                            </h3>

                            <div className="space-y-5">
                                <div className="flex gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mt-0.5">
                                        <Check className="w-3.5 h-3.5 text-blue-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-manrope font-semibold mb-1">
                                            Step 2 — The Build
                                        </h4>
                                        <p className="text-gray-400 font-manrope text-sm leading-relaxed">
                                            I build the entire monetization system behind the scenes — offer, funnels, emails, checkout, and launch structure.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mt-0.5">
                                        <Check className="w-3.5 h-3.5 text-blue-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-manrope font-semibold mb-1">
                                            Step 3 — The Launch
                                        </h4>
                                        <p className="text-gray-400 font-manrope text-sm leading-relaxed">
                                            We deploy the system to your existing audience with clean execution and no chaos on your end.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Tagline */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-center mt-10"
                >
                    <p className="text-lg md:text-xl font-manrope text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200 font-medium">
                        You stay focused on creating and showing up — I handle everything behind the scenes.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
