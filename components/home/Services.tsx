// "use client";

// import Link from "next/link";
// import { motion, useInView } from "framer-motion";
// import { useRef } from "react";
// import {
//   Home,
//   Building2,
//   Sun,
//   Lightbulb,
//   ShieldCheck,
//   Zap,
//   ChevronRight,
// } from "lucide-react";

// const services = [
//   {
//     id: "residential-wiring",
//     name: "Residential wiring",
//     desc: "New builds, rewiring, outlets, and switches for your home.",
//     icon: Home,
//     tag: "Homes",
//   },
//   {
//     id: "commercial",
//     name: "Commercial installations",
//     desc: "Distribution panels and electrical systems for offices and businesses.",
//     icon: Building2,
//     tag: "Businesses",
//   },
//   {
//     id: "solar",
//     name: "Solar and inverters",
//     desc: "Solar panel, inverter, and battery installation for a stable power supply.",
//     icon: Sun,
//     tag: "Backup power",
//   },
//   {
//     id: "lighting",
//     name: "Lighting installation",
//     desc: "Indoor, outdoor, and safety lighting installed to professional standards.",
//     icon: Lightbulb,
//     tag: "Indoor & outdoor",
//   },
//   {
//     id: "repairs",
//     name: "Fault diagnosis and repairs",
//     desc: "Fast diagnosis of faults, tripping breakers, and power cuts.",
//     icon: ShieldCheck,
//     tag: "Troubleshooting",
//   },
//   {
//     id: "power-lines",
//     name: "Power line maintenance",
//     desc: "Overhead lines, poles, and electrical grid connections.",
//     icon: Zap,
//     tag: "Grid work",
//   },
// ];

// const proofItems = ["Safe work", "Certified work", "Homes and businesses"];

// function ServiceCard({
//   service,
//   index,
// }: {
//   service: (typeof services)[number];
//   index: number;
// }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-60px" });
//   const Icon = service.icon;

//   // Connector lines join cards within each 3-column row
//   const showConnector = index % 3 !== 2 && index !== services.length - 1;
//   const number = String(index + 1).padStart(2, "0");

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 36 }}
//       animate={inView ? { opacity: 1, y: 0 } : {}}
//       transition={{
//         duration: 0.65,
//         delay: (index % 3) * 0.15,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="relative flex flex-col"
//     >
//       {/* Connector line (desktop) */}
//       {showConnector && (
//         <div className="hidden lg:block absolute top-10 left-[calc(50%+3.5rem)] right-[calc(-50%+1.5rem)] h-px">
//           <div className="w-full h-full border-t-2 border-dashed border-slate-200" />
//           <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2 rounded-full bg-yellow-300" />
//         </div>
//       )}

//       {/* To pass the service to your contact page, use:
//           href={`/contact?service=${encodeURIComponent(service.name)}`} */}
//       <a
//         href="tel:+32491735603"
//         className="flex flex-1 flex-col items-center text-center group"
//       >
//         {/* Icon badge */}
//         <div className="relative mb-6">
//           <div className="w-20 h-20 rounded-[1.5rem] bg-yellow-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
//             <div className="w-14 h-14 rounded-2xl bg-blue-950 flex items-center justify-center shadow-lg">
//               <Icon className="w-7 h-7 text-yellow-300" strokeWidth={1.75} />
//             </div>
//           </div>

//           {/* Number chip */}
//           {/* <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center">
//             <span className="text-[10px] font-black text-slate-500">
//               {number}
//             </span>
//           </div> */}
//         </div>

//         {/* Tag */}
//         <span className="inline-block mb-3 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
//           {service.tag}
//         </span>

//         <h3 className="text-xl font-black text-blue-950 tracking-tight mb-3">
//           {service.name}
//         </h3>
//         <p className="text-slate-500 text-sm leading-relaxed max-w-[280px] mb-5">
//           {service.desc}
//         </p>

//         <span className="mt-auto inline-flex items-center gap-1 rounded-full bg-blue-950 px-4 py-2 text-sm font-bold text-yellow-300 group-hover:bg-yellow-300 group-hover:text-blue-950 transition-colors">
//           Book now
//           <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//         </span>
//       </a>
//     </motion.div>
//   );
// }

// export default function Services() {
//   const headerRef = useRef(null);
//   const inView = useInView(headerRef, { once: true });

//   return (
//     <section className="py-12 md:py-16 bg-white relative overflow-hidden">
//       {/* Subtle background */}
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(253,224,71,0.15),transparent)]" />
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#17255406_1px,transparent_1px),linear-gradient(to_bottom,#17255406_1px,transparent_1px)] bg-[size:56px_56px]" />

//       <div className="relative z-10 container mx-auto px-6">
//         {/* Header */}
//         <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-20">
//           {/* <motion.p
//             initial={{ opacity: 0, y: 12 }}
//             animate={inView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.5 }}
//             className="text-xs uppercase tracking-[0.35em] text-blue-950 font-bold mb-5"
//           >
//             Our Services
//           </motion.p> */}

