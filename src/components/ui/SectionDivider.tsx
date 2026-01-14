"use client";

import { motion } from "framer-motion";

export const SectionDivider = () => {
    return (
        <div className="relative w-full h-px bg-slate-800/50 my-0 overflow-visible z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[600px] h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent shadow-[0_0_20px_2px_rgba(59,130,246,0.5)]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_2px_rgba(59,130,246,0.8)]" />
        </div>
    );
};
