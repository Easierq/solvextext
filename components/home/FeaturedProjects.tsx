"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const PRIMARY = "#d1ff74"; // project primary

/* ----------------------------- Card ----------------------------- */

type EditorialCardProps = {
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href?: string;
  className?: string;
  delay?: number; // reveal delay in ms
};

export function FeaturedCard({
  category,
  title,
  description,
  image,
  imageAlt,
  href = "#",
  className = "",
  delay = 0,
}: EditorialCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = cardRef.current;
    if (!element) return;

    // Reveal the card once it enters the viewport.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={[
        "group w-full bg-white text-[#111111]",
        "transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      ].join(" ")}
    >
      <Link
        href={href}
        aria-label={`${title}: ${description}`}
        className="block outline-none"
      >
        {/* Image: bottom-right corner rounds on hover */}
        <div
          className={[
            "relative aspect-[1.62/1] w-full overflow-hidden bg-neutral-200",
            "rounded-br-[56px] lg:rounded-br-none",
            "transition-[border-radius] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "lg:group-hover:rounded-r-[56px] lg:group-focus-within:rounded-br-[120px]",
            // "lg:group-hover:rounded-br-[120px] lg:group-focus-within:rounded-br-[120px]",
          ].join(" ")}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045] motion-reduce:transition-none"
          />
        </div>

        {/* Text panel */}
        <div className="px-0 pb-12 pt-6 lg:px-[3%]">
          {/* <p className="mb-6 text-[13px] leading-tight tracking-[-0.01em]">
            {category}
          </p> */}

          <div className="mb-4 flex items-center">
            {/* Arrow pill: always visible on touch sizes, slides in on hover (lg) */}
            <span
              aria-hidden="true"
              className={[
                "flex h-[34px] shrink-0 items-center justify-center overflow-hidden rounded-full",
                "w-[56px] mr-4 opacity-100",
                "lg:w-0 lg:mr-0 lg:opacity-0",
                "lg:group-hover:w-[64px] lg:group-hover:mr-4 lg:group-hover:opacity-100",
                "lg:group-focus-within:w-[64px] lg:group-focus-within:mr-4 lg:group-focus-within:opacity-100",
                "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              ].join(" ")}
              style={{ background: PRIMARY }}
            >
              <svg viewBox="0 0 40 20" fill="none" className="h-4 w-7 shrink-0">
                <path
                  d="M2 10H35M27 2L35 10L27 18"
                  stroke="#111"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <h3 className="text-[clamp(1.35rem,1.9vw,1.75rem)] font-normal leading-[1.1] tracking-[-0.03em]">
              {title}
            </h3>
          </div>

          <p className="max-w-[28rem] text-[14px] leading-[1.45] tracking-[-0.01em] text-neutral-500 transition-colors duration-500 lg:text-neutral-400 lg:group-hover:text-[#111111] lg:group-focus-within:text-[#111111]">
            {description}
          </p>
        </div>
      </Link>
    </article>
  );
}

/* --------------------------- Section ---------------------------- */

const projects = [
  {
    category: "Rénovation résidentielle",
    title: "Une maison de ville des années 1930, entièrement recâblée",
    description:
      "Remplacement complet du câblage et nouveau tableau électrique, mis aux normes actuelles.",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796747069/eportfolio/fesgn1md9dnw4xmlvsvt.jpg",
    imageAlt: "Intérieur d’une maison de ville recâblée",
    href: "/projects/townhouse-rewiring",
  },
  {
    category: "Bâtiment intelligent",
    title: "Une villa connectée, pilotée depuis une seule application",
    description:
      "Éclairage, chauffage, volets et caméras fonctionnent ensemble, en toute simplicité.",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796747117/eportfolio/obq7djbspy9vddl7x1cm.jpg",
    imageAlt: "Installation domotique",
    href: "/projects/smart-villa",
  },
  {
    category: "Recharge de véhicules électriques",
    title: "Bornes de recharge pour un parking de bureaux",
    description:
      "Huit bornes de recharge installées, testées et prêtes pour un usage quotidien.",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796747175/eportfolio/tlnirt8o1quuquaax01p.jpg",
    imageAlt: "Bornes de recharge pour véhicules électriques dans un parking",
    href: "/projects/ev-car-park",
  },
];

export default function FeaturedProjects() {
  return (
    <section
      className="w-full bg-white text-[#111111] py-10 md:py-16"
      // style={{ padding: "clamp(40px, 6vw, 96px) clamp(16px, 3vw, 48px)" }}
    >
      <div className="w-full container mx-auto px-6">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            {/* <h2 className="text-[clamp(2.25rem,5.4vw,4.5rem)] font-normal leading-[1] tracking-[-0.045em]"> */}
            <h2 className="max-w-2xl text-balance text-start md:text-center text-4xl font-medium text-slate-900 mx-auto md:text-5xl">
              Projets à la une
            </h2>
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

        {/* Cards */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-3 md:gap-y-10 lg:grid-cols-3 lg:gap-x-8">
          {projects.map((p, i) => (
            <FeaturedCard key={p.title} {...p} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
