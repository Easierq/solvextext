// "use client";

// import {
//   Shield,
//   Clock,
//   AlertTriangle,
//   Smartphone,
//   UserCheck,
// } from "lucide-react";
// import { motion, useInView } from "framer-motion";
// import { useRef } from "react";
// import { useTranslation } from "react-i18next";

// const smallFeatures = [
//   {
//     key: "tracking",
//     title: "Real-Time Tracking",
//     icon: Clock,
//     desc: "Monitor every visitor's live movement across your building with second-by-second precision.",
//     accent: "from-blue-500/10 to-blue-600/5",
//     iconBg: "bg-blue-50",
//     iconColor: "text-blue-600",
//     hoverIcon: "group-hover:bg-blue-600",
//   },
//   {
//     key: "verification",
//     title: "Instant ID Verification",
//     icon: UserCheck,
//     desc: "Automatically cross-check visitor identity against approved lists before granting access.",
//     accent: "from-indigo-500/10 to-indigo-600/5",
//     iconBg: "bg-indigo-50",
//     iconColor: "text-indigo-600",
//     hoverIcon: "group-hover:bg-indigo-600",
//   },
//   {
//     key: "reports",
//     title: "Emergency Reports",
//     icon: AlertTriangle,
//     desc: "One-tap evacuation manifests with live headcounts — every second counts.",
//     accent: "from-amber-500/10 to-orange-500/5",
//     iconBg: "bg-amber-50",
//     iconColor: "text-amber-600",
//     hoverIcon: "group-hover:bg-amber-500",
//   },
// ];

// // Core kiosk stats array
// const kioskStats = [
//   { key: "speed", value: "<60s", defaultLabel: "avg. check-in" },
//   { key: "staff", value: "Zero", defaultLabel: "staff needed" },
//   { key: "contactless", value: "100%", defaultLabel: "contactless" },
// ];

// function FeatureCard({
//   feature,
//   index,
// }: {
//   feature: (typeof smallFeatures)[0];
//   index: number;
// }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-60px" });
//   const { t, i18n } = useTranslation();

//   const titlePath = `landing.features.small.${feature.key}.title`;
//   const descPath = `landing.features.small.${feature.key}.desc`;

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 32 }}
//       animate={inView ? { opacity: 1, y: 0 } : {}}
//       transition={{
//         duration: 0.6,
//         delay: index * 0.12,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="md:col-span-4 group relative bg-white border border-slate-100 rounded-[2rem] p-8 md:p-10 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/8 transition-all duration-500 overflow-hidden"
//     >
//       {/* Gradient wash on hover */}
//       <div
//         className={`absolute inset-0 bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
//       />

//       <div className="relative z-10">
//         <div
//           className={`w-12 h-12 ${feature.iconBg} rounded-xl flex items-center justify-center mb-7 ${feature.hoverIcon} transition-colors duration-300`}
//         >
//           <feature.icon
//             className={`w-5 h-5 ${feature.iconColor} group-hover:text-white transition-colors`}
//           />
//         </div>

//         <h4 className="text-xl font-bold mb-3 text-slate-900 tracking-tight">
//           {i18n?.exists?.(titlePath) ? t(titlePath) : feature.title}
//         </h4>
//         <p className="text-slate-500 leading-relaxed text-sm">
//           {i18n?.exists?.(descPath) ? t(descPath) : feature.desc}
//         </p>
//       </div>

//       {/* Corner number */}
//       <span className="absolute bottom-6 right-8 text-[80px] font-black text-slate-50 leading-none select-none group-hover:text-blue-50 transition-colors duration-500">
//         {String(index + 1).padStart(2, "0")}
//       </span>
//     </motion.div>
//   );
// }

// export function Features() {
//   const headerRef = useRef(null);
//   const headerInView = useInView(headerRef, { once: true });
//   const { t, i18n } = useTranslation();

