"use client";

import { motion } from "framer-motion";

const schools = [
  "Lincoln Unified",
  "Westbrook Academy",
  "Maplewood ISD",
  "Crestview K–12",
  "Harborview Schools",
  "Ridgecrest District",
  "Elmwood Prep",
  "Northgate USD",
];

export function TrustBar() {
  return (
    <section className="py-12 md:py-16 bg-white border-y border-slate-100 overflow-hidden relative">
      <div className="container mx-auto px-6 mb-6">
        <p className="text-center text-[10px] uppercase tracking-[0.35em] font-bold text-slate-400">
          Trusted by 10,000+ schools across the country
        </p>
      </div>

      {/* Scrolling marquee track */}
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 shrink-0"
        >
          {[...schools, ...schools].map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-3 shrink-0 px-6 py-3 rounded-2xl border border-slate-100 bg-slate-50 hover:border-blue-200 hover:bg-blue-50 transition-colors group"
            >
              {/* Monogram avatar */}
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-black text-xs group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {name
                  .split(" ")
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("")}
              </div>
              <span className="text-sm font-bold text-slate-600 whitespace-nowrap group-hover:text-slate-900 transition-colors">
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
