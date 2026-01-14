"use client";

import { motion } from "framer-motion";

export const Partnership = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-5xl">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        Partnership
                    </span>
                    <h2 className="text-4xl md:text-6xl font-khand font-semibold text-white">
                        The Partnership{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">Model</span>
                    </h2>
                </div>

                {/* Phases */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Phase 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-slate-800/60 backdrop-blur-md border border-blue-500/20 rounded-2xl p-8 shadow-lg shadow-blue-500/5"
                    >
                        <span className="inline-block text-blue-400 font-bold tracking-widest uppercase text-sm mb-4 border border-blue-500/30 px-3 py-1 rounded-full bg-blue-500/10">
                            Phase 1
                        </span>
                        <h3 className="text-3xl font-khand font-semibold text-white mb-4">
                            Validation
                        </h3>
                        <p className="text-gray-300 font-manrope leading-relaxed text-lg">
                            We test and validate the monetization system with your existing audience.
                            Low risk, high reward. Proof of concept before scaling.
                        </p>
                    </motion.div>

                    {/* Phase 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-slate-800/60 backdrop-blur-md border border-blue-500/20 rounded-2xl p-8 shadow-lg shadow-blue-500/5"
                    >
                        <span className="inline-block text-blue-400 font-bold tracking-widest uppercase text-sm mb-4 border border-blue-500/30 px-3 py-1 rounded-full bg-blue-500/10">
                            Phase 2
                        </span>
                        <h3 className="text-3xl font-khand font-semibold text-white mb-4">
                            Scale
                        </h3>
                        <p className="text-gray-300 font-manrope leading-relaxed text-lg">
                            Once validated, we reinvest profits into paid acquisition.
                            The system runs autonomously while revenue compounds.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
