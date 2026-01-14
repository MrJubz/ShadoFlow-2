"use client";

import { motion } from "framer-motion";
import { ArrowRight, Instagram, Mail } from "lucide-react";

export const Contact = () => {
    return (
        <section id="contact" className="py-20 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[300px] bg-blue-500/15 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        Launch
                    </span>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-khand font-semibold text-white mb-6">
                        Ready to monetize your audience{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                            the easy way?
                        </span>
                    </h2>

                    <p className="text-lg md:text-xl text-gray-300 font-manrope mb-10 max-w-2xl mx-auto leading-relaxed">
                        Send me a DM or an email with your Instagram handle— and we'll book ourself a call to discuss what we can launch together.
                    </p>

                    {/* CTA Button */}
                    <div className="flex items-center justify-center mb-8">
                        <a
                            href="https://www.instagram.com/juju_cayer/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 text-lg font-semibold transition-all font-manrope shadow-[0_0_40px_8px_rgba(59,130,246,0.4)] hover:shadow-[0_0_50px_12px_rgba(59,130,246,0.5)] hover:scale-105"
                        >
                            Apply via Instagram
                            <ArrowRight className="h-5 w-5" />
                        </a>
                    </div>

                    {/* Contact Methods */}
                    <div className="flex flex-wrap items-center justify-center gap-4 text-gray-400 font-manrope text-sm">
                        <a
                            href="https://www.instagram.com/juju_cayer/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:text-blue-400 transition-colors"
                        >
                            <Instagram className="w-4 h-4" />
                            <span>DM me on Instagram</span>
                        </a>
                        <span className="text-gray-600">•</span>
                        <a
                            href="mailto:info@shadoflow.com?subject=PARTNERSHIP"
                            className="flex items-center gap-2 hover:text-blue-400 transition-colors"
                        >
                            <Mail className="w-4 h-4" />
                            <span>info@shadoflow.com</span>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
