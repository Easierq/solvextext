"use client";

import { SITE_NAME } from "@/lib/constants";
import React, { useState } from "react";
import { Logo, LogoWhite } from "./logo";

type FooterLink = { label: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

const columns: FooterColumn[] = [
  {
    title: "Services",
    links: [
      { label: "Travaux électriques généraux", href: "/" },
      { label: "Rénovation électrique", href: "/" },
      { label: "Nouvelles installations", href: "/" },
      { label: "Mise en conformité électrique", href: "/" },
      { label: "Dépannage et maintenance", href: "/" },
    ],
  },
  {
    title: "Maison connectée et sécurité",
    links: [
      { label: "Domotique", href: "/" },
      { label: "Éclairage et LED", href: "/" },
      { label: "Caméras de vidéosurveillance", href: "/" },
      { label: "Interphone vidéo", href: "/" },
      { label: "Systèmes audio", href: "/" },
      { label: "Réparation de bornes de recharge", href: "/" },
      { label: "Réparation de volets roulants", href: "/" },
    ],
  },
  {
    title: "Entreprise",
    links: [
      { label: "À propos", href: "/" },
      { label: "Projets", href: "/" },
      { label: "Blog", href: "/" },
      { label: "Contact", href: "/" },
    ],
  },
  {
    title: "Aide",
    links: [
      { label: "Urgence 24h/24, 7j/7", href: "tel:+3247735046" },
      { label: "Devis gratuit", href: "/contact" },
      { label: "Mentions légales", href: "/legal" },
      { label: "Confidentialité", href: "/privacy" },
    ],
  },
];

const languages = ["EN", "FR", "NL"] as const;

export function Footer() {
  const [lang, setLang] = useState<(typeof languages)[number]>("EN");

  return (
    <footer className="w-full border-t border-white/5 bg-[#0a0a0a] text-[13px] text-[#b4b8c4]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-9">
        {/* Top */}
        <div className="flex w-full flex-col gap-8 pb-14 pt-12 md:flex-row md:pb-12">
          {/* Brand */}
          <div className="md:flex-1">
            {/* <a href="/" className="inline-flex items-center text-white">
              <svg
                width="10"
                height="24"
                viewBox="0 0 10 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="mr-1"
                aria-hidden
              >
                <path d="M3 1v4M7 1v4M2 5h6v5a3 3 0 0 1-3 3 3 3 0 0 1-3-3V5ZM5 13v5a2 2 0 0 1-2 2" />
              </svg>
              <span className="text-[26px] font-medium leading-none tracking-tight">
                connect
              </span>
              <span className="mt-2 text-[14px] leading-none text-white/90">
                .store
              </span>
            </a> */}
            <LogoWhite />
            <p className="mt-5 text-sm text-[#c3c7d2]">
              Des travaux électriques sûrs et intelligents, de jour comme de
              nuit.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-10 md:ml-auto md:flex md:flex-none md:gap-x-[70px]">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-[13px] font-bold text-white">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-[11px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[#c3c7d2] transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex w-full flex-col gap-5 border-t border-white/[0.07] pt-6 pb-10 md:py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-[#b4b8c4]">
            © 2026 {SITE_NAME} · Rue des Poissonniers 14, 1000 Bruxelles
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language switch */}
            <div className="flex items-center">
              {languages.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-bold leading-none transition-colors ${
                    lang === l
                      ? "bg-brand text-blue-950"
                      : "text-[#b4b8c4] hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Livato */}
            {/* <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[11px] leading-none"
            >
              <span>Powered by</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden
              >
                <circle cx="8" cy="8" r="6.5" stroke="#fff" strokeWidth="1.4" />
                <path
                  d="M4.8 6.5h6.4M4.8 9.5h6.4"
                  stroke="#fff"
                  strokeWidth="1.4"
                />
              </svg>
              <span className="font-bold text-white">Livato</span>
            </a> */}

            {/* NexPOS */}
            {/* <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[11px] leading-none"
            >
              <span>POS by</span>
              <svg
                width="18"
                height="10"
                viewBox="0 0 18 10"
                fill="none"
                aria-hidden
              >
                <path
                  d="M9 5C7 1 3 1 3 5s4 4 6 0 6-4 6 0-4 4-6 0Z"
                  stroke="#f97316"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-bold text-white">
                Nex<span className="text-orange-500">POS</span>
              </span>
            </a>  */}
          </div>
        </div>
      </div>
    </footer>
  );
}
