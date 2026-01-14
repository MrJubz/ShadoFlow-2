"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "How long does the audit take?",
        answer: "The initial audit takes 24-48 hours. I analyze your current content, audience data, and revenue leaks to build a custom roadmap."
    },
    {
        question: "What if I don't have a product yet?",
        answer: "That's the point. I build the product, the funnel, and the automation. You just need the audience."
    },
    {
        question: "How does the revenue split work?",
        answer: "We agree on a percentage split upfront. I only get paid when you get paid. Zero risk on your end."
    },
    {
        question: "How much of my time is required?",
        answer: "Minimal. After the initial strategy call, you continue creating content. I handle everything else."
    },
    {
        question: "What platforms do you work with?",
        answer: "Any platform where you have an audience: YouTube, Instagram, TikTok, Twitter, newsletters, podcasts."
    }
];

export const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-sm font-manrope text-blue-300 mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-blue-500/30">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        FAQ
                    </span>
                    <h2 className="text-4xl md:text-6xl font-khand font-semibold text-white">
                        Frequently Asked{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                            Questions
                        </span>
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="bg-slate-800/60 backdrop-blur-md border border-blue-500/20 rounded-xl overflow-hidden cursor-pointer hover:border-blue-400/40 transition-colors shadow-lg shadow-blue-500/5"
                        >
                            <div className="p-6 flex items-center justify-between gap-4">
                                <h3 className="text-lg md:text-xl font-manrope font-medium text-white">
                                    {faq.question}
                                </h3>
                                <div className="shrink-0 text-blue-400">
                                    {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                </div>
                            </div>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-gray-300 font-manrope leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
