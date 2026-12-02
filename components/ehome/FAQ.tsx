//light mode

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Plus, Minus, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTranslation } from "react-i18next";

// const topFaqs = [
//   {
//     q: "How does the kiosk check-in process work?",
//     a: "Visitors use a self-service touchscreen to enter details, sign digitally, and take a photo. A professional badge prints instantly. The entire flow takes under 45 seconds.",
//   },
//   {
//     q: "Is visitor data secured and compliant?",
//     a: "Absolutely. All data is encrypted at rest and in transit. We are fully compliant with FERPA, COPPA, and GDPR standards to ensure student and visitor privacy.",
//   },
//   {
//     q: "Can it integrate with our Student Information System?",
//     a: "Yes. OASIS syncs seamlessly with PowerSchool, Infinite Campus, and Skyward to verify parent records and streamline student pickups.",
//   },
//   {
//     q: "What hardware do we need to get started?",
//     a: 'OASIS runs on any standard 10"+ tablet. We provide recommendations for badge printers and heavy-duty floor stands to match your lobby aesthetic.',
//   },
// ];

const topFaqs = [
  {
    key: "process",
    q: "How does the kiosk check-in process work?",
    a: "Visitors use a self-service touchscreen to enter details, sign digitally, and take a photo. A professional badge prints instantly. The entire flow takes under 45 seconds.",
  },
  {
    key: "security",
    q: "Is visitor data secured and compliant?",
    a: "Absolutely. All data is encrypted at rest and in transit. We are fully compliant with FERPA, COPPA, and GDPR standards to ensure student and visitor privacy.",
  },
  {
    key: "sis",
    q: "Can it integrate with our Student Information System?",
    a: "Yes. OASIS syncs seamlessly with PowerSchool, Infinite Campus, and Skyward to verify parent records and streamline student pickups.",
  },
  {
    key: "hardware",
    q: "What hardware do we need to get started?",
    a: 'OASIS runs on any standard 10"+ tablet. We provide recommendations for badge printers and heavy-duty floor stands to match your lobby aesthetic.',
  },
];

// export function FAQ() {
//   const [openIndex, setOpenIndex] = useState<number | null>(0);

//   return (
//     <section className="py-12 md:py-16 bg-blue-50 text-slate-900">
//       <div className="container mx-auto px-6">
//         <div className="grid lg:grid-cols-12 gap-16">
//           {/* Left: Sticky Header */}
//           <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit">
//             <motion.h2
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="text-sm uppercase tracking-[0.3em] text-blue-600 font-bold mb-4"
//             >
//               Questions
//             </motion.h2>
//             <motion.h3
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.1 }}
//               className="text-4xl md:text-6xl font-black tracking-tighter leading-none mb-8"
//             >
//               Everything you <br />{" "}
//               <span className="text-slate-400 italic font-medium">
//                 need to know.
//               </span>
//             </motion.h3>
//             <motion.p
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.2 }}
//               className="text-slate-500 text-lg mb-8 md:mb-10 max-w-sm leading-relaxed"
//             >
//               Quick answers to our most common inquiries. Can't find what you're
//               looking for?
//             </motion.p>
//             <Link href="/frequently-asked-questions">
//               <Button
//                 variant="outline"
//                 className="h-14 px-8 rounded-2xl border-slate-200 bg-white text-slate-900 hover:border-blue-300 hover:bg-blue-50 group transition-all"
//               >
//                 View All FAQs{" "}
//                 <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//               </Button>
//             </Link>
//           </div>

