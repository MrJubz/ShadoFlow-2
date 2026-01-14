"use client";

import { motion } from "framer-motion";
import { Settings, BarChart3, Layers } from "lucide-react";

export const ShadowOperating = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="text-center mb-16">
                    <span className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-4 block">The Mechanism</span>
                    <h2 className="text-4xl md:text-5xl font-khand font-semibold text-white">
                        A Complete Backend Takeover
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Pillar 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-all text-center group"
                    >
                        <div className="w-14 h-14 mx-auto rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Layers className="w-6 h-6 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-khand font-semibold text-white mb-4">I Handle The Noise</h3>
                        <p className="text-gray-400 font-manrope leading-relaxed">
                            Logistics. Hiring. Tech. Customer Service. You never touch the messy parts of the business again.
                        </p>
                    </motion.div>

                    {/* Pillar 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-all text-center group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />
                        <div className="w-14 h-14 mx-auto rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10">
                            <BarChart3 className="w-6 h-6 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-khand font-semibold text-white mb-4 relative z-10">Asset Ownership</h3>
                        <p className="text-gray-400 font-manrope leading-relaxed relative z-10">
                            We convert "rented" social media attention into "owned" email lists and customer data.
                        </p>
                    </motion.div>

                    {/* Pillar 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-all text-center group"
                    >
                        <div className="w-14 h-14 mx-auto rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Settings className="w-6 h-6 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-khand font-semibold text-white mb-4">Scale Without Time</h3>
                        <p className="text-gray-400 font-manrope leading-relaxed">
                            Revenue grows because the system works, not because you worked more hours.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
