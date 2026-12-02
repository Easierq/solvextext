"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useTranslation } from "react-i18next";

const statsData = [
  { key: "uptime", value: "99.9%", label: "Uptime SLA" },
  { key: "speed", value: "<60s", label: "Avg. check-in" },
  { key: "support", value: "24/7", label: "Support" },
];

// export function CTABanner() {
//   const { user, loading } = useCurrentUser();

//   // Determine destination path dynamically based on authentication state
//   const targetHref = loading ? "/login" : user ? "/kiosk" : "/login";

//   return (
//     <section className="p-0 md:py-20 bg-white relative overflow-hidden">
//       <div className="md:container mx-auto md:px-6">
//         <motion.div
//           initial={{ opacity: 0, y: 32 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//           className="relative md:rounded-[2.5rem] overflow-hidden bg-slate-950 px-8 py-16 md:px-20 md:py-20"
//         >
//           {/* Background glow orbs */}
//           <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-600/20 blur-[100px]" />
//           <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-indigo-600/20 blur-[100px]" />

//           {/* Grid overlay */}
//           <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px]" />

//           {/* Large background text */}
//           <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
//             <span className="text-[clamp(80px,18vw,200px)] font-black text-white/[0.025] tracking-tight leading-none whitespace-nowrap">
//               OASIS
//             </span>
//           </div>

//           <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
//             {/* Left content */}
//             <div className="text-center lg:text-left max-w-2xl">
//               {/* Eyebrow */}
//               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/20 border border-blue-500/30 mb-6">
//                 <ShieldCheck className="w-4 h-4 text-blue-400" />
//                 <span className="text-blue-300 text-xs font-bold uppercase tracking-wider">
//                   No credit card required
//                 </span>
//               </div>

//               <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6">
//                 Ready to secure
//                 <br />
//                 <em className="not-italic text-blue-400">your campus?</em>
//               </h2>

//               <p className="text-slate-400 text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
//                 Join Schools already using Oasis. Start your free trial today —
//                 set up takes under 5 minutes.
//               </p>
//             </div>

//             {/* Right CTAs */}
//             <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
//               <Link href={targetHref}>
//                 <Button
//                   size="lg"
//                   className="group w-full sm:w-auto lg:w-56 h-14 px-8 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base transition-all"
//                 >
//                   Start Free Trial
//                   <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                 </Button>
//               </Link>

//               <Button
//                 size="lg"
//                 variant="outline"
//                 onClick={() =>
//                   document
//                     .getElementById("contact")
//                     ?.scrollIntoView({ behavior: "smooth" })
//                 }
//                 className="group w-full sm:w-auto lg:w-56 h-14 px-8 rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/30 font-semibold text-base transition-all"
//               >
//                 Talk to Sales
//               </Button>

//               {/* Trust micro-copy */}
//               <p className="text-center text-slate-500 text-xs font-semibold">
//                 50-visits free trial · No setup fees
//               </p>
//             </div>
//           </div>

//           {/* Bottom stats row */}
//           <div className="relative z-10 mt-14 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
//             {[
//               { value: "99.9%", label: "Uptime SLA" },
//               { value: "<60s", label: "Avg. check-in" },
//               { value: "24/7", label: "Support" },
//             ].map((stat, i) => (
//               <div key={i} className="text-center">
//                 <p className="text-3xl md:text-4xl font-black text-white mb-1">
//                   {stat.value}
//                 </p>
//                 <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">
//                   {stat.label}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

export function CTABanner() {
  const { user, loading } = useCurrentUser();
  const { t, i18n } = useTranslation();

  // Determine destination path dynamically based on authentication state
  const targetHref = loading ? "/login" : user ? "/kiosk" : "/login";

  return (
    <section className="p-0 md:py-20 bg-white relative overflow-hidden">
      <div className="md:container mx-auto md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:rounded-[2.5rem] overflow-hidden bg-slate-950 px-8 py-16 md:px-20 md:py-20"
        >
          {/* Background glow orbs */}
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-600/20 blur-[100px]" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-indigo-600/20 blur-[100px]" />

          {/* Grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px]" />

          {/* Large background text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <span className="text-[clamp(80px,18vw,200px)] font-black text-white/[0.025] tracking-tight leading-none whitespace-nowrap">
              OASIS
            </span>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left content */}
            <div className="text-center lg:text-left max-w-2xl">
              {/* Eyebrow */}
              {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/20 border border-blue-500/30 mb-6">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span className="text-blue-300 text-[10px] md:text-xs font-bold uppercase tracking-wider">
                  {i18n?.exists?.("landing.cta.eyebrow")
                    ? t("landing.cta.eyebrow")
                    : "No credit card required"}
                </span>
              </div> */}

              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6">
                {i18n?.exists?.("landing.cta.title") ? (
                  t("landing.cta.title")
                ) : (
                  <>
                    Ready to secure
                    <br />
                    <em className="not-italic text-blue-400">your campus?</em>
                  </>
                )}
              </h2>

              <p className="text-slate-400 text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                {i18n?.exists?.("landing.cta.description")
                  ? t("landing.cta.description")
                  : "Join Schools already using Oasis. Start your free trial today — set up takes under 5 minutes."}
              </p>
            </div>

            {/* Right CTAs */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
              <Link href={targetHref}>
                <Button
                  size="lg"
                  className="group w-full whitespace-nowrap sm:w-auto lg:w-56 h-14 px-8 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base transition-all"
                >
                  {i18n?.exists?.("landing.cta.primaryBtn")
                    ? t("landing.cta.primaryBtn")
                    : "Start Free Trial"}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

              <Button
                size="lg"
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="group w-full whitespace-nowrap sm:w-auto lg:w-56 h-14 px-8 rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/30 font-semibold text-base transition-all"
              >
                {i18n?.exists?.("landing.cta.secondaryBtn")
                  ? t("landing.cta.secondaryBtn")
                  : "Talk to Sales"}
              </Button>

              {/* Trust micro-copy */}
              <p className="text-center text-slate-500 text-xs font-semibold">
                {i18n?.exists?.("landing.cta.trustCopy")
                  ? t("landing.cta.trustCopy")
                  : "50-visits free trial · No setup fees"}
              </p>
            </div>
          </div>

          {/* Bottom stats row */}
          <div className="relative z-10 mt-14 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {statsData.map((stat, i) => {
              const labelPath = `landing.cta.stats.${stat.key}`;
              return (
                <div key={i} className="text-center">
                  <p className="text-3xl md:text-4xl font-black text-white mb-1">
                    {stat.value}
                  </p>
                  <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">
                    {i18n?.exists?.(labelPath) ? t(labelPath) : stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
