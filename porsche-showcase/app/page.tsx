"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import PorscheScrollCanvas from "@/components/PorscheScrollCanvas";
import PorscheExperience from "@/components/PorscheExperience";
import { CAR_SPECS, FEATURES } from "@/data/carData";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-porsche-black min-h-screen">
      <Navbar />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="relative h-[600vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <PorscheScrollCanvas scrollYProgress={scrollYProgress} />
          <PorscheExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* REST OF SITE (Scrolls naturally after sequence) */}
      <div className="relative z-20 bg-porsche-black">

        {/* FEATURES GRID */}
        <section className="py-24 px-4 md:px-20 border-t border-white/10">
          <h3 className="text-3xl font-orbitron text-center mb-16 text-porsche-gold uppercase tracking-widest">
            Engineering Excellence
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="p-8 border border-white/5 hover:border-porsche-gold/50 transition duration-500 bg-white/5 backdrop-blur-sm group">
                <h4 className="text-xl font-orbitron mb-4 text-white group-hover:text-porsche-gold transition">
                  {feature.title}
                </h4>
                <p className="text-gray-400 font-rajdhani leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* DETAILED SPECS */}
        <section className="py-24 px-4 md:px-20 bg-gradient-to-b from-porsche-black to-[#0a0a0a]">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <h3 className="text-5xl font-orbitron font-bold mb-8 leading-tight">
                BUILT FOR THE <br /> <span className="text-porsche-gold">NÜRBURGRING</span>
              </h3>
              <p className="text-lg text-gray-400 font-rajdhani mb-8">
                Every line, every vent, and every curve of the 992 Motorsport Edition serves a performance purpose.
                From the active front cooling flaps to the seamless rear light strip, this is the pinnacle of German engineering.
              </p>
              <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-porsche-gold transition duration-300">
                Download Brochure
              </button>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-8 w-full">
              <div className="bg-white/5 p-6 border-l-2 border-porsche-gold">
                <span className="block text-sm text-gray-500 mb-2 uppercase">Weight</span>
                <span className="text-3xl font-orbitron">{CAR_SPECS.weight}</span>
              </div>
              <div className="bg-white/5 p-6 border-l-2 border-porsche-gold">
                <span className="block text-sm text-gray-500 mb-2 uppercase">Top Speed</span>
                <span className="text-3xl font-orbitron">{CAR_SPECS.topSpeed}</span>
              </div>
              <div className="bg-white/5 p-6 border-l-2 border-porsche-gold">
                <span className="block text-sm text-gray-500 mb-2 uppercase">0-100 km/h</span>
                <span className="text-3xl font-orbitron">{CAR_SPECS.zeroToHundred}</span>
              </div>
              <div className="bg-white/5 p-6 border-l-2 border-porsche-gold">
                <span className="block text-sm text-gray-500 mb-2 uppercase">Power</span>
                <span className="text-3xl font-orbitron">{CAR_SPECS.power}</span>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-12 border-t border-white/10 text-center text-gray-500 font-rajdhani text-sm">
          <p className="mb-4 text-porsche-gold text-lg tracking-widest font-orbitron">PORSCHE</p>
          <p>© 2024 Dr. Ing. h.c. F. Porsche AG. Legal Notice. Privacy Policy.</p>
          <p className="mt-2 text-xs opacity-50">Designed for the Track. Built for the Road.</p>
        </footer>
      </div>
    </main>
  );
}
