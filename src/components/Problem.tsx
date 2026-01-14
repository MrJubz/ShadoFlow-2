"use client";

import { motion } from "framer-motion";

export const Problem = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">

                    {/* Left Column: Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                            The Problem
                        </span>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-khand font-semibold text-white leading-tight">
                            You're Doing Everything Right...{" "}
                            <span className="text-gray-400">Except The Part That Makes Money</span>
                        </h2>
                    </motion.div>

                    {/* Right Column: Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="relative"
                    >
                        {/* Background Glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-blue-500/15 blur-[80px] rounded-full pointer-events-none" />

                        <div className="bg-slate-800/70 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-8 relative z-10 shadow-xl shadow-blue-500/5">
                            <ul className="space-y-5 font-manrope text-lg text-gray-200">
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1 text-xl">•</span>
                                    <span>You have the <span className="text-white font-semibold">audience</span>.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1 text-xl">•</span>
                                    <span>You have the <span className="text-white font-semibold">engagement</span>.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1 text-xl">•</span>
                                    <span>You have the <span className="text-white font-semibold">content quality</span>.</span>
                                </li>
                                <li className="flex items-start gap-3 pt-4 border-t border-white/10">
                                    <span className="text-red-400 mt-1 text-xl">✕</span>
                                    <span className="text-gray-300">But your revenue <span className="text-white font-semibold">doesn't match</span> your influence.</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
