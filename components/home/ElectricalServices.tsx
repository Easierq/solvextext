"use client";

import React from "react";
import {
  ArrowRight,
  Cpu,
  Lightbulb,
  Siren,
  Speaker,
  Video,
  Zap,
} from "lucide-react";
import { Inter, Playfair_Display } from "next/font/google";

const serif = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const sans = Inter({ subsets: ["latin"] });

const PRIMARY = "#d1ff74"; // project primary
const NAVY = "#172554"; // blue-950
const ACCENT_TEXT = "#5f8f00"; // darker primary, readable on light backgrounds

type Service = {
  title: string;
  desc: string;
  href: string;
  image: string; // put images in /public/services
  icon: React.ReactNode;
  layout: string; // desktop grid placement
  big?: boolean;
};

const ic = { size: 12, strokeWidth: 1.8 };

// Desktop: 6-col grid with uniform 170px rows and one uniform gap.
// Row 1-2: [big (4 cols, 2 rows)] [small] / [small]   Row 3: [2] [2] [2]
const services: Service[] = [
  {
    title: "Travaux électriques généraux et rénovation",
    desc: "Nouvelles installations, recâblage, rénovation et mise aux normes de votre installation, réalisés en toute sécurité et dans les règles de l’art.",
    href: "#",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739904/eportfolio/gebremwljxfhohbgo8pw.jpg",
    icon: <Zap {...ic} />,
    layout: "lg:col-span-4 lg:row-span-2",
    big: true,
  },
  {
    title: "Urgences 24h/24, 7j/7 et recherche de pannes",
    desc: "Coupure de courant ou disjoncteurs qui sautent ? Nous intervenons de jour comme de nuit, localisons la panne et assurons la maintenance.",
    href: "#",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739840/eportfolio/ma2htqb22oq1dob5jb9d.jpg",
    icon: <Siren {...ic} />,
    layout: "lg:col-span-2",
  },
  {
    title: "Maison connectée et domotique",
    desc: "Domotique, bâtiments intelligents, réparation de bornes de recharge et de volets roulants.",
    href: "#",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739939/eportfolio/yyhum1s2jlmvqhbodblc.jpg",
    icon: <Cpu {...ic} />,
    layout: "lg:col-span-2",
  },
  {
    title: "Éclairage LED intérieur et extérieur",
    desc: "Un éclairage économe en énergie, pensé pour le confort, la sécurité et l’ambiance.",
    href: "#",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739921/eportfolio/pdnnpuv2rev3m49rvkiy.jpg",
    icon: <Lightbulb {...ic} />,
    layout: "lg:col-span-2",
  },
  {
    title: "Vidéosurveillance et interphones",
    desc: "Caméras de sécurité, interphones vidéo et systèmes d’interphone, configurés pour un usage à distance.",
    href: "#",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739887/eportfolio/f0hpsfx3sgfb2jxdzz0v.jpg",
    icon: <Video {...ic} />,
    layout: "lg:col-span-2",
  },
  {
    title: "Systèmes audio et sonorisation",
    desc: "Systèmes audio multiroom et de sonorisation, installés proprement.",
    href: "#",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739859/eportfolio/qnz12wt4keao4epfobfw.jpg",
    icon: <Speaker {...ic} />,
    layout: "lg:col-span-2",
  },
];

export default function ElectricalServices() {
  return (
    <section
      className={`${sans.className} w-full bg-white py-10 md:py-16`}
      // style={{
      //   padding: "clamp(18px, 3.4vw, 56px) clamp(14px, 4.6vw, 80px)",
      // }}
    >
      <div className="w-full container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:justify-between gap-4">
          {/* <h2
            className={`${serif.className} font-medium leading-[1.1] text-slate-900`}
            style={{ fontSize: "clamp(26px, 3.6vw, 52px)" }}
          > */}
          <h2 className="max-w-2xl text-balance text-4xl text-start font-medium text-slate-900 md:text-5xl">
            Nos services.
          </h2>
          <p className="max-w-xl text-slate-600 leading-[1.7] md:mt-3">
            D’un simple dépannage à une installation intelligente complète, tout
            est pris en charge par la même équipe qualifiée.
          </p>
        </div>

        {/* Grid: same gap everywhere */}
        <div className="mt-8 grid grid-cols-1 gap-3 md:mt-12 lg:auto-rows-[170px] lg:grid-cols-6">
          {services.map((s, i) => (
            <a
              key={s.title}
              href={s.href}
              className={`group relative block overflow-hidden rounded-2xl ${
                s.big ? "h-[340px]" : "h-[260px]"
              } lg:h-auto ${s.layout}`}
              style={{ background: NAVY }}
            >
              {/* Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image}
                alt={s.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,18,50,0.96) 0%, rgba(10,18,50,0.7) 45%, rgba(10,18,50,0.15) 100%)",
                }}
              />
              <div
                className="absolute inset-0 opacity-[0.06] mix-blend-screen"
                style={{ background: PRIMARY }}
              />

              {/* Top icons */}
              <span
                className="absolute left-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm"
                aria-hidden
              >
                {s.icon}
              </span>
              {/* <span className="absolute right-4 top-4 rounded-full border border-white/30 bg-white/10 px-2 py-[3px] text-[8px] font-semibold leading-none text-white/90 backdrop-blur-sm">
                {String(i + 1).padStart(2, "0")}
              </span> */}

              {/* Content */}
              <div
                className={`absolute inset-x-0 bottom-0 ${
                  s.big ? "p-5 lg:p-7" : "p-4 lg:p-5"
                }`}
              >
                <h3
                  className={`${serif.className} font-medium leading-tight text-white`}
                  style={{
                    fontSize: s.big
                      ? "clamp(26px, 3.4vw, 46px)"
                      : "clamp(17px, 1.6vw, 21px)",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  className={`mt-2 hidden leading-[1.55] text-white/80 ${
                    s.big
                      ? "max-w-[400px] text-[12px] lg:text-[13px]"
                      : "max-w-[320px] text-[11px]"
                  }`}
                >
                  {s.desc}
                </p>
                <span
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium lg:text-[11px]"
                  style={{ color: PRIMARY }}
                >
                  En savoir plus
                  <ArrowRight
                    size={12}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