//           <motion.h2
//             initial={{ opacity: 0, y: 24 }}
//             animate={inView ? { opacity: 1, y: 0 } : {}}
//             transition={{
//               duration: 0.65,
//               delay: 0.1,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//             className="text-3xl md:text-5xl font-black tracking-tight leading-[1.05] text-blue-950 mb-6"
//           >
//             Our{" "}
//             <em className="not-italic inline-block rounded-lg bg-yellow-300 px-2">
//               Services.
//             </em>
//           </motion.h2>

//           <motion.p
//             initial={{ opacity: 0, y: 16 }}
//             animate={inView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.5, delay: 0.2 }}
//             className="text-slate-500 text-lg leading-relaxed"
//           >
//             Safe, certified electrical work for every home and business.
//           </motion.p>
//         </div>

//         {/* Services */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 max-w-5xl mx-auto">
//           {services.map((service, i) => (
//             <ServiceCard key={service.id} service={service} index={i} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Home,
  Building2,
  Sun,
  Lightbulb,
  ShieldCheck,
  Zap,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    id: "residential-wiring",
    name: "Câblage résidentiel",
    desc: "Constructions neuves, recâblage, prises et interrupteurs pour votre maison.",
    icon: Home,
    tag: "Particuliers",
  },
  {
    id: "commercial",
    name: "Installations commerciales",
    desc: "Tableaux de distribution et systèmes électriques pour bureaux et commerces.",
    icon: Building2,
    tag: "Entreprises",
  },
  {
    id: "solar",
    name: "Solaire et onduleurs",
    desc: "Installation de panneaux solaires, d’onduleurs et de batteries pour une alimentation stable.",
    icon: Sun,
    tag: "Énergie de secours",
  },
  {
    id: "lighting",
    name: "Installation d’éclairage",
    desc: "Éclairage intérieur, extérieur et de sécurité, installé selon les normes professionnelles.",
    icon: Lightbulb,
    tag: "Intérieur et extérieur",
  },
  {
    id: "repairs",
    name: "Diagnostic de pannes et réparations",
    desc: "Diagnostic rapide des pannes, des disjonctions et des coupures de courant.",
    icon: ShieldCheck,
    tag: "Dépannage",
  },
  {
    id: "power-lines",
    name: "Entretien des lignes électriques",
    desc: "Lignes aériennes, poteaux et raccordements au réseau électrique.",
    icon: Zap,
    tag: "Travaux réseau",
  },
];

const proofItems = [
  "Travail sécurisé",
  "Travail certifié",
  "Particuliers et entreprises",
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = service.icon;

  // Des lignes relient les cartes de chaque rangée de 3 colonnes
  const showConnector = index % 3 !== 2 && index !== services.length - 1;
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: (index % 3) * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex flex-col"
    >
      {/* Ligne de liaison (ordinateur) */}
      {showConnector && (
        <div className="hidden lg:block absolute top-10 left-[calc(50%+3.5rem)] right-[calc(-50%+1.5rem)] h-px">
          <div className="w-full h-full border-t-2 border-dashed border-slate-200" />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2 rounded-full bg-yellow-300" />
        </div>
      )}

      {/* Pour transmettre le service à votre page de contact, utilisez :
          href={`/contact?service=${encodeURIComponent(service.name)}`} */}
      <a
        href="tel:+32491735603"
        className="flex flex-1 flex-col items-center text-center group"
      >
        {/* Pastille d’icône */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-[1.5rem] bg-yellow-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
            <div className="w-14 h-14 rounded-2xl bg-blue-950 flex items-center justify-center shadow-lg">
              <Icon className="w-7 h-7 text-yellow-300" strokeWidth={1.75} />
            </div>
          </div>

          {/* Pastille numérotée */}
          {/* <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center">
            <span className="text-[10px] font-black text-slate-500">
              {number}
            </span>
          </div> */}
        </div>

        {/* Étiquette */}
        <span className="inline-block mb-3 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
          {service.tag}
        </span>

        <h3 className="text-xl font-black text-blue-950 tracking-tight mb-3">
          {service.name}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed max-w-[280px] mb-5">
          {service.desc}
        </p>

        <span className="mt-auto inline-flex items-center gap-1 rounded-full bg-blue-950 px-4 py-2 text-sm font-bold text-yellow-300 group-hover:bg-yellow-300 group-hover:text-blue-950 transition-colors">
          Réserver
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </a>
    </motion.div>
  );
}

export default function Services() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section className="py-8 md:py-16 bg-white relative overflow-hidden">
      {/* Arrière-plan discret */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(253,224,71,0.15),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#17255406_1px,transparent_1px),linear-gradient(to_bottom,#17255406_1px,transparent_1px)] bg-[size:56px_56px]" />

      <div className="relative z-10 container mx-auto px-6">
        {/* En-tête */}
        <div
          ref={headerRef}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-20"
        >
          {/* <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.35em] text-blue-950 font-bold mb-5"
          >
            Nos services
          </motion.p> */}

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-3xl md:text-5xl font-black tracking-tight leading-[1.05] text-blue-950 mb-6"
          >
            Nos{" "}
            <em className="not-italic inline-block rounded-lg bg-yellow-300 px-2">
              services.
            </em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed"
          >
            Des travaux électriques sûrs et certifiés pour chaque foyer et
            chaque entreprise.
          </motion.p>
        </div>

        {/* Liste des services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-16 max-w-5xl mx-auto">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
