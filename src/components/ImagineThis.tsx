"use client";

import { motion } from "framer-motion";

export const ImagineThis = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-6 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        The Vision
                    </span>
                    <h2 className="text-4xl md:text-6xl font-khand font-semibold text-white mb-8">
                        Imagine This
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-300 font-manrope leading-relaxed max-w-3xl mx-auto">
                        Wake up to new revenue notifications.
                        Check your dashboard and see <span className="text-white font-medium">consistent, predictable income</span>.
                        <br /><br />
                        No funnels to build. No emails to write. No tech to manage.
                        <br /><br />
                        Just you, your content, and a backend that <span className="text-blue-300">works while you sleep</span>.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
