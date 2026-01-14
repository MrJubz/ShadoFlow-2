"use client";

import { motion } from "framer-motion";

export const Pricing = () => {
    return (
        <section id="pricing" className="py-24 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[400px] bg-blue-500/15 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-slate-800/70 backdrop-blur-2xl border border-blue-500/30 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-blue-500/10"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent pointer-events-none" />

                    <div className="relative z-10">
                        <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                            Pricing
                        </span>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-khand font-bold mb-8 text-white">
                            You Only Pay{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                                From Profits
                            </span>
                        </h2>

                        <div className="h-px w-32 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent mx-auto mb-8" />

                        <p className="text-xl md:text-2xl text-gray-200 font-manrope leading-relaxed max-w-2xl mx-auto">
                            No monthly retainers. No setup fees.{" "}
                            <span className="text-white font-semibold">
                                I invest the infrastructure. We split the revenue.
                            </span>
                        </p>

                        <div className="mt-10 inline-flex items-center gap-4 px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/30">
                            <span className="text-blue-200 font-manrope font-semibold">0% Risk</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                            <span className="text-blue-200 font-manrope font-semibold">100% Performance</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
