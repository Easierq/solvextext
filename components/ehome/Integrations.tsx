"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Plug } from "lucide-react";

const integrations = [
  {
    name: "Google Workspace",
    category: "Directory",
    icon: "G",
    color: "bg-red-50 text-red-600 border-red-100",
    dot: "bg-red-500",
  },
  {
    name: "Microsoft 365",
    category: "Directory",
    icon: "M",
    color: "bg-blue-50 text-blue-600 border-blue-100",
    dot: "bg-blue-500",
  },
  {
    name: "PowerSchool",
    category: "SIS",
    icon: "P",
    color: "bg-orange-50 text-orange-600 border-orange-100",
    dot: "bg-orange-500",
  },
  {
    name: "Infinite Campus",
    category: "SIS",
    icon: "IC",
    color: "bg-violet-50 text-violet-600 border-violet-100",
    dot: "bg-violet-500",
  },
  {
    name: "Raptor Tech",
    category: "Safety",
    icon: "R",
    color: "bg-cyan-50 text-cyan-600 border-cyan-100",
    dot: "bg-cyan-500",
  },
  {
    name: "Skyward",
    category: "SIS",
    icon: "S",
    color: "bg-sky-50 text-sky-600 border-sky-100",
    dot: "bg-sky-500",
  },
  {
    name: "Slack",
    category: "Alerts",
    icon: "#",
    color: "bg-green-50 text-green-600 border-green-100",
    dot: "bg-green-500",
  },
  {
    name: "Twilio",
    category: "SMS",
    icon: "T",
    color: "bg-rose-50 text-rose-600 border-rose-100",
    dot: "bg-rose-500",
  },
  {
    name: "Zapier",
    category: "Automation",
    icon: "Z",
    color: "bg-amber-50 text-amber-600 border-amber-100",
    dot: "bg-amber-500",
  },
];

const categories = [
  "All",
  "Directory",
  "SIS",
  "Safety",
  "Alerts",
  "SMS",
  "Automation",
];

export function Integrations() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section className="py-12 md:py-16 bg-[#f7f9ff] relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f608_1px,transparent_1px),linear-gradient(to_bottom,#3b82f608_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_100%,rgba(99,102,241,0.05),transparent)]" />

      <div className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <div
          ref={headerRef}
          className="grid lg:grid-cols-2 gap-12 items-end mb-16"
        >
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs uppercase tracking-[0.35em] text-blue-500 font-bold mb-5 flex items-center gap-3"
            >
              <span className="inline-block w-8 h-px bg-blue-400" />
              Integrations
            </motion.p>
            <motion.h3
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-4xl md:text-6xl font-black tracking-tight leading-[1.05] text-slate-900"
            >
              Works with the{" "}
              <em className="not-italic text-slate-300">
                tools you already use.
              </em>
            </motion.h3>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed lg:max-w-sm"
          >
            OASIS plugs into your existing school tech stack — from SIS
            platforms to communication tools — with zero disruption.
          </motion.p>
        </div>

        {/* Category filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat, i) => (
            <span
              key={i}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors cursor-default ${
                i === 0
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white border-slate-200 text-slate-500 hover:border-blue-200 hover:text-blue-600"
              }`}
            >
              {cat}
            </span>
          ))}
        </motion.div>

        {/* Integration cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {integrations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex items-center gap-4 bg-white border border-slate-100 rounded-2xl p-5 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl border flex items-center justify-center text-sm font-black shrink-0 ${item.color} group-hover:scale-105 transition-transform`}
              >
                {item.icon}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900 text-sm truncate">
                  {item.name}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    {item.category}
                  </p>
                </div>
              </div>

              <div className="w-7 h-7 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 transition-colors shrink-0">
                <Plug className="w-3 h-3 text-slate-400 group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}

          {/* "And more" card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="flex items-center justify-center gap-3 bg-blue-600 border border-blue-700 rounded-2xl p-5 text-white"
          >
            <div className="text-center">
              <p className="font-black text-lg">+40 more</p>
              <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mt-0.5">
                View all integrations
              </p>
            </div>
          </motion.div>
        </div>

        {/* API callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex items-center justify-center gap-3 py-4 px-6 rounded-2xl border border-dashed border-slate-200 bg-white max-w-lg mx-auto"
        >
          <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center">
            <span className="text-white text-[10px] font-black">API</span>
          </div>
          <p className="text-sm text-slate-600">
            Need a custom integration?{" "}
            <span className="font-bold text-slate-900 underline underline-offset-2 cursor-pointer">
              Use our REST API
            </span>{" "}
            to connect anything.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
