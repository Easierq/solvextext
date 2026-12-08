// "use client";

// import Image from "next/image";
// import Link from "next/link";

// const PRIMARY = "#c8ff68";
// // const INK = "#000000";
// const DARK = "#0b1d3a";

// // Put your hero image in /public (a cut-out PNG looks best, a photo works too)
// // const HERO_IMAGE = "/hero.png";
// const u = (id: string) =>
//   `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;

// export const HERO_IMAGES = {
//   // Home automation & smart buildings (modern house with large windows at dusk)
//   smartBuildings: u("photo-1757524492552-d47a66a2b63e"),

//   // Indoor & outdoor lighting (modern house lit up at night)
//   lighting: u("photo-1758612853656-def5033bccb5"),

//   // Video door entry & intercom (doorbell intercom unit)
//   intercom: u("photo-1625940092250-d12a9cff3fbd"),

//   // EV charging station repairs (charger plugged into car)
//   evCharging: u("photo-1593941707882-a5bba14938c7"),

//   // General electrical services (electrician testing a panel)
//   generalElectrical: u("photo-1758101755915-462eddc23f57"),

//   // Electrical renovation (electrician installing wiring)
//   renovation: u("photo-1621905251189-08b45d6a269e"),
// };

// const HERO_IMAGE = HERO_IMAGES.smartBuildings;

// export default function Hero() {
//   return (
//     <section
//       className="relative isolate flex min-h-[640px] w-full items-center overflow-hidden md:h-[100svh] md:items-center"
//       style={{
//         // Primary variants: deeper lime at the top, fading to a pale tint
//         background: `linear-gradient(to bottom, #8fdc2a 0%, ${PRIMARY} 45%, #f1ffd4 100%)`,
//       }}
//     >
//       {/* Hero image */}
//       <Image
//         src={HERO_IMAGE}
//         alt="Maison moderne avec installation électrique intelligente"
//         fill
//         priority
//         sizes="100vw"
//         className="-z-20 object-cover object-[65%_center] md:object-right"
//       />

//       {/* Primary-tinted overlays: keep text readable but let the image show through */}
//       <div
//         className="absolute inset-0 -z-10 md:hidden"
//         style={{
//           background: `linear-gradient(to top, ${PRIMARY}f2 0%, ${PRIMARY}cc 38%, ${PRIMARY}00 75%)`,
//         }}
//       />
//       <div
//         className="absolute inset-0 -z-10 hidden md:block"
//         style={{
//           background: `linear-gradient(to right, ${PRIMARY}f5 0%, ${PRIMARY}d9 28%, ${PRIMARY}66 48%, ${PRIMARY}00 68%)`,
//         }}
//       />
//       <div
//         className="absolute inset-x-0 bottom-0 -z-10 h-1/4"
//         style={{
//           background: `linear-gradient(to top, #f1ffd4aa, transparent)`,
//         }}
//       />

//       <div
//         className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 md:h-48"
//         style={{
//           background:
//             "linear-gradient(to bottom, rgba(11,29,58,0.65) 0%, rgba(11,29,58,0.35) 45%, rgba(11,29,58,0) 100%)",
//         }}
//       />

//       {/* Content */}
//       <div
//         className="relative w-full container mx-auto px-6"
//         style={{ color: DARK }}
//       >
//         <p className="text-[12px] font-semibold tracking-tight md:text-[17px]">
//           Liège, Belgique
//         </p>

//         <h1 className="mt-4 text-[clamp(3.2rem,9.5vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] md:mt-5">
//           L’énergie intelligente,
//           <br />
//           tout simplement.
//         </h1>

//         <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
//           <Link
//             href="/contact"
//             className="inline-flex h-[54px] items-center justify-center rounded-full px-8 text-[15px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
//             style={{ background: DARK, color: PRIMARY }}
//           >
//             Contactez-nous
//           </Link>
//           <Link
//             href="/services"
//             className="inline-flex h-[54px] items-center justify-center rounded-full border px-8 text-black text-[15px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
//             style={{ borderColor: `${DARK}66` }}
//           >
//             Voir nos services
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";

