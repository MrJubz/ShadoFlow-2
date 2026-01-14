"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export const Hero = () => {
    const scrollToSection = (targetId: string) => {
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <section id="hero" className="relative flex items-center py-12 lg:py-16 overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-500/20 blur-[150px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/15 blur-[150px] rounded-full" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                    {/* Left Column: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-5"
                    >
                        {/* Badge */}
                        <span className="inline-block px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-manrope font-medium text-blue-300 backdrop-blur-sm">
                            Speed · Passive · Performance-Based
                        </span>

                        {/* Headline */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white font-khand leading-[1.1]">
                            Turn Your Followers Into Income —{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">
                                Without Doing Any Extra Work
                            </span>
                        </h1>

                        {/* Subheadline */}
                        <p className="text-base md:text-lg lg:text-xl text-gray-300 font-manrope leading-relaxed max-w-xl">
                            The comprehensive backend system that turns your content and audience into predictable, passive revenue — while you stay focused on what you do best: creating.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row items-start gap-3 pt-2">
                            <button
                                onClick={() => scrollToSection("contact")}
                                className="flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 text-base font-medium transition-all font-manrope shadow-[0_0_40px_8px_rgba(59,130,246,0.4)] hover:shadow-[0_0_50px_12px_rgba(59,130,246,0.5)] hover:scale-105 cursor-pointer border-none"
                            >
                                Apply for Partnership
                                <ArrowRight className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => scrollToSection("launch-system")}
                                className="flex items-center gap-2 text-gray-300 hover:text-white font-manrope transition-colors px-4 py-3 cursor-pointer bg-transparent border-none"
                            >
                                How it works
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </motion.div>

                    {/* Right Column: Video Container */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Glowing Border Effect */}
                        <div className="absolute -inset-2 bg-gradient-to-br from-blue-500/40 via-blue-600/20 to-indigo-500/30 rounded-3xl blur-xl opacity-80" />

                        <div className="relative bg-slate-800/80 backdrop-blur-xl border border-blue-500/20 rounded-3xl overflow-hidden aspect-video shadow-2xl shadow-blue-500/10">
                            {/* Video */}
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                            >
                                <source src="/hero-video.mp4" type="video/mp4" />
                            </video>

                            {/* Play Button Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                                <div className="w-20 h-20 rounded-full bg-blue-500/20 backdrop-blur-md flex items-center justify-center border border-blue-400/30">
                                    <Play className="w-8 h-8 text-white fill-white" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
