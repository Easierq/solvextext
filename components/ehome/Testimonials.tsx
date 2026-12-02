//light mode
"use client";

import { motion } from "framer-motion";
import { Quote, Star, ArrowRight } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Principal",
    school: "Lincoln Elementary",
    content:
      "OASIS has transformed how we manage visitors. The check-in process is now seamless, and parents love the quick pickup system.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop",
  },
  {
    name: "Michael Chen",
    role: "Security Director",
    school: "Riverside District",
    content:
      "The real-time tracking and emergency reporting features give us peace of mind. It's a game-changer for district safety.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop",
  },
];

export function Testimonials() {
  return (
    <section className="py-12 bg-blue-50 text-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl text-left">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm uppercase tracking-[0.3em] text-blue-600 font-bold mb-4"
            >
              Voice of the Leaders
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold tracking-tighter leading-[0.9]"
            >
              Trusted by the <br />{" "}
              <span className="text-slate-400 italic">Frontline.</span>
            </motion.h3>
          </div>
          <div className="flex gap-12 text-slate-400 pb-2">
            <div>
              <p className="text-3xl font-black text-slate-900">10k+</p>
              <p className="text-xs uppercase tracking-widest font-bold">
                Schools
              </p>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900">24/7</p>
              <p className="text-xs uppercase tracking-widest font-bold">
                Support
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white border border-blue-100 p-8 lg:p-12 rounded-[3rem] shadow-sm relative group hover:shadow-xl hover:shadow-blue-600/5 transition-all duration-500"
            >
              {/* Refined Quote icon for Light Mode */}
              <Quote className="absolute top-6 right-6 md:top-10 md:right-10 w-10 md:w-12 h-10 md:h-12 text-blue-50 group-hover:text-blue-100 transition-colors" />

              {/* <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className="w-2 h-2 fill-blue-600 text-blue-600"
                  />
                ))}
              </div> */}
              <div className="flex gap-1 mb-12 lg:mb-10"></div>
              <p className="text-lg md:text-xl font-normal leading-tight mb-10 text-slate-800">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4 border-t border-slate-100 pt-8">
                <img
                  src={t.img}
                  className="w-16 h-16 rounded-2xl object-cover ring-4 ring-blue-50"
                  alt={t.name}
                />
                <div>
                  <p className="font-black text-xl text-slate-900">{t.name}</p>
                  <p className="text-blue-600 text-xs font-bold uppercase tracking-wider">
                    {t.role} • {t.school}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand Logos Refactored */}
        <div className="mt-8 md:mt-16 pt-8 md:pt-12 border-t border-slate-200">
          <p className="text-center text-[9px] md:text-xs uppercase tracking-[0.4em] text-slate-400 font-bold mb-5 md:mb-8">
            Authorized Security Partner For
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-12 opacity-50 grayscale">
            {[
              "Lincoln",
              "Riverside",
              "Oakwood",
              "Springfield",
              "Harbor View",
            ].map((logo) => (
              <span
                key={logo}
                className="text-xl md:text-2xl font-black tracking-tighter italic text-slate-900"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
