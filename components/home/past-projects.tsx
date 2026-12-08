"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

// Put your project photos in /public
const b1 =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740489/eportfolio/jnj05bjoxg3jaghlbijt.jpg";
const b2 =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740503/eportfolio/rkvzfjoujumw75octzqq.jpg";
const b4 =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740472/eportfolio/kb6myundx8ayzgijlrmq.png";
const s1 =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739991/eportfolio/jhkqn3q7rw11yrlvxjmt.jpg";
const s2 =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740019/eportfolio/adates0d3utugaibxyrj.png";
const s3 =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740060/eportfolio/mevrfzujyypwf22doydc.png";
const s4 =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740090/eportfolio/skcjn0q8iv4hl8tcidgm.png";
const s5 =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740116/eportfolio/k7vp39s9ieml9bvxzkri.png";
const s6 =
  "https://res.cloudinary.com/isiaqofficial/image/upload/v1796740228/eportfolio/uondzkvcowy621hdnuii.png";
const PRIMARY = "#d1ff74"; // project primary

type Project = { img: string; title: string; href?: string };

// A column is either one big card or two stacked small cards
type Column =
  | { type: "big"; project: Project }
  | { type: "small"; projects: [Project, Project] };

const columns: Column[] = [
  {
    type: "big",
    project: { img: b1, title: "Rénovation électrique", href: "#" },
  },
  {
    type: "small",
    projects: [
      { img: s1, title: "Nouvelles installations électriques", href: "#" },
      { img: s2, title: "Dépannages d’urgence 24h/24, 7j/7", href: "#" },
    ],
  },
  {
    type: "big",
    project: { img: b2, title: "Domotique et bâtiments intelligents", href: "#" },
  },
  {
    type: "small",
    projects: [
      { img: s3, title: "Réparation de bornes de recharge", href: "#" },
      { img: s4, title: "Mise en conformité électrique", href: "#" },
    ],
  },
  {
    type: "big",
    project: { img: b4, title: "Éclairage intérieur, extérieur et LED", href: "#" },
  },
  {
    type: "small",
    projects: [
      { img: s5, title: "Caméras de vidéosurveillance", href: "#" },
      { img: s6, title: "Systèmes d’interphone vidéo", href: "#" },
    ],
  },
];

function ProjectCard({
  project,
  size,
}: {
  project: Project;
  size: "big" | "small";
}) {
  const height =
    size === "big" ? "h-[320px] sm:h-[400px]" : "h-[154px] sm:h-[192px]";
  // const height =
  //   size === "big" ? "h-[300px] sm:h-[400px]" : "h-[146px] sm:h-[192px]";

  return (
    <div
      className={`relative flex min-w-[220px] w-[220px] flex-col justify-between overflow-hidden rounded-[10px] bg-cover bg-blue-950 sm:min-w-[280px] sm:w-[280px] ${height}`}
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${project.img})`,
      }}
    >
      <h2 className="absolute left-4 right-4 top-4 text-sm font-medium leading-tight text-white sm:text-base">
        {project.title}
      </h2>
      {/* <Button
        variant="default"
        size="sm"
        className="absolute bottom-4 left-4"
        asChild
      >
        <a href={project.href ?? "#"}>
          <span>View Project</span>
        </a>
      </Button> */}
      <button className="bg-brand px-3 py-2 rounded-full absolute bottom-4 left-4 group inline-flex items-center gap-3 text-sm font-medium">
        Voir le projet
        <span className="flex items-center justify-center rounded-full bg-primary text-slate-900 transition-transform group-hover:translate-x-1">
          <ChevronRight size={16} />
        </span>
      </button>
    </div>
  );
}

export default function PastProjects() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scrollAmount = 300; // roughly one card width + gap

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    el?.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);

    return () => {
      el?.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  return (
    <section className="bg-white py-10 md:py-16">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-4xl font-medium text-slate-900 mx-auto md:text-5xl">
              Nos réalisations précédentes
            </h2>
            <p className="mt-2 max-w-xl text-slate-600">
              Un aperçu de notre travail, des rénovations et installations
              intelligentes aux systèmes d’éclairage et de sécurité.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 self-start text-[14px] tracking-[-0.01em] md:self-auto"
          >
            <span className="border-b border-[#111] pb-0.5">
              Voir tous les projets
            </span>
            <span
              aria-hidden="true"
              className="flex h-[30px] w-[46px] items-center justify-center rounded-full transition-transform duration-500 group-hover:translate-x-1"
              style={{ background: PRIMARY }}
            >
              <svg viewBox="0 0 40 20" fill="none" className="h-3.5 w-6">
                <path
                  d="M2 10H35M27 2L35 10L27 18"
                  stroke="#111"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-2 overflow-hidden overflow-x-scroll scroll-smooth hidden-scrollbar sm:gap-4"
          >
            {columns.map((col, i) =>
              col.type === "big" ? (
                <ProjectCard key={i} project={col.project} size="big" />
              ) : (
                <div key={i} className="flex flex-col gap-2 sm:gap-4">
                  <ProjectCard project={col.projects[0]} size="small" />
                  <ProjectCard project={col.projects[1]} size="small" />
                </div>
              )
            )}
          </div>

          {/* Chevron Buttons */}
          <button
            type="button"
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
            aria-label="Défiler vers la gauche"
            className="absolute left-0 top-1/2 z-10 -translate-x-4 -translate-y-1/2 rounded-full bg-white p-3 shadow-lg transition-all hover:bg-yellow-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronLeft className="h-6 w-6 text-black" />
          </button>

          <button
            type="button"
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
            aria-label="Défiler vers la droite"
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-4 rounded-full bg-white p-3 shadow-lg transition-all hover:bg-yellow-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronRight className="h-6 w-6 text-black" />
          </button>
        </div>
      </div>
    </section>
  );
}