//   return (
//     <section className="py-12 md:py-16 bg-[#f7f9ff] text-slate-900 relative overflow-hidden">
//       {/* Subtle background texture */}
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(59,130,246,0.06),transparent)]" />
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f608_1px,transparent_1px),linear-gradient(to_bottom,#3b82f608_1px,transparent_1px)] bg-[size:56px_56px]" />

//       <div className="relative z-10 container mx-auto px-6">
//         {/* Header */}
//         <div ref={headerRef} className="max-w-4xl mb-20">
//           <motion.p
//             initial={{ opacity: 0, y: 16 }}
//             animate={headerInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.5 }}
//             className="text-xs uppercase tracking-[0.35em] text-blue-500 font-bold mb-5 flex items-center gap-3"
//           >
//             <span className="inline-block w-8 h-px bg-blue-400" />
//             {i18n?.exists?.("landing.features.eyebrow")
//               ? t("landing.features.eyebrow")
//               : "Capabilities"}
//           </motion.p>
//           <motion.h3
//             initial={{ opacity: 0, y: 24 }}
//             animate={headerInView ? { opacity: 1, y: 0 } : {}}
//             transition={{
//               duration: 0.65,
//               delay: 0.1,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//             className="text-4xl md:text-7xl font-black tracking-tight leading-[1.05] text-slate-900"
//           >
//             {i18n?.exists?.("landing.features.mainTitle") ? (
//               t("landing.features.mainTitle")
//             ) : (
//               <>
//                 Security is not <br />a feature,{" "}
//                 <em className="not-italic text-slate-300">it's a standard.</em>
//               </>
//             )}
//           </motion.h3>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
//           {/* ── Hero Feature Card ── */}
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-60px" }}
//             transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//             className="md:col-span-8 relative rounded-[2.5rem] overflow-hidden group min-h-[480px] flex flex-col justify-end"
//           >
//             {/* Background image */}
//             <img
//               src="https://res.cloudinary.com/isiaqofficial/image/upload/v1779346659/oas_pic_ihjyk9.png"
//               alt="Self-Service Kiosk"
//               className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//             />

//             {/* Layered gradient overlay */}
//             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
//             <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 to-transparent" />

//             {/* Floating status pill */}
//             <div className="absolute top-8 left-8 flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2">
//               <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
//               <span className="text-white text-xs font-semibold tracking-wide">
//                 {i18n?.exists?.("landing.features.heroCard.statusPill")
//                   ? t("landing.features.heroCard.statusPill")
//                   : "Live System Active"}
//               </span>
//             </div>

//             {/* Icon */}
//             <div className="absolute top-8 right-8 w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/40">
//               <Smartphone className="w-7 h-7 text-white" />
//             </div>

//             {/* Content */}
//             <div className="relative z-10 p-8 md:p-12">
//               <p className="text-blue-400 text-xs font-bold uppercase tracking-[0.25em] mb-3">
//                 {i18n?.exists?.("landing.features.heroCard.eyebrow")
//                   ? t("landing.features.heroCard.eyebrow")
//                   : "Core Experience"}
//               </p>
//               <h4 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight tracking-tight">
//                 {i18n?.exists?.("landing.features.heroCard.title")
//                   ? t("landing.features.heroCard.title")
//                   : "Self-Service Kiosk"}
//               </h4>
//               <p className="text-slate-300 text-base max-w-md leading-relaxed mb-8">
//                 {i18n?.exists?.("landing.features.heroCard.desc")
//                   ? t("landing.features.heroCard.desc")
//                   : "A modern touch-screen interface lets visitors check in independently — capturing photos, printing badges, and notifying hosts in under 60 seconds."}
//               </p>

//               {/* Inline stats */}
//               <div className="flex items-center gap-6 flex-wrap">
//                 {kioskStats.map((stat) => {
//                   const statLabelPath = `landing.features.heroCard.stats.${stat.key}`;
//                   return (
//                     <div key={stat.key}>
//                       <p
//                         className="text-2xl font-black text-white"
//                         dangerouslySetInnerHTML={{ __html: stat.value }}
//                       />
//                       <p className="text-slate-400 text-xs uppercase tracking-wider mt-0.5">
//                         {i18n?.exists?.(statLabelPath)
//                           ? t(statLabelPath)
//                           : stat.defaultLabel}
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </motion.div>

//           {/* ── Safety Standards Card ── */}
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-60px" }}
//             transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
//             className="md:col-span-4 relative rounded-[2.5rem] overflow-hidden group min-h-[480px] flex flex-col justify-between p-8 md:p-10 bg-slate-950"
//           >
//             {/* Animated radial glow */}
//             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.25),transparent_60%)] group-hover:opacity-150 transition-opacity duration-700" />
//             <div className="absolute -bottom-20 -right-20 w-56 h-56 rounded-full bg-blue-600/20 blur-[60px] group-hover:bg-blue-500/30 transition-colors duration-700" />

//             {/* Grid lines decoration */}
//             <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />

//             <div className="relative z-10">
//               <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-auto shadow-lg shadow-blue-600/30">
//                 <Shield className="w-7 h-7 text-white" />
//               </div>
//             </div>

//             <div className="relative z-10 mt-auto">
//               {/* Compliance badges */}
//               <div className="flex gap-2 mb-6 flex-wrap">
//                 {["FERPA", "COPPA", "ISO 27001"].map((badge) => (
//                   <span
//                     key={badge}
//                     className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/70 text-[10px] font-bold uppercase tracking-wider"
//                   >
//                     {badge}
//                   </span>
//                 ))}
//               </div>
//               <h4 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight">
//                 {i18n?.exists?.("landing.features.safetyCard.title") ? (
//                   t("landing.features.safetyCard.title")
//                 ) : (
//                   <>
//                     School Safety <br />
//                     <span className="text-blue-400">Standards Met.</span>
//                   </>
//                 )}
//               </h4>
//               <p className="text-slate-400 text-sm mt-4 leading-relaxed">
//                 {i18n?.exists?.("landing.features.safetyCard.desc")
//                   ? t("landing.features.safetyCard.desc")
//                   : "Built from the ground up to meet every compliance requirement schools face."}
//               </p>
//             </div>
//           </motion.div>

//           {/* ── Three Small Feature Cards ── */}
//           {smallFeatures.map((f, i) => (
//             <FeatureCard key={i} feature={f} index={i} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import {
  Shield,
  Clock,
  AlertTriangle,
  Smartphone,
  UserCheck,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

const smallFeatures = [
  {
    key: "tracking",
    title: "Real-Time Tracking",
    icon: Clock,
    desc: "Monitor every visitor's live movement across your building with second-by-second precision.",
    accent: "from-blue-500/10 to-blue-600/5",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    hoverIcon: "group-hover:bg-blue-600",
  },
  {
    key: "verification",
    title: "Instant ID Verification",
    icon: UserCheck,
    desc: "Automatically cross-check visitor identity against approved lists before granting access.",
    accent: "from-indigo-500/10 to-indigo-600/5",
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    hoverIcon: "group-hover:bg-indigo-600",
  },
  {
    key: "reports",
    title: "Emergency Reports",
    icon: AlertTriangle,
    desc: "One-tap evacuation manifests with live headcounts — every second counts.",
    accent: "from-amber-500/10 to-orange-500/5",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    hoverIcon: "group-hover:bg-amber-500",
  },
];

const kioskStats = [
  { key: "speed", value: "<60s", defaultLabel: "avg. check-in" },
  { key: "staff", value: "Zero", defaultLabel: "staff needed" },
  { key: "contactless", value: "100%", defaultLabel: "contactless" },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof smallFeatures)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { t, i18n } = useTranslation();

  const titlePath = `landing.features.small.${feature.key}.title`;
  const descPath = `landing.features.small.${feature.key}.desc`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="md:col-span-4 group relative bg-white border border-slate-100 rounded-[2rem] p-5 md:p-10 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/8 transition-all duration-500 overflow-hidden flex flex-row md:flex-col items-start gap-4 md:gap-0"
    >
      {/* Gradient wash on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
      />

      <div
        className={`relative z-10 w-11 h-11 shrink-0 ${feature.iconBg} rounded-xl flex items-center justify-center md:mb-7 ${feature.hoverIcon} transition-colors duration-300`}
      >
        <feature.icon
          className={`w-5 h-5 ${feature.iconColor} group-hover:text-white transition-colors`}
        />
      </div>

      <div className="relative z-10 flex-1 min-w-0">
        <h4 className="text-base md:text-xl font-bold mb-1.5 md:mb-3 text-slate-900 tracking-tight">
          {i18n?.exists?.(titlePath) ? t(titlePath) : feature.title}
        </h4>
        <p className="text-slate-500 leading-relaxed text-sm">
          {i18n?.exists?.(descPath) ? t(descPath) : feature.desc}
        </p>
      </div>

      {/* Corner number — desktop only */}
      <span className="hidden md:block absolute bottom-6 right-8 text-[80px] font-black text-slate-50 leading-none select-none group-hover:text-blue-50 transition-colors duration-500">
        {String(index + 1).padStart(2, "0")}
      </span>
    </motion.div>
  );
}