//           {/* Right: Accordion */}
//           <div className="lg:col-span-7 space-y-4">
//             {topFaqs.map((faq, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.1 }}
//                 className={`transition-all duration-300 rounded-[2rem] ${
//                   openIndex === i
//                     ? "bg-white border-transparent shadow-xl shadow-blue-600/5 ring-1 ring-blue-100"
//                     : "bg-transparent border-b border-slate-200 rounded-none"
//                 }`}
//               >
//                 <button
//                   onClick={() => setOpenIndex(openIndex === i ? null : i)}
//                   className="w-full py-8 px-6 flex items-center gap-4 justify-between text-left group"
//                 >
//                   <span
//                     className={`text-lg md:text-xl font-bold tracking-tight transition-colors duration-300 ${
//                       openIndex === i ? "text-blue-600" : "text-slate-900"
//                     }`}
//                   >
//                     {faq.q}
//                   </span>
//                   <div
//                     className={`min-w-8 min-h-8 w-8 h-8 md:w-10 md:h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
//                       openIndex === i
//                         ? "bg-blue-600 border-blue-600 text-white rotate-0"
//                         : "border-slate-200 text-slate-400 group-hover:border-blue-400 group-hover:text-blue-600"
//                     }`}
//                   >
//                     {openIndex === i ? (
//                       <Minus
//                         className="w-4 h-4 md:w-5 md:h-5"
//                         strokeWidth={2.5}
//                       />
//                     ) : (
//                       <Plus
//                         className="w-4 h-4 md:w-5 md:h-5"
//                         strokeWidth={2.5}
//                       />
//                     )}
//                   </div>
//                 </button>
//                 <AnimatePresence>
//                   {openIndex === i && (
//                     <motion.div
//                       initial={{ height: 0, opacity: 0 }}
//                       animate={{ height: "auto", opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       transition={{ duration: 0.3, ease: "easeInOut" }}
//                       className="overflow-hidden"
//                     >
//                       <p className="px-6 pb-8 text-slate-500 leading-relaxed text-lg max-w-2xl">
//                         {faq.a}
//                       </p>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t, i18n } = useTranslation();

  return (
    <section className="py-12 md:py-16 bg-blue-50 text-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left: Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-sm uppercase tracking-[0.3em] text-blue-600 font-bold mb-4"
            >
              {i18n?.exists?.("landing.faq.eyebrow")
                ? t("landing.faq.eyebrow")
                : "Questions"}
            </motion.h2>

            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black tracking-tighter leading-none mb-8"
            >
              {i18n?.exists?.("landing.faq.title") ? (
                t("landing.faq.title")
              ) : (
                <>
                  Everything you <br />{" "}
                  <span className="text-slate-400 italic font-medium">
                    need to know.
                  </span>
                </>
              )}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 text-lg mb-8 md:mb-10 max-w-sm leading-relaxed"
            >
              {i18n?.exists?.("landing.faq.subtitle")
                ? t("landing.faq.subtitle")
                : "Quick answers to our most common inquiries. Can't find what you're looking for?"}
            </motion.p>

            <Link href="/frequently-asked-questions">
              <Button
                variant="outline"
                className="h-14 px-8 rounded-2xl border-slate-200 bg-white text-slate-900 hover:border-blue-300 hover:bg-blue-50 group transition-all"
              >
                {i18n?.exists?.("landing.faq.cta")
                  ? t("landing.faq.cta")
                  : "View All FAQs"}{" "}
                <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-7 space-y-4">
            {topFaqs.map((faq, i) => {
              const qPath = `landing.faq.items.${faq.key}.q`;
              const aPath = `landing.faq.items.${faq.key}.a`;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`transition-all duration-300 rounded-[2rem] ${
                    openIndex === i
                      ? "bg-white border-transparent shadow-xl shadow-blue-600/5 ring-1 ring-blue-100"
                      : "bg-transparent border-b border-slate-200 rounded-none"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full py-8 px-6 flex items-center gap-4 justify-between text-left group"
                  >
                    <span
                      className={`text-lg md:text-xl font-bold tracking-tight transition-colors duration-300 ${
                        openIndex === i ? "text-blue-600" : "text-slate-900"
                      }`}
                    >
                      {i18n?.exists?.(qPath) ? t(qPath) : faq.q}
                    </span>
                    <div
                      className={`min-w-8 min-h-8 w-8 h-8 md:w-10 md:h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        openIndex === i
                          ? "bg-blue-600 border-blue-600 text-white rotate-0"
                          : "border-slate-200 text-slate-400 group-hover:border-blue-400 group-hover:text-blue-600"
                      }`}
                    >
                      {openIndex === i ? (
                        <Minus
                          className="w-4 h-4 md:w-5 md:h-5"
                          strokeWidth={2.5}
                        />
                      ) : (
                        <Plus
                          className="w-4 h-4 md:w-5 md:h-5"
                          strokeWidth={2.5}
                        />
                      )}
                    </div>
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-8 text-slate-500 leading-relaxed text-lg max-w-2xl">
                          {i18n?.exists?.(aPath) ? t(aPath) : faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
