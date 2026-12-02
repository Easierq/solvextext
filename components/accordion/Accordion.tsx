// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { Plus, X } from "lucide-react";
// import Container from "@/components/container";
// import type { AccordionItem } from "./accordion-types";

// const WHATSAPP_NUMBER = "32491735603";
// const DEFAULT_MESSAGE =
//   "Hello, I'd like to make an enquiry about your electrical services.";

// export default function Accordion({ items }: { items: AccordionItem[] }) {
//   const [openItem, setOpenItem] = useState<string | null>(items[0]?.id ?? null);

//   return (
//     <section className="relative py-12 md:py-16 bg-white">
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:56px_56px]" />

//       <div className="container px-6 max-w-7xl mx-auto w-full">
//         {/* Section heading */}
//         <div className="mb-10 max-w-2xl">
//           {/* <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-blue-950">
//             What We Do
//           </p> */}
//           <h2 className="mb-4 text-3xl font-black leading-[1.05] tracking-tight text-blue-950 md:text-5xl">
//             Electrical services{" "}
//             <span className="inline-block rounded-md bg-brand px-2">
//               you can rely on
//             </span>
//           </h2>
//           <p className="text-lg leading-relaxed text-slate-500">
//             From home wiring to power line maintenance, choose a service to see
//             what is covered.
//           </p>
//         </div>

//         <div className="divide-y divide-blue-950/10 border-y border-blue-950/10">
//           {items.map((item) => {
//             const isOpen = openItem === item.id;
//             return (
//               <div key={item.id}>
//                 <button
//                   type="button"
//                   onClick={() => setOpenItem(isOpen ? null : item.id)}
//                   aria-expanded={isOpen}
//                   aria-controls={`panel-${item.id}`}
//                   className="flex w-full items-center justify-between gap-4 py-5 text-left"
//                 >
//                   <span className="flex-1 text-lg font-semibold text-blue-950">
//                     {item.title}
//                   </span>
//                   <span className="hidden flex-1 text-sm text-slate-400 sm:block">
//                     {item.subtitle}
//                   </span>
//                   <ToggleIcon open={isOpen} />
//                 </button>

//                 <Collapsible id={`panel-${item.id}`} open={isOpen}>
//                   <div className="pb-6">
//                     <DetailPanel detail={item.detail} />
//                   </div>
//                 </Collapsible>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// function ToggleIcon({ open }: { open: boolean }) {
//   return (
//     <span
//       aria-hidden
//       className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md transition-colors ${
//         open ? "bg-blue-950 text-brand" : "bg-brand text-blue-950"
//       }`}
//     >
//       {open ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
//     </span>
//   );
// }

// /** CSS-only height animation (grid-template-rows 0fr -> 1fr), no JS measuring needed. */
// function Collapsible({
//   id,
//   open,
//   children,
// }: {
//   id: string;
//   open: boolean;
//   children: React.ReactNode;
// }) {
//   return (
//     <div
//       id={id}
//       className={`grid transition-[grid-template-rows,visibility] duration-300 ease-in-out ${
//         open ? "visible" : "invisible"
//       }`}
//       style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
//     >
//       <div className="overflow-hidden">{children}</div>
//     </div>
//   );
// }

// function DetailPanel({ detail }: { detail: AccordionItem["detail"] }) {
//   const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//     DEFAULT_MESSAGE,
//   )}`;

//   return (
//     <div className="flex flex-col gap-8 rounded-2xl bg-brand p-6 sm:flex-row sm:p-10">
//       <div className="flex flex-1 flex-col gap-6">
//         <h3 className="text-2xl font-bold uppercase tracking-tight text-blue-950">
//           {detail.heading}
//         </h3>
//         <div className="h-px w-full bg-blue-950/20" />
//         <ul className="flex flex-col gap-3">
//           {detail.features.map((feature) => (
//             <li
//               key={feature.number}
//               className="flex items-baseline gap-3 text-blue-950"
//             >
//               <span className="font-mono text-sm text-blue-950/50">
//                 {feature.number}
//               </span>
//               <span>{feature.label}</span>
//             </li>
//           ))}
//         </ul>
//         <a
//           href={href}
//           className="inline-flex w-fit items-center gap-2 rounded-md bg-blue-950 px-5 py-3 text-sm font-medium text-yellow-300 transition hover:bg-white hover:text-blue-950"
//         >
//           {detail.ctaLabel} <span aria-hidden>→</span>
//         </a>
//       </div>