const PRIMARY = "#c8ff68";
// const INK = "#000000";
const DARK = "#0b1d3a";

// Put your hero image in /public (a cut-out PNG looks best, a photo works too)
// const HERO_IMAGE = "/hero.png";
const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;

export const HERO_IMAGES = {
  // Home automation & smart buildings (modern house with large windows at dusk)
  smartBuildings: u("photo-1757524492552-d47a66a2b63e"),

  // Indoor & outdoor lighting (modern house lit up at night)
  lighting: u("photo-1758612853656-def5033bccb5"),

  // Video door entry & intercom (doorbell intercom unit)
  intercom: u("photo-1625940092250-d12a9cff3fbd"),

  // EV charging station repairs (charger plugged into car)
  evCharging: u("photo-1593941707882-a5bba14938c7"),

  // General electrical services (electrician testing a panel)
  generalElectrical: u("photo-1758101755915-462eddc23f57"),

  // Electrical renovation (electrician installing wiring)
  renovation: u("photo-1621905251189-08b45d6a269e"),
};

const HERO_IMAGE = HERO_IMAGES.smartBuildings;

export default function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[70vh] w-full items-center overflow-hidden sm:min-h-[640px] md:h-[100svh] md:items-center"
      style={{
        // Primary variants: deeper lime at the top, fading to a pale tint
        background: `linear-gradient(to bottom, #8fdc2a 0%, ${PRIMARY} 45%, #f1ffd4 100%)`,
      }}
    >
      {/* Hero image */}
      <Image
        src={HERO_IMAGE}
        alt="Maison moderne avec installation électrique intelligente"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[65%_center] md:object-right"
      />

      {/* Primary-tinted overlays: keep text readable but let the image show through */}
      <div
        className="absolute inset-0 -z-10 md:hidden"
        style={{
          background: `linear-gradient(to top, ${PRIMARY}f2 0%, ${PRIMARY}cc 38%, ${PRIMARY}00 75%)`,
        }}
      />
      <div
        className="absolute inset-0 -z-10 hidden md:block"
        style={{
          background: `linear-gradient(to right, ${PRIMARY}f5 0%, ${PRIMARY}d9 28%, ${PRIMARY}66 48%, ${PRIMARY}00 68%)`,
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-1/4"
        style={{
          background: `linear-gradient(to top, #f1ffd4aa, transparent)`,
        }}
      />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 md:h-48"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,29,58,0.65) 0%, rgba(11,29,58,0.35) 45%, rgba(11,29,58,0) 100%)",
        }}
      />

      {/* Content */}
      <div
        className="relative w-full container mx-auto px-6"
        style={{ color: DARK }}
      >
        <p className="text-[12px] font-semibold tracking-tight md:text-[17px]">
          Liège, Belgique
        </p>

        <h1 className="mt-3 text-[clamp(2.6rem,9.5vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] sm:mt-4 md:mt-5">
          L’énergie intelligente,
          <br />
          tout simplement.
        </h1>

        <div className="mt-6 flex flex-nowrap items-center gap-2 sm:mt-8 sm:gap-3 md:mt-10">
          <Link
            href="/contact"
            className="inline-flex h-11 flex-1 items-center justify-center whitespace-nowrap rounded-full px-4 text-[13px] font-semibold transition-transform duration-300 hover:-translate-y-0.5 sm:h-[54px] sm:flex-none sm:px-8 sm:text-[15px]"
            style={{ background: DARK, color: PRIMARY }}
          >
            Contactez-nous
          </Link>
          <Link
            href="/services"
            className="inline-flex h-11 flex-1 items-center justify-center whitespace-nowrap rounded-full border px-4 text-[13px] font-semibold text-black transition-transform duration-300 hover:-translate-y-0.5 sm:h-[54px] sm:flex-none sm:px-8 sm:text-[15px]"
            style={{ borderColor: `${DARK}66` }}
          >
            Voir nos services
          </Link>
        </div>
      </div>
    </section>
  );
}
