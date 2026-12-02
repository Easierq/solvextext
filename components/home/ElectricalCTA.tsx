// "use client";

// import { motion } from "framer-motion";
// import {
//   MessageCircle,
//   Phone,
//   ShieldCheck,
//   Clock,
//   BadgeCheck,
//   ArrowUpRight,
// } from "lucide-react";

// const WHATSAPP_NUMBER = "32491735603";

// const perks = [
//   { icon: Clock, text: "Service d’urgence 24 h/24, 7 j/7" },
//   { icon: ShieldCheck, text: "Licensed and insured" },
//   { icon: BadgeCheck, text: "Free, honest estimates" },
// ];

// export default function ElectricalCTA({
//   eyebrow = "Need an electrician?",
//   title = "Let’s bring your next project to life safely.",
//   body = "Tell us what you need and get a free estimate quickly. Certified electricians, transparent pricing, and lasting work.",
//   ctaLabel = "Obtenir un devis gratuit",
//   callLabel = "Appelez-nous maintenant",
// }: {
//   eyebrow?: string;
//   title?: string;
//   body?: string;
//   ctaLabel?: string;
//   callLabel?: string;
// }) {
//   const handleQuote = () => {
//     const message =
//       "Hello, I would like a free estimate for electrical work. Please get back to me.";
//     const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
//     window.open(url, "_blank", "noopener,noreferrer");
//   };

//   return (
//     <section className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 md:py-28">
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:56px_56px]" />

//       <div className="relative mx-auto max-w-5xl">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
//           className="relative overflow-hidden rounded-[2rem] border border-yellow-300/60 bg-yellow-300/10 px-6 py-12 sm:px-12 sm:py-16 md:px-20 md:py-20"
//         >
//           {/* Faint yellow glows */}
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,224,71,0.22),transparent_60%),radial-gradient(circle_at_bottom_left,rgba(253,224,71,0.14),transparent_45%)]" />

//           {/* Subtle decorative accents */}
//           <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-yellow-300/60" />
//           <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-yellow-300/60" />

//           <div className="relative mx-auto max-w-3xl text-center">
//             <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-blue-950">
//               About our company
//             </p>

//             {/* Title */}
//             <motion.h2
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: 0.1 }}
//               className="mb-6 text-3xl font-extrabold leading-[1.12] tracking-tight text-blue-950 sm:text-4xl md:text-5xl"
//             >
//               {title}
//             </motion.h2>

//             {/* Description */}
//             <motion.p
//               initial={{ opacity: 0, y: 16 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: 0.2 }}
//               className="mx-auto mb-9 max-w-2xl text-base leading-8 text-blue-950/70 sm:text-lg"
//             >
//               {body}
//             </motion.p>

//             {/* Benefits */}
//             <motion.ul
//               initial={{ opacity: 0, y: 16 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: 0.25 }}
//               className="mb-10 flex flex-wrap justify-center gap-x-7 gap-y-4"
//             >
//               {perks.map(({ icon: Icon, text }) => (
//                 <li
//                   key={text}
//                   className="flex items-center gap-2.5 text-sm font-medium text-blue-950"
//                 >
//                   <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-300">
//                     <Icon className="h-4 w-4 text-blue-950" />
//                   </span>
//                   {text}
//                 </li>
//               ))}
//             </motion.ul>

//             {/* CTA Buttons */}
//             <motion.div
//               initial={{ opacity: 0, y: 16 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: 0.3 }}
//               className="flex flex-col items-center justify-center gap-4 sm:flex-row"
//             >
//               <motion.button
//                 onClick={handleQuote}
//                 whileHover={{ y: -3 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-blue-950 px-7 text-sm font-bold text-yellow-300 transition-colors hover:bg-blue-900 sm:w-auto"
//               >
//                 <MessageCircle className="h-5 w-5" />
//                 {ctaLabel}
//                 <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
//               </motion.button>

//               <motion.a
//                 href="tel:+32491735603"
//                 whileHover={{ y: -3 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-xl border border-blue-950/20 bg-white px-7 text-sm font-bold text-blue-950 transition-colors hover:border-yellow-300 hover:bg-yellow-300 sm:w-auto"
//               >
//                 <Phone className="h-5 w-5" />
//                 {callLabel}
//               </motion.a>
//             </motion.div>

//             {/* Bottom note */}
//             <motion.p
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: 0.4 }}
//               className="mt-7 text-xs font-medium tracking-wide text-blue-950/60"
//             >
//               Disponible pour vos projets et interventions d’urgence
//             </motion.p>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Phone,
  ShieldCheck,
  Clock,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";

const WHATSAPP_NUMBER = "32491735603";

const perks = [
  { icon: Clock, text: "Service d’urgence 24 h/24, 7 j/7" },
  { icon: ShieldCheck, text: "Agréés et assurés" },
  { icon: BadgeCheck, text: "Devis gratuits et transparents" },
];

export default function ElectricalCTA({
  eyebrow = "Besoin d’un électricien ?",
  title = "Donnons vie à votre prochain projet en toute sécurité.",
  body = "Décrivez-nous vos besoins et recevez rapidement un devis gratuit. Des électriciens certifiés, des tarifs transparents et un travail durable.",
  ctaLabel = "Obtenir un devis gratuit",
  callLabel = "Appelez-nous maintenant",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  ctaLabel?: string;
  callLabel?: string;
}) {
  const handleQuote = () => {
    const message =
      "Bonjour, je souhaiterais obtenir un devis gratuit pour des travaux d’électricité. Merci de me recontacter.";
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 md:py-28">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:56px_56px]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-yellow-300/60 bg-yellow-300/10 px-6 py-12 sm:px-12 sm:py-16 md:px-20 md:py-20"
        >
          {/* Légers halos jaunes */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,224,71,0.22),transparent_60%),radial-gradient(circle_at_bottom_left,rgba(253,224,71,0.14),transparent_45%)]" />

          {/* Accents décoratifs discrets */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-yellow-300/60" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-yellow-300/60" />

          <div className="relative mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-blue-950">
              À propos de notre entreprise
            </p>

            {/* Titre */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-6 text-3xl font-extrabold leading-[1.12] tracking-tight text-blue-950 sm:text-4xl md:text-5xl"
            >
              {title}
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mx-auto mb-9 max-w-2xl text-base leading-8 text-blue-950/70 sm:text-lg"
            >
              {body}
            </motion.p>

            {/* Avantages */}
            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mb-10 flex flex-wrap md:justify-center gap-x-7 gap-y-4"
            >
              {perks.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2.5 text-sm font-medium text-blue-950"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-300">
                    <Icon className="h-4 w-4 text-blue-950" />
                  </span>
                  {text}
                </li>
              ))}
            </motion.ul>

            {/* Boutons d’action */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <motion.button
                onClick={handleQuote}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-blue-950 px-7 text-sm font-bold text-yellow-300 transition-colors hover:bg-blue-900 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                {ctaLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.button>

              <motion.a
                href="tel:+32491735603"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-xl border border-blue-950/20 bg-white px-7 text-sm font-bold text-blue-950 transition-colors hover:border-yellow-300 hover:bg-yellow-300 sm:w-auto"
              >
                <Phone className="h-5 w-5" />
                {callLabel}
              </motion.a>
            </motion.div>

            {/* Note de bas de bloc */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-7 text-xs font-medium tracking-wide text-blue-950/60"
            >
              Disponible pour vos projets et interventions d’urgence
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
