"use client";

import { SITE_NAME } from "@/lib/constants";
import React from "react";

const ADDRESS = "4000 Liège, Belgique";
const PHONE = "+32491735603";
const WHATSAPP = "https://wa.me/32491735603";
const LAT = 50.643997;
const LNG = 5.571627;
const DELTA = 0.0035;

const bbox = [
  LNG - DELTA * 1.6,
  LAT - DELTA,
  LNG + DELTA * 1.6,
  LAT + DELTA,
].join(",");
const MAP_SRC = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
  bbox
)}&layer=mapnik`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  ADDRESS
)}`;
const GOOGLE_MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS
)}`;
const LIVE_MAP = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LNG}#map=18/${LAT}/${LNG}`;

const icon = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const PinIcon = ({ size = 18 }: { size?: number }) => (
  <svg {...icon} width={size} height={size}>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ClockIcon = () => (
  <svg {...icon}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 6.5V12l3.5 2" />
  </svg>
);

const PhoneIcon = () => (
  <svg {...icon}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

const ChatIcon = () => (
  <svg {...icon} width={16} height={16}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
);

const ExternalIcon = () => (
  <svg {...icon} width={16} height={16}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <path d="M15 3h6v6M10 14 21 3" />
  </svg>
);

const btn =
  "inline-flex h-[34px] items-center justify-center gap-2 rounded-full px-4 text-[11px] font-bold leading-none transition-transform hover:-translate-y-0.5 md:h-[42px] md:px-5 md:text-[13px]";

export default function VisitUs() {
  return (
    <section
      className="w-full bg-white text-neutral-900"
      style={{ padding: 0 }}
    >
      <div className="mx-auto container px-6 py-10 md:py-16">
        <div
          className="grid w-full items-center gap-8 md:grid-cols-[1fr_505px] md:gap-10"
          // style={{ padding: "24px 8px" }}
        >
          {/* Info */}
          <div className="">
            <h2 className="text-[20px] font-semibold leading-tight tracking-tight text-black md:text-[32px]">
              Nous rendre visite
            </h2>

            <ul className="mt-5 space-y-4 text-[12px] leading-[18px] md:mt-8 md:space-y-5 md:text-[14px] md:leading-[20px]">
              <li className="flex items-start gap-3">
                <span className="mt-px text-black">
                  <PinIcon />
                </span>
                <div>
                  <p className="text-neutral-900">{ADDRESS}</p>
                  <p className="text-neutral-500">
                    Entre Liège et ses environs
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-px text-black">
                  <ClockIcon />
                </span>
                <div>
                  <p className="flex gap-4">
                    <span>Du lundi au vendredi</span>
                    <span>8h00 – 21h00</span>
                  </p>
                  <p className="flex gap-4">
                    <span>Samedi, dimanche</span>
                    <span>11h00 – 21h00</span>
                  </p>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <span className="text-black">
                  <PhoneIcon />
                </span>
                <a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={DIRECTIONS}
                target="_blank"
                rel="noreferrer"
                className={`${btn} bg-black text-white`}
              >
                <PinIcon size={14} />
                Itinéraire
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className={`${btn} bg-brand text-black`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.97L.05 24l6.25-1.64a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.42ZM12.08 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.44 4.43-9.87 9.87-9.87 2.63 0 5.11 1.03 6.97 2.89a9.8 9.8 0 0 1 2.89 6.98c0 5.44-4.43 9.87-9.87 9.87Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.3 1.27.48 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                Écrivez-nous sur WhatsApp
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="w-full">
            <div className="relative h-[224px] w-full overflow-hidden rounded-[22px] bg-neutral-200 md:h-[297px]">
              <iframe
                title="Localisation de iConnectStore"
                src={MAP_SRC}
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full border-0 grayscale-[0.2]"
              />

              {/* Marker */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
                <div className="relative flex items-center">
                  <svg width="26" height="34" viewBox="0 0 26 34" aria-hidden>
                    <path
                      d="M13 1C6.4 1 1 6.2 1 12.7 1 21 13 33 13 33s12-12 12-20.3C25 6.2 19.6 1 13 1Z"
                      fill="#d1ff74"
                      stroke="#111"
                      strokeWidth="1.6"
                    />
                    <circle cx="13" cy="12.5" r="4.2" fill="#111" />
                  </svg>
                  <span className="absolute left-[30px] top-0 whitespace-nowrap rounded-full bg-neutral-900 px-3 py-1.5 text-[12px] font-bold leading-none text-white">
                    {SITE_NAME}
                  </span>
                </div>
              </div>

              {/* Attribution */}
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-2 right-2 rounded-md bg-white/90 px-2 py-1 text-[10px] leading-none text-neutral-600"
              >
                © Contributeurs d’<span className="underline">OpenStreetMap</span>
              </a>
            </div>

            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={GOOGLE_MAPS}
                target="_blank"
                rel="noreferrer"
                className={`${btn} bg-black text-white`}
              >
                <ExternalIcon />
                Ouvrir dans Google Maps
              </a>
              <a
                href={LIVE_MAP}
                target="_blank"
                rel="noreferrer"
                className={`${btn} border border-neutral-200 bg-white text-black`}
              >
                <PinIcon size={14} />
                Voir la carte interactive
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
