"use client";

import { motion } from "framer-motion";

export const WhatChanges = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-6xl mx-auto"
                >
                    <h2 className="text-4xl md:text-6xl font-khand font-semibold mb-20 text-center text-white">
                        What Changes For You
                    </h2>

                    <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2rem] p-10 md:p-20 relative overflow-hidden shadow-2xl">
                        {/* Decorative background blur */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 relative z-10">
                            {/* Current State */}
                            <div className="space-y-10">
                                <h3 className="text-xl font-manrope font-bold text-white/40 uppercase tracking-[0.2em]">The Current State</h3>
                                <ul className="space-y-8 font-manrope text-xl md:text-2xl text-gray-500">
                                    <li className="border-l-2 border-white/5 pl-8 py-2">Constant context switching between "Creator" and "CEO".</li>
                                    <li className="border-l-2 border-white/5 pl-8 py-2">Revenue anxiety due to inconsistent systems.</li>
                                    <li className="border-l-2 border-white/5 pl-8 py-2">Drowning in administrative noise and logistics.</li>
                                </ul>
                            </div>

                            {/* New Reality */}
                            <div className="space-y-10">
                                <h3 className="text-xl font-manrope font-bold text-white uppercase tracking-[0.2em] flex items-center gap-3">
                                    The New Reality
                                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                                </h3>
                                <ul className="space-y-8 font-manrope text-xl md:text-2xl text-white">
                                    <li className="border-l-2 border-white pl-8 py-2">Quiet.</li>
                                    <li className="border-l-2 border-white pl-8 py-2">Predictable.</li>
                                    <li className="border-l-2 border-white pl-8 py-2">Profitable.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
