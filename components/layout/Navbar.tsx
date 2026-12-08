"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Menu,
  X,
  Instagram,
  Facebook,
  Youtube,
  Phone,
} from "lucide-react";
import { Logo, LogoWhite } from "./logo";
import { AnimatePresence, motion } from "framer-motion";

const eliteEase = [0.16, 1, 0.3, 1];

const menuVariants = {
  initial: { x: "100%" },
  animate: { x: 0, transition: { duration: 0.8, ease: eliteEase } },
  exit: { x: "100%", transition: { duration: 0.6, ease: eliteEase } },
};

// Single static image shown on the right side of the menu
const MENU_IMAGE =
  "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&h=1600&fit=crop";

const navLinks = [
  { name: "ACCUEIL", href: "/" },
  { name: "SERVICES", href: "/services" },
  { name: "PROJETS", href: "/projects" },
  { name: "À PROPOS", href: "/about" },
  { name: "CONTACT", href: "/contact" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenuLink, setActiveMenuLink] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  // Light (white) navbar when scrolled or when the white menu is open
  const isLight = scrolled || isMenuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav
        className={`flex fixed top-0 w-full z-[70] transition-all duration-500 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="container mx-auto px-6">
          {/* <div
            className={`flex justify-between items-center px-3 py-3 rounded-full transition-all duration-500 ${
              isLight ? "bg-white" : "bg-transparent"
            }`}
          > */}
          <div
            className={`flex justify-between items-center py-3 rounded-full transition-all duration-500 ${
              isLight ? "bg-white px-3" : "bg-transparent px-0"
            }`}
          >
            {/* Logo */}
            <div className="flex items-center space-x-10">
              {isLight ? <Logo /> : <LogoWhite />}
            </div>

            <div className="flex items-center space-x-2 md:space-x-5">
              <a
                href="tel:+32491735603"
                className={`hidden md:flex items-center gap-1 font-semibold transition-colors duration-500 ${
                  isLight ? "text-blue-950" : "text-white"
                }`}
              >
                <Phone className="w-5 h-5 mr-1" />
                +32491735603
              </a>

              {/* Divider */}
              <span
                className={`hidden md:block h-6 w-px transition-colors duration-500 ${
                  isLight ? "bg-blue-950/20" : "bg-white/30"
                }`}
              />

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Ouvrir ou fermer le menu"
                className={`px-3 py-1.5 rounded-full border transition-colors duration-500 ${
                  isLight
                    ? // ? "border-blue-950/20 text-blue-950"
                      "bg-slate-900 text-white"
                    : "border-white/30 text-white"
                }`}
              >
                {isMenuOpen ? (
                  <div className="flex gap-1 items-center justify-center">
                    <X className="w-5 h-5" />
                    <p className="text-sm font-semibold">FERMER</p>
                  </div>
                ) : (
                  <div className="flex gap-1 items-center justify-center">
                    <Menu className="w-5 h-5" />
                    <p className="text-sm font-semibold">MENU</p>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-white lg:grid lg:grid-cols-12"
          >
            {/* Left: links panel (scrolls vertically if links overflow) */}
            <div className="flex min-h-0 flex-1 flex-col gap-8 px-10 pb-4 pt-32 md:p-10 md:pt-32 lg:col-span-7">
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain hidden-scrollbar pr-2">
                <div className="flex flex-col space-y-4 md:space-y-5">
                  {navLinks.map((link, idx) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onMouseEnter={() => setActiveMenuLink(idx)}
                      onClick={() => setIsMenuOpen(false)}
                      className="group block w-full overflow-hidden border-b border-blue-950/15 pb-4 text-left transition-colors hover:border-brand"
                    >
                      <div className="flex items-baseline justify-between">
                        <h2 className="text-3xl font-black tracking-tighter text-blue-950 transition-transform duration-500 group-hover:translate-x-4 md:text-4xl">
                          {link.name}
                          {activeMenuLink === idx && (
                            <span className="ml-2 text-brand">.</span>
                          )}
                        </h2>
                        <ArrowRight className="h-6 w-6 -translate-x-4 text-blue-950 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:h-8 md:w-8" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Emergency CTA */}
              <a
                href="tel:+32491735603"
                className="flex shrink-0 items-center justify-between gap-4 rounded-2xl bg-brand px-6 py-4 text-black transition-colors hover:bg-yellow-400"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest">
                    Électricien d’urgence 24h/24, 7j/7
                  </p>
                  <p className="text-xl font-black md:text-2xl">
                    +32 491 73 56 03
                  </p>
                </div>
                <Phone className="h-7 w-7" />
              </a>
            </div>

            {/* Right: single static image (desktop) */}
            <div className="relative hidden border-l border-slate-200 bg-white p-6 pt-32 lg:col-span-5 lg:block">
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
                <Image
                  src={MENU_IMAGE}
                  alt="Électricien au travail"
                  fill
                  sizes="(max-width: 1024px) 0px, 40vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-blue-950/10 to-transparent" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
