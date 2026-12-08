"use client";

import React from "react";

type Service = {
  title: string;
  desc: string;
  cta: string;
  href: string;
  icon: React.ReactNode;
};

const svg = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const services: Service[] = [
  {
    title: "SIM cards and top-ups",
    desc: "Lycamobile and Orange, activated on the spot. Bring an ID for a new SIM.",
    cta: "SIM from € 5",
    href: "#",
    icon: (
      <svg {...svg}>
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
        <path d="M11 18.5h2" />
      </svg>
    ),
  },
  {
    title: "DHL parcels",
    desc: "Send and drop off DHL parcels. Fill in the details online, we weigh it at the counter.",
    cta: "Start a parcel",
    href: "#",
    icon: (
      <svg {...svg}>
        <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
        <path d="m3 8 9 5 9-5M12 13v8" />
      </svg>
    ),
  },
  {
    title: "Luggage storage",
    desc: "Leave your bags safely in central Brussels and explore.",
    cta: "Book storage",
    href: "#",
    icon: (
      <svg {...svg}>
        <rect x="6" y="6" width="12" height="14" rx="2.5" />
        <path d="M9.5 6V3.5h5V6M10 10v6M14 10v6M9 20v1.5M15 20v1.5" />
      </svg>
    ),
  },
  {
    title: "Phone repairs",
    desc: "Screens, batteries, charging ports and cameras. Send your model and a photo for a quote.",
    cta: "Book a repair",
    href: "#",
    icon: (
      <svg {...svg}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8Z" />
      </svg>
    ),
  },
  {
    title: "Money transfer",
    desc: "Send money abroad with RIA at the counter. Bring an ID.",
    cta: "Opening hours",
    href: "#",
    icon: (
      <svg {...svg}>
        <path d="M21.5 2.5 11 13M21.5 2.5 15 21.5l-4-8.5-8.5-4 19-6.5Z" />
      </svg>
    ),
  },
  {
    title: "Scanning",
    desc: "Scan documents and photos at the counter.",
    cta: "Ask at the counter",
    href: "#",
    icon: (
      <svg {...svg}>
        <path d="M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-12l-5-5Z" />
        <path d="M14 2.5v5h5M9 13h6M9 17h6" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      className="bg-white"
      style={{ padding: "clamp(7px, 1.8vw, 22px)" }}
    >
      <div
        className="w-full bg-[#111111] text-white"
        style={{
          borderRadius: "clamp(24px, 2.6vw, 32px)",
          padding: "clamp(16px, 5.9vw, 72px)",
        }}
      >
        <h2 className="text-[24px] font-bold leading-tight tracking-tight md:text-[32px]">
          At the counter
        </h2>
        <p className="mt-3 text-[13px] text-[#b4b8c4] md:mt-4 md:text-[15px]">
          Walk in, or message us first.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-[14px] md:mt-9 md:grid-cols-2 lg:grid-cols-3 lg:gap-[14px]">
          {services.map((s) => (
            <div
              key={s.title}
              className="flex flex-col rounded-[22px] bg-[#1b1c20] p-5 md:min-h-[160px]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[7px] bg-yellow-300 text-[#111] md:h-[34px] md:w-[34px] md:rounded-[9px]">
                  <span className="scale-[0.72] md:scale-100">{s.icon}</span>
                </span>
                <h3 className="text-[14px] font-bold leading-tight md:text-[16px]">
                  {s.title}
                </h3>
              </div>

              <p className="mt-4 text-[11px] leading-[19px] text-[#b4b8c4] md:text-[12.5px]">
                {s.desc}
              </p>

              <a
                href={s.href}
                className="mt-auto pt-4 text-[11px] font-bold text-yellow-300 hover:underline md:text-[12px]"
              >
                {s.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
