"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MonitorSmartphone, ScanFace, BadgeCheck } from "lucide-react";

import { useTranslation } from "react-i18next";

const steps = [
  {
    key: "setup",
    step: "01",
    title: "Set Up Your Kiosk",
    desc: "Deploy the OASIS kiosk at your front desk in minutes. Configure visitor types, host lists, badge templates, and alert rules — no IT team required.",
    icon: MonitorSmartphone,
    accent: "bg-blue-600",
    glow: "bg-blue-100",
    tag: "5-minute setup",
  },
  {
    key: "checkin",
    step: "02",
    title: "Visitors Check In",
    desc: "Guests tap in on the touch screen, snap a photo, and print a badge — all in under 60 seconds. Staff are notified instantly via SMS or email.",
    icon: ScanFace,
    accent: "bg-indigo-600",
    glow: "bg-indigo-100",
    tag: "Self-service flow",
  },
  {
    key: "control",
    step: "03",
    title: "You Stay in Control",
    desc: "Monitor everyone on campus in real-time from your dashboard. Generate emergency manifests, pull audit logs, and export reports with one click.",
    icon: BadgeCheck,
    accent: "bg-emerald-600",
    glow: "bg-emerald-100",
    tag: "Real-time dashboard",
  },
];

const proofItems = [
  { key: "noIt", defaultStr: "No IT required" },
  { key: "freeCall", defaultStr: "Free onboarding call" },
  { key: "cancel", defaultStr: "Cancel anytime" },
  { key: "ferpa", defaultStr: "FERPA compliant" },
];

// function StepCard({
//   step,
//   index,
//   isLast,
// }: {
//   step: (typeof steps)[0];
//   index: number;
//   isLast: boolean;
// }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-60px" });
//   const Icon = step.icon;

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 36 }}
//       animate={inView ? { opacity: 1, y: 0 } : {}}
//       transition={{ duration: 0.65, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
//       className="relative flex flex-col"
//     >
//       {/* Connector line (desktop) */}
//       {!isLast && (
//         <div className="hidden lg:block absolute top-10 left-[calc(50%+3rem)] right-[calc(-50%+3rem)] h-px">
//           <div className="w-full h-full border-t-2 border-dashed border-slate-200" />
//           <div
//             className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2 rounded-full bg-slate-300"
//           />
//         </div>
//       )}

//       <div className="flex flex-col items-center text-center group">
//         {/* Step badge */}
//         <div className="relative mb-6">
//           <div
//             className={`w-20 h-20 rounded-[1.5rem] ${step.glow} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
//           >
//             <div
//               className={`w-14 h-14 rounded-2xl ${step.accent} flex items-center justify-center shadow-lg`}
//             >
//               <Icon className="w-7 h-7 text-white" strokeWidth={1.75} />
//             </div>
//           </div>

//           {/* Step number chip */}
//           <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center">
//             <span className="text-[10px] font-black text-slate-500">{step.step}</span>
//           </div>
//         </div>

//         {/* Tag */}
//         <span className="inline-block mb-3 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
//           {step.tag}
//         </span>

//         <h4 className="text-xl font-black text-slate-900 tracking-tight mb-3">
//           {step.title}
//         </h4>
//         <p className="text-slate-500 text-sm leading-relaxed max-w-[280px]">
//           {step.desc}
//         </p>
//       </div>
//     </motion.div>
//   );
// }

