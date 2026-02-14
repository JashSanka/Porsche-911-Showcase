"use client";

import { MotionValue, useTransform, motion, AnimatePresence } from "framer-motion";
import { CAR_SPECS } from "@/data/carData";

interface PorscheExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function PorscheExperience({ scrollYProgress }: PorscheExperienceProps) {
    // Map scroll phases
    // 0% - 33% -> Hero
    // 33% - 66% -> Design
    // 66% - 100% -> Engine

    // Opacity transforms for seamless fading
    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.3], [1, 1, 0]);
    const designOpacity = useTransform(scrollYProgress, [0.3, 0.35, 0.6, 0.65], [0, 1, 1, 0]);
    const engineOpacity = useTransform(scrollYProgress, [0.65, 0.7, 1], [0, 1, 1]);

    // Y position transforms for "slide up/down" effect
    const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
    const designY = useTransform(scrollYProgress, [0.3, 0.35, 0.6, 0.65], [50, 0, 0, -50]);
    const engineY = useTransform(scrollYProgress, [0.65, 0.7], [50, 0]);

    return (
        <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-center px-4 md:px-20 text-white font-rajdhani">
            {/* HERO PHASE */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY }}
                className="absolute top-1/2 -translate-y-1/2 left-4 md:left-20 max-w-2xl"
            >
                <div className="flex items-center gap-4 mb-4">
                    <div className="h-[1px] w-12 bg-porsche-gold"></div>
                    <span className="tracking-[0.3em] uppercase text-sm text-porsche-gold font-bold">Heritage Design</span>
                </div>
                <h1 className="text-5xl md:text-8xl font-orbitron font-bold uppercase leading-tight mb-2">
                    Porsche <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">911 Carrera</span>
                </h1>
                <h2 className="text-2xl md:text-4xl text-porsche-gold tracking-widest font-light mb-8 font-orbitron">
                    Motorsport Edition 992
                </h2>

                <div className="flex gap-12 mt-12 border-t border-white/10 pt-8">
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Price</p>
                        <p className="text-2xl font-orbitron">{CAR_SPECS.price}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">0-100 km/h</p>
                        <p className="text-2xl font-orbitron">{CAR_SPECS.zeroToHundred}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Top Speed</p>
                        <p className="text-2xl font-orbitron">{CAR_SPECS.topSpeed}</p>
                    </div>
                </div>
            </motion.div>

            {/* DESIGN PHASE */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute right-4 md:right-20 bottom-20 md:bottom-1/3 max-w-lg text-right"
            >
                <h2 className="text-6xl font-orbitron font-bold mb-6 text-porsche-gold">AERODYNAMICS</h2>
                <p className="text-lg md:text-xl leading-relaxed text-gray-200 border-r-2 border-porsche-gold pr-6">
                    A timeless silhouette refined by wind tunnel engineering. GT Silver Metallic paint meets the heritage "60" roundel, paying homage to our Le Mans victories.
                    Sculpted bodywork channels airflow for maximum downforce without compromising elegance.
                </p>

                <div className="mt-8 flex justify-end gap-2">
                    <span className="px-2 py-1 border border-white/20 text-xs text-gray-400">Cx 0.29</span>
                    <span className="px-2 py-1 border border-white/20 text-xs text-gray-400">ACTIVE AERO</span>
                </div>
            </motion.div>

            {/* ENGINE PHASE */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute top-1/3 left-4 md:left-20 max-w-xl"
            >
                <div className="hud-border p-8 bg-black/40 backdrop-blur-sm">
                    <h2 className="text-4xl font-orbitron font-bold mb-8 text-white border-b border-white/10 pb-4">
                        TECHNICAL SPECS
                    </h2>

                    <div className="grid grid-cols-2 gap-y-6 gap-x-12">
                        <div>
                            <p className="text-xs text-porsche-gold uppercase tracking-widest mb-1">Engine Layout</p>
                            <p className="text-xl font-bold">{CAR_SPECS.engine}</p>
                        </div>
                        <div>
                            <p className="text-xs text-porsche-gold uppercase tracking-widest mb-1">Transmission</p>
                            <p className="text-xl font-bold">{CAR_SPECS.transmission}</p>
                        </div>
                        <div>
                            <p className="text-xs text-porsche-gold uppercase tracking-widest mb-1">Horsepower</p>
                            <p className="text-3xl font-orbitron text-white">{CAR_SPECS.power}</p>
                        </div>
                        <div>
                            <p className="text-xs text-porsche-gold uppercase tracking-widest mb-1">Torque</p>
                            <p className="text-3xl font-orbitron text-white">{CAR_SPECS.torque}</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Persistent GPS / Telemetry overlay elements just for vibes */}
            <div className="absolute bottom-10 left-10 flex gap-4 text-[10px] text-white/30 font-mono tracking-widest">
                <div>LAT: 48.832N</div>
                <div>LON: 9.155E</div>
                <div>STUTTGART_HQ</div>
            </div>
        </div>
    );
}
