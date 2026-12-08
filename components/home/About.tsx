"use client";

import React from "react";
import { Playfair_Display, Inter } from "next/font/google";

const serif = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const sans = Inter({ subsets: ["latin"] });

// Replace with your own photo (put it in /public)
const PHOTO =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740316/eportfolio/okkafcbwcfepreo79rht.jpg";

const PhoneIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

const FIRST_NAME = "Nom";
const LAST_NAME = "Prénom";
const ROLE = "Électricien"; // occupation
const DETAILS = ["Zaventem", "Depuis 2021", "Bruxelles et toute la Belgique"];

export default function About() {
  return (
    <section
      className={`${sans.className} w-full bg-white py-10 md:py-16`}
      // style={{
      //   padding: "clamp(18px, 5vw, 80px) clamp(18px, 4.7vw, 80px)",
      // }}
    >
      <div className="container mx-auto px-6">
        <h2 className="max-w-2xl text-balance text-start md:text-center text-4xl font-medium mx-auto text-slate-900 md:text-5xl">
          À propos de nous
        </h2>
        <div className="mt-6 max-w-md text-balance text-start md:text-center md:mx-auto text-slate-600">
          Une entreprise familiale à qui vous pouvez confier votre maison et votre sécurité
        </div>
        <div className="mt-8 md:mt-12 grid w-full grid-cols-1 items-start gap-y-8 md:grid-cols-[1.15fr_auto_1fr] md:items-center md:gap-x-[clamp(24px,5vw,90px)]">
          {/* Contact details */}
          <div>
            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] lg:text-[10px] text-slate-500">
              {ROLE}
            </span>

            <h2
              className={`${serif.className} mt-4 font-medium leading-[1.05] md:mt-6 text-slate-900`}
              style={{
                fontSize: "clamp(34px, 5vw, 72px)",
              }}
            >
              <span className="bg-brand px-1">{FIRST_NAME}</span>
            </h2>
            <h2
              className={`${serif.className} mt-1 font-medium leading-[1.05] md:mt-6 text-slate-900`}
              style={{
                fontSize: "clamp(34px, 5vw, 72px)",
              }}
            >
              {LAST_NAME}
            </h2>

            <p className="mt-4 text-[9px] font-medium uppercase text-slate-600 tracking-[0.16em] md:mt-6 lg:text-[10px]">
              {DETAILS.join("  ·  ")}
            </p>
          </div>

          {/* Photo */}
          <div className="relative mx-auto w-[min(62vw,270px)] md:w-[clamp(200px,26vw,360px)]">
            <div
              className="aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-neutral-300"
              style={{ boxShadow: "0 24px 50px -12px rgba(40,30,10,0.35)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PHOTO}
                alt="Loïc Meulders, électricien à Zaventem"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div className="space-y-4 text-[14px] text-black leading-[1.75] md:max-w-[220px] md:space-y-5 lg:max-w-[300px] lg:text-[14px]">
            <p>
              Nom Prénom, <em>électricien</em> à Zaventem depuis cinq ans. Je
              m’occupe de tout, des dépannages et rénovations aux installations
              intelligentes, dans la région de Bruxelles et dans toute la Belgique.
            </p>
            <p>
              Ma conviction : un travail électrique sûr et conforme repose sur le
              soin. Pas de raccourcis, pas de promesses impossibles, pas de mauvaise
              surprise sur la facture.
            </p>
            <p>Chaque chantier est traité comme s’il s’agissait de ma propre maison.</p>

            <a
              href="tel:+32491735603"
              className="bg-brand inline-flex items-center py-2 px-4 rounded-full text-slate-900 gap-2 border-b pb-1.5 text-[12px] font-semibold lg:text-[13px]"
            >
              <PhoneIcon />
              Appeler Nom
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