function StepCard({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { t, i18n } = useTranslation();
  const Icon = step.icon;

  const tagPath = `landing.howItWorks.steps.${step.key}.tag`;
  const titlePath = `landing.howItWorks.steps.${step.key}.title`;
  const descPath = `landing.howItWorks.steps.${step.key}.desc`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex flex-col"
    >
      {/* Connector line (desktop) */}
      {!isLast && (
        <div className="hidden lg:block absolute top-10 left-[calc(50%+3rem)] right-[calc(-50%+3rem)] h-px">
          <div className="w-full h-full border-t-2 border-dashed border-slate-200" />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2 rounded-full bg-slate-300" />
        </div>
      )}

      <div className="flex flex-col items-center text-center group">
        {/* Step badge */}
        <div className="relative mb-6">
          <div
            className={`w-20 h-20 rounded-[1.5rem] ${step.glow} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
          >
            <div
              className={`w-14 h-14 rounded-2xl ${step.accent} flex items-center justify-center shadow-lg`}
            >
              <Icon className="w-7 h-7 text-white" strokeWidth={1.75} />
            </div>
          </div>

          {/* Step number chip */}
          <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center">
            <span className="text-[10px] font-black text-slate-500">
              {step.step}
            </span>
          </div>
        </div>

        {/* Tag */}
        <span className="inline-block mb-3 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
          {i18n?.exists?.(tagPath) ? t(tagPath) : step.tag}
        </span>

        <h4 className="text-xl font-black text-slate-900 tracking-tight mb-3">
          {i18n?.exists?.(titlePath) ? t(titlePath) : step.title}
        </h4>
        <p className="text-slate-500 text-sm leading-relaxed max-w-[280px]">
          {i18n?.exists?.(descPath) ? t(descPath) : step.desc}
        </p>
      </div>
    </motion.div>
  );
}

// export function HowItWorks() {
//   const headerRef = useRef(null);
//   const inView = useInView(headerRef, { once: true });

//   return (
//     <section className="py-24 md:py-32 bg-white relative overflow-hidden">
//       {/* Subtle radial bg */}
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(59,130,246,0.05),transparent)]" />
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f606_1px,transparent_1px),linear-gradient(to_bottom,#3b82f606_1px,transparent_1px)] bg-[size:56px_56px]" />

//       <div className="relative z-10 container mx-auto px-6">
//         {/* Header */}
//         <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-20">
//           <motion.p
//             initial={{ opacity: 0, y: 12 }}
//             animate={inView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.5 }}
//             className="text-xs uppercase tracking-[0.35em] text-blue-500 font-bold mb-5 flex items-center justify-center gap-3"
//           >
//             <span className="inline-block w-8 h-px bg-blue-400" />
//             How It Works
//             <span className="inline-block w-8 h-px bg-blue-400" />
//           </motion.p>

//           <motion.h3
//             initial={{ opacity: 0, y: 24 }}
//             animate={inView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
//             className="text-5xl md:text-6xl font-black tracking-tight leading-[1.05] text-slate-900 mb-6"
//           >
//             Up and running{" "}
//             <em className="not-italic text-blue-600">in minutes.</em>
//           </motion.h3>

//           <motion.p
//             initial={{ opacity: 0, y: 16 }}
//             animate={inView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.5, delay: 0.2 }}
//             className="text-slate-500 text-lg leading-relaxed"
//           >
//             Three simple steps stand between you and a fully secured campus.
//           </motion.p>
//         </div>

//         {/* Steps */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 max-w-5xl mx-auto">
//           {steps.map((s, i) => (
//             <StepCard key={i} step={s} index={i} isLast={i === steps.length - 1} />
//           ))}
//         </div>

//         {/* Bottom proof strip */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.4 }}
//           className="mt-20 flex flex-wrap items-center justify-center gap-6"
//         >
//           {[
//             "No IT required",
//             "Free onboarding call",
//             "Cancel anytime",
//             "FERPA compliant",
//           ].map((item, i) => (
//             <div key={i} className="flex items-center gap-2">
//               <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
//                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
//               </div>
//               <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//                 {item}
//               </span>
//             </div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

export function HowItWorks() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });
  const { t, i18n } = useTranslation();

  return (
    <section className="py-12 md:py-16 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(59,130,246,0.05),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f606_1px,transparent_1px),linear-gradient(to_bottom,#3b82f606_1px,transparent_1px)] bg-[size:56px_56px]" />

      <div className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.35em] text-blue-500 font-bold mb-5 flex items-center justify-center gap-3"
          >
            {/* <span className="inline-block w-8 h-px bg-blue-400" /> */}
            {i18n?.exists?.("landing.howItWorks.eyebrow")
              ? t("landing.howItWorks.eyebrow")
              : "How It Works"}
            {/* <span className="inline-block w-8 h-px bg-blue-400" /> */}
          </motion.p>

          <motion.h3
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-4xl md:text-6xl font-black tracking-tight leading-[1.05] text-slate-900 mb-6"
          >
            {i18n?.exists?.("landing.howItWorks.mainTitle") ? (
              t("landing.howItWorks.mainTitle")
            ) : (
              <>
                Up and running{" "}
                <em className="not-italic text-blue-600">in minutes.</em>
              </>
            )}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed"
          >
            {i18n?.exists?.("landing.howItWorks.subtitle")
              ? t("landing.howItWorks.subtitle")
              : "Three simple steps stand between you and a fully secured campus."}
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <StepCard
              key={i}
              step={s}
              index={i}
              isLast={i === steps.length - 1}
            />
          ))}
        </div>

        {/* Bottom proof strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 hidden md:flex flex-wrap items-center justify-center gap-6"
        >
          {proofItems.map((item, i) => {
            const proofPath = `landing.howItWorks.proof.${item.key}`;
            return (
              <div key={i} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {i18n?.exists?.(proofPath) ? t(proofPath) : item.defaultStr}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
