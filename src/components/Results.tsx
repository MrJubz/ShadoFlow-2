"use client";

import { motion } from "framer-motion";
import { DollarSign, Clock, RefreshCw, Users, Zap, Shield } from "lucide-react";

const stats = [
    {
        icon: DollarSign,
        value: "$2K–$30K",
        label: "Typical first-offer potential*",
        footnote: "*Final results depend on audience, offer, and execution."
    },
    {
        icon: Clock,
        value: "14 Days",
        label: "From idea to income"
    },
    {
        icon: RefreshCw,
        value: "2–3x",
        label: "Launches per year"
    },
    {
        icon: Users,
        value: "High",
        label: "Conversion from micro-audiences"
    },
    {
        icon: Zap,
        value: "Passive",
        label: "Ongoing income"
    },
    {
        icon: Shield,
        value: "Full",
        label: "Backend support"
    }
];

export const Results = () => {
    return (
        <section id="results" className="py-20 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        Results
                    </span>
                    <h2 className="text-3xl md:text-5xl font-khand font-semibold text-white">
                        What Creators Are{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                            Achieving With This System
                        </span>
                    </h2>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-slate-800/60 backdrop-blur-md border border-blue-500/20 rounded-2xl p-6 text-center hover:border-blue-400/40 transition-all group shadow-lg shadow-blue-500/5"
                        >
                            <div className="w-12 h-12 mx-auto rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors border border-blue-500/20">
                                <stat.icon className="w-6 h-6 text-blue-400" />
                            </div>
                            <div className="text-2xl md:text-3xl font-khand font-bold text-white mb-1">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-400 font-manrope">
                                {stat.label}
                            </div>
                            {stat.footnote && (
                                <div className="text-xs text-gray-500 font-manrope mt-2 italic">
                                    {stat.footnote}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