//       <div className="flex flex-1 gap-3">
//         {detail.images.map((image) => (
//           <div
//             key={image.src}
//             className="relative min-h-[260px] flex-1 overflow-hidden rounded-lg"
//           >
//             <Image
//               src={image.src}
//               alt={image.alt}
//               fill
//               sizes="(max-width: 640px) 100vw, 50vw"
//               className="object-cover"
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, X } from "lucide-react";
import Container from "@/components/container";
import type { AccordionItem } from "./accordion-types";

const WHATSAPP_NUMBER = "32491735603";
const DEFAULT_MESSAGE =
  "Bonjour, je souhaiterais me renseigner sur vos services d’électricité.";

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [openItem, setOpenItem] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section className="relative py-12 md:py-16 bg-white">
      {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:56px_56px]" /> */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="relative container px-6 max-w-7xl mx-auto w-full">
        {/* Titre de la section */}
        <div className="mb-10 max-w-2xl">
          {/* <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-blue-950">
            Ce que nous faisons
          </p> */}
          <h2 className="mb-4 text-3xl font-black leading-[1.05] tracking-tight text-blue-950 md:text-5xl">
            Des services électriques{" "}
            <span className="inline-block rounded-md bg-brand px-2">
              fiables
            </span>
          </h2>
          <p className="text-lg leading-relaxed text-slate-500">
            Du câblage résidentiel à l’entretien des lignes électriques,
            choisissez un service pour découvrir ce qu’il comprend.
          </p>
        </div>

        <div className="divide-y divide-blue-950/10 border-y border-blue-950/10">
          {items.map((item) => {
            const isOpen = openItem === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenItem(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="flex-1 text-lg font-semibold text-blue-950">
                    {item.title}
                  </span>
                  <span className="hidden flex-1 text-sm text-slate-400 sm:block">
                    {item.subtitle}
                  </span>
                  <ToggleIcon open={isOpen} />
                </button>

                <Collapsible id={`panel-${item.id}`} open={isOpen}>
                  <div className="pb-6">
                    <DetailPanel detail={item.detail} />
                  </div>
                </Collapsible>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ToggleIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md transition-colors ${
        open ? "bg-blue-950 text-brand" : "bg-brand text-blue-950"
      }`}
    >
      {open ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
    </span>
  );
}

/** Animation de hauteur en CSS pur (grid-template-rows 0fr -> 1fr), sans mesure en JS. */
function Collapsible({
  id,
  open,
  children,
}: {
  id: string;
  open: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      className={`grid transition-[grid-template-rows,visibility] duration-300 ease-in-out ${
        open ? "visible" : "invisible"
      }`}
      style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

function DetailPanel({ detail }: { detail: AccordionItem["detail"] }) {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE,
  )}`;

  return (
    <div className="flex flex-col gap-8 rounded-2xl bg-brand p-6 sm:flex-row sm:p-10">
      <div className="flex flex-1 flex-col gap-6">
        <h3 className="text-2xl font-bold uppercase tracking-tight text-blue-950">
          {detail.heading}
        </h3>
        <div className="h-px w-full bg-blue-950/20" />
        <ul className="flex flex-col gap-3">
          {detail.features.map((feature) => (
            <li
              key={feature.number}
              className="flex items-baseline gap-3 text-blue-950"
            >
              <span className="font-mono text-sm text-blue-950/50">
                {feature.number}
              </span>
              <span>{feature.label}</span>
            </li>
          ))}
        </ul>
        <a
          href={href}
          className="inline-flex w-fit items-center gap-2 rounded-md bg-blue-950 px-5 py-3 text-sm font-medium text-yellow-300 transition hover:bg-white hover:text-blue-950"
        >
          {detail.ctaLabel} <span aria-hidden>→</span>
        </a>
      </div>

      <div className="flex flex-1 gap-3">
        {detail.images.map((image) => (
          <div
            key={image.src}
            className="relative min-h-[260px] flex-1 overflow-hidden rounded-lg"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
