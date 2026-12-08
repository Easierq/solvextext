"use client";

import React, { useState } from "react";
import { Inter, Playfair_Display } from "next/font/google";

const serif = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const sans = Inter({ subsets: ["latin"] });

const PRIMARY = "#d1ff74";
const NAVY = "#000000";

type Project = {
  id: string;
  title: string;
  place: string;
  before: string; // put images in /public/projects
  after: string;
};

const projects: Project[] = [
  {
    id: "01",
    title: "Recâblage complet d’une maison",
    place: "Zaventem · Printemps 2023",
    before:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796745165/eportfolio/odqbrmlynupaulmxxeue.jpg",
    after:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740403/eportfolio/pvxsccnlbmpgcqv95hqu.png",
  },
  {
    id: "02",
    title: "Modernisation de l’éclairage LED",
    place: "Bruxelles · Automne 2024",
    before:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796745188/eportfolio/mvz26vcpyfvwhlskmw1i.jpg",
    after:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740520/eportfolio/xnhh6dydvrsndnjeps7w.jpg",
  },
  {
    id: "03",
    title: "Mise en conformité du tableau électrique",
    place: "Bruxelles · Printemps 2021",
    before:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796745229/eportfolio/rsqh1rsmwxos7eddhj1x.jpg",
    after:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740433/eportfolio/uu2g34oeh2bkkud0zdou.png",
  },
  {
    id: "04",
    title: "Installation d’une borne de recharge",
    place: "Uccle · Printemps 2026",
    before:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796745270/eportfolio/ttkogqp41aehacovcw5j.jpg",
    after:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740489/eportfolio/jnj05bjoxg3jaghlbijt.jpg",
  },
];

function Compare({ project }: { project: Project }) {
  const [pos, setPos] = useState(50);

  return (
    <div
      className="relative aspect-[1.45/1] w-full select-none overflow-hidden rounded-[22px] bg-slate-300"
      // style={{ boxShadow: "0 22px 44px -14px rgba(23,37,84,0.35)" }}
    >
      {/* After (base) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.after}
        alt={`${project.title} – après`}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />

      {/* Before (clipped) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.before}
        alt={`${project.title} – avant`}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        draggable={false}
      />

      {/* Labels */}
      <span className="absolute left-3 top-3 rounded-full px-3 py-1.5 text-[8px] font-bold uppercase leading-none tracking-wider text-white bg-black">
        Avant
      </span>
      <span className="absolute right-3 top-3 rounded-full px-3 py-1.5 text-[8px] font-bold uppercase leading-none tracking-wider bg-brand text-black">
        Après
      </span>

      {/* Divider + handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-white"
        style={{ left: `${pos}%` }}
      >
        <span
          className="absolute left-1/2 top-1/2 flex h-[30px] w-[30px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#faf7ef] shadow-lg"
          style={{
            boxShadow: `0 0 0 3px ${PRIMARY}66, 0 6px 16px rgba(0,0,0,0.25)`,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={NAVY}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M8 7 3 12l5 5M16 7l5 5-5 5M3 12h18" />
          </svg>
        </span>
      </div>

      {/* Drag / keyboard control */}
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Comparer avant et après : ${project.title}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        style={{ touchAction: "pan-y" }}
      />
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section
      className={`${sans.className} w-full bg-white py-10 pt-8 md:py-16`}
      // style={{
      //   padding: "clamp(18px, 3.4vw, 56px) clamp(14px, 4.6vw, 80px)",
      // }}
    >
      <div className="w-full container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-10">
          {/* <h2
            className={`${serif.className} font-medium leading-[1.1] text-black`}
            style={{ fontSize: "clamp(28px, 3.8vw, 54px)", color: NAVY }}
          > */}
          <h2 className="max-w-2xl text-balance text-start text-4xl font-medium text-slate-900 md:text-5xl">
            La preuve en images.
          </h2>
          <p className="max-w-[300px] text-[14px] leading-[1.7] md:mt-2 md:max-w-[280px] lg:text-[13px] text-black">
            Réalisations récentes.
            <strong style={{ color: NAVY }}> Faites glisser le curseur</strong>
            pour comparer.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:mt-12 md:grid-cols-2 lg:gap-x-10">
          {projects.map((p) => (
            <article key={p.id}>
              {/* <div className="mb-3 flex items-center justify-between">
                <span
                  className="rounded-full border px-3.5 py-1.5 text-[9px] font-semibold leading-none"
                  style={{ borderColor: "rgba(23,37,84,0.18)", color: NAVY }}
                >
                  Project {p.id}
                </span>
                <span className="text-[9px] text-slate-500">{p.place}</span>
              </div> */}

              <Compare project={p} />

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3
                    className={`text-[16px] font-medium lg:text-[18px]`}
                    style={{ color: NAVY }}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-slate-500">{p.place}</p>
                </div>
                <span
                  className="shrink-0 rounded-full border bg-white/60 px-3.5 py-1.5 text-[9px] font-semibold leading-none"
                  style={{ borderColor: "rgba(23,37,84,0.18)", color: NAVY }}
                >
                  Glisser pour comparer
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