export function Features() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  const { t, i18n } = useTranslation();

  return (
    <section className="py-12 md:py-16 bg-[#f7f9ff] text-slate-900 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(59,130,246,0.06),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f608_1px,transparent_1px),linear-gradient(to_bottom,#3b82f608_1px,transparent_1px)] bg-[size:56px_56px]" />

      <div className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="max-w-4xl mb-12 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.35em] text-blue-500 font-bold mb-5 flex items-center gap-3"
          >
            {/* <span className="inline-block w-8 h-px bg-blue-400" /> */}
            {i18n?.exists?.("landing.features.eyebrow")
              ? t("landing.features.eyebrow")
              : "Capabilities"}
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: 24 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-4xl md:text-7xl font-black tracking-tight leading-[1.05] text-slate-900"
          >
            {i18n?.exists?.("landing.features.mainTitle") ? (
              t("landing.features.mainTitle")
            ) : (
              <>
                Security is not <br />a feature,{" "}
                <em className="not-italic text-slate-300">it's a standard.</em>
              </>
            )}
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          {/* ── Hero Feature Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-8 relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden group min-h-[320px] md:min-h-[480px] flex flex-col justify-end"
          >
            {/* Background image */}
            <img
              src="https://res.cloudinary.com/isiaqofficial/image/upload/v1779346659/oas_pic_ihjyk9.png"
              alt="Self-Service Kiosk"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Layered gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 to-transparent" />

            {/* Floating status pill */}
            <div className="absolute top-5 left-5 md:top-8 md:left-8 flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white text-xs font-semibold tracking-wide">
                {i18n?.exists?.("landing.features.heroCard.statusPill")
                  ? t("landing.features.heroCard.statusPill")
                  : "Live System Active"}
              </span>
            </div>

            {/* Icon */}
            <div className="absolute top-5 right-5 md:top-8 md:right-8 w-11 h-11 md:w-14 md:h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/40">
              <Smartphone className="w-5 h-5 md:w-7 md:h-7 text-white" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-5 md:p-12">
              <p className="text-blue-400 text-xs font-bold uppercase tracking-[0.25em] mb-2 md:mb-3">
                {i18n?.exists?.("landing.features.heroCard.eyebrow")
                  ? t("landing.features.heroCard.eyebrow")
                  : "Core Experience"}
              </p>
              <h4 className="text-2xl md:text-4xl font-black text-white mb-2 md:mb-4 leading-tight tracking-tight">
                {i18n?.exists?.("landing.features.heroCard.title")
                  ? t("landing.features.heroCard.title")
                  : "Self-Service Kiosk"}
              </h4>
              <p className="text-slate-300 text-sm md:text-base max-w-md leading-relaxed mb-5 md:mb-8">
                {i18n?.exists?.("landing.features.heroCard.desc")
                  ? t("landing.features.heroCard.desc")
                  : "A modern touch-screen interface lets visitors check in independently — capturing photos, printing badges, and notifying hosts in under 60 seconds."}
              </p>

              {/* Inline stats */}
              <div className="hidden md:flex items-center gap-5 md:gap-6 flex-wrap">
                {kioskStats.map((stat) => {
                  const statLabelPath = `landing.features.heroCard.stats.${stat.key}`;
                  return (
                    <div key={stat.key}>
                      <p
                        className="text-xl md:text-2xl font-black text-white"
                        dangerouslySetInnerHTML={{ __html: stat.value }}
                      />
                      <p className="text-slate-400 text-[10px] md:text-xs uppercase tracking-wider mt-0.5">
                        {i18n?.exists?.(statLabelPath)
                          ? t(statLabelPath)
                          : stat.defaultLabel}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* ── Safety Standards Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden group flex flex-row md:flex-col items-center md:items-start md:justify-between gap-4 p-5 md:p-10 bg-slate-950 min-h-0 md:min-h-[480px]"
          >
            {/* Animated radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.25),transparent_60%)] group-hover:opacity-150 transition-opacity duration-700" />
            <div className="absolute -bottom-20 -right-20 w-56 h-56 rounded-full bg-blue-600/20 blur-[60px] group-hover:bg-blue-500/30 transition-colors duration-700" />

            {/* Grid lines decoration */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />

            {/* Shield icon */}
            <div className="relative z-10 w-12 h-12 md:w-14 md:h-14 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30">
              <Shield className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>

            <div className="relative z-10 flex-1 md:mt-auto">
              {/* Compliance badges */}
              <div className="flex gap-2 mb-3 md:mb-6 flex-wrap">
                {["FERPA", "COPPA", "ISO 27001"].map((badge) => (
                  <span
                    key={badge}
                    className="px-2 md:px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/70 text-[8px] md:text-[10px] font-bold uppercase tracking-wider"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <h4 className="text-xl md:text-4xl font-black text-white leading-tight tracking-tight">
                {i18n?.exists?.("landing.features.safetyCard.title") ? (
                  t("landing.features.safetyCard.title")
                ) : (
                  <>
                    School Safety{" "}
                    <span className="md:block">
                      <span className="text-blue-400">Standards Met.</span>
                    </span>
                  </>
                )}
              </h4>
              <p className="text-slate-400 text-xs md:text-sm mt-2 md:mt-4 leading-relaxed hidden md:block">
                {i18n?.exists?.("landing.features.safetyCard.desc")
                  ? t("landing.features.safetyCard.desc")
                  : "Built from the ground up to meet every compliance requirement schools face."}
              </p>
            </div>
          </motion.div>

          {/* ── Three Small Feature Cards ── */}
          {smallFeatures.map((f, i) => (
            <FeatureCard key={i} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
