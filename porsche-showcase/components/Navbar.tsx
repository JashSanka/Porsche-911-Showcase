"use client";

import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 mix-blend-difference text-white"
        >
            <div className="flex flex-col">
                <h1 className="font-orbitron text-2xl tracking-widest font-bold">PORSCHE 911</h1>
                <span className="font-rajdhani text-sm tracking-[0.2em] text-porsche-gold uppercase opacity-80">
                    992 Motorsport Edition
                </span>
            </div>

            <button className="hidden md:block px-6 py-2 border border-white/20 hover:bg-white hover:text-black transition duration-300 font-rajdhani tracking-widest text-sm uppercase">
                Inquire
            </button>

            {/* Mobile Menu Icon Placeholder */}
            <div className="md:hidden">
                <div className="w-8 h-0.5 bg-white mb-1"></div>
                <div className="w-8 h-0.5 bg-white"></div>
            </div>
        </motion.nav>
    );
}
