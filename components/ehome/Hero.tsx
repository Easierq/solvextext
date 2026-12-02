//light mode

"use client";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Clock,
  Users,
  Check,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { useState } from "react";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  }),
};

const stats = [
  { key: "uptime", value: "99.9%", defaultLabel: "Uptime", icon: Clock },
  {
    key: "speed",
    value: "50%",
    defaultLabel: "Faster Check-In",
    icon: ShieldCheck,
  },
];

export function Hero() {
  const [showVideo, setShowVideo] = useState(false);
  const { t, i18n } = useTranslation();

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-blue-50 flex items-center pt-24 md:pt-32 pb-12 md:pb-16">
      {showVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-10">
          <div
            className="absolute inset-0 bg-white/70 backdrop-blur-xl"
            onClick={() => setShowVideo(false)}
          />
          <div className="relative w-full max-w-6xl aspect-square md:aspect-video bg-black border border-white/10 shadow-2xl animate-in zoom-in-95 duration-300 overflow-hidden">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-6 right-6 z-10 text-white hover:text-blue-500 transition-colors"
            >
              <X className="size-8" />
            </button>

            {/* Actual Video Iframe */}
            <iframe
              src="https://www.youtube.com/embed/HTmKIq6hy44?autoplay=1&rel=0&modestbranding=1"
              title="Oasis visit management."
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

            {/* Video Meta Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent pointer-events-none">
              <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">
                {i18n?.exists?.("landing.hero.videoStatus")
                  ? t("landing.hero.videoStatus")
                  : "Now Playing"}
              </p>
              <p className="text-sm font-black text-white uppercase italic tracking-widest">
                {i18n?.exists?.("landing.hero.videoTitle")
                  ? t("landing.hero.videoTitle")
                  : "Oasis visit management Demo."}
              </p>
            </div>
          </div>
        </div>
      )}
      {/* ── Background soft blur orbs ── */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-blue-200/50 blur-[120px]" />
      <div className="absolute top-1/2 -right-32 w-[500px] h-[500px] rounded-full bg-indigo-100/60 blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-100/40 blur-[100px]" />

      {/* ── Subtle pattern grid (adjusted for light mode) ── */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f605_1px,transparent_1px),linear-gradient(to_bottom,#3b82f605_1px,transparent_1px)] bg-[size:56px_56px]" />

      <div className="relative z-10 container px-6 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ── Left: Content ── */}
          <div className="space-y-8">
            {/* Eyebrow badge */}
            <motion.div
              variants={fadeUp}
              initial="initial"
              animate="animate"
              custom={0}
            >
              <span className="hidden items-center gap-2 px-4 py-2 rounded-full bg-blue-100 border border-blue-200 text-slate-700 md:text-blue-700 text-xs md:text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
                {i18n?.exists?.("landing.hero.eyebrow")
                  ? t("landing.hero.eyebrow")
                  : "Visitor Management for Modern Schools"}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              initial="initial"
              animate="animate"
              custom={1}
              className="text-4xl md:text-6xl lg:text-7xl font-bold md:font-black tracking-tight leading-[1.1] text-slate-900"
            >
              {i18n?.exists?.("landing.hero.title") ? (
                t("landing.hero.title")
              ) : (
                <>
                  Secure Every <br />
                  <span className="text-blue-600">Visitor,</span>
                  <br /> Effortlessly.
                </>
              )}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              initial="initial"
              animate="animate"
              custom={2}
              className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg"
            >
              {i18n?.exists?.("landing.hero.subtitle")
                ? t("landing.hero.subtitle")
                : "OASIS transforms school front desks with a self-service kiosk, instant badge printing, real-time tracking, and emergency reporting — all in one platform."}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="initial"
              animate="animate"
              custom={3}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/kiosk/welcome">
                <Button
                  size="lg"
                  className="group w-full sm:w-auto h-14 px-8 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-lg shadow-blue-600/20 transition-all"
                >
                  {i18n?.exists?.("landing.hero.ctaPrimary")
                    ? t("landing.hero.ctaPrimary")
                    : "Start Free Trial"}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

              <Button
                size="lg"
                variant="outline"
                className="group w-full sm:w-auto h-14 px-8 rounded-2xl border-slate-200 bg-white text-slate-900 hover:bg-slate-50 hover:border-slate-300 font-semibold text-base transition-all"
                onClick={() => setShowVideo(true)}
              >
                <div className="mr-2 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-slate-200 transition-colors">
                  <Play className="w-3.5 h-3.5 fill-slate-900 text-slate-900 ml-0.5" />
                </div>
                {i18n?.exists?.("landing.hero.ctaSecondary")
                  ? t("landing.hero.ctaSecondary")
                  : "Watch Demo"}
              </Button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              initial="initial"
              animate="animate"
              custom={4}
              className="hidden sm:flex flex-wrap items-center gap-6 pt-2"
            >
              {/* {stats.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="flex items-center">
                    {i > 0 && <div className="w-px h-10 bg-slate-200" />}
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xl font-black text-slate-900 leading-none">
                          {s.value}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {s.label}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })} */}
              {stats.map((s, i) => {
                const Icon = s.icon;
                const labelPath = `landing.hero.stats.${s.key}`;
                return (
                  <div key={i} className="flex items-center">
                    {i > 0 && <div className="w-px h-10 bg-slate-200" />}
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xl font-black text-slate-900 leading-none">
                          {s.value}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {i18n?.exists?.(labelPath)
                            ? t(labelPath)
                            : s.defaultLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* ── Right: Visual panel ── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.3,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white bg-white shadow-[0_40px_100px_rgba(15,23,42,0.1)] p-3">
              <div className="rounded-[2rem] overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop&q=80"
                  alt="School visitor check-in reception"
                  className="w-full aspect-square md:aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              </div>

              {/* Bottom label */}
              <div className="p-4 md:p-6 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400">
                      {i18n?.exists?.("landing.hero.previewBadge")
                        ? t("landing.hero.previewBadge")
                        : "Live Preview"}
                    </p>
                  </div>
                  {/* <p className="text-blue-600 font-medium text-lg tracking-tight">
                    {i18n?.exists?.("landing.hero.previewTitle") ? (
                      t("landing.hero.previewTitle")
                    ) : (
                      <>
                        Oasis Kiosk —{" "}
                        <em className="not-italic text-blue-600">up close.</em>
                      </>
                    )}
                  </p> */}
                </div>

                {/* Arrow chip */}
                {/* <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-md shadow-blue-600/30 shrink-0">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 7l-10 10M17 7H7m10 0v10"
                    />
                  </svg>
                </div> */}
              </div>
            </div>

            {/* Floating check-in card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute left-4 -top-6 md:-left-6 bg-blue-100 border-2 border-dashed border-blue-300 rounded-2xl p-4 shadow-xl flex items-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-lg">
                <Check className="text-white w-5 h-5" strokeWidth={3} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {i18n?.exists?.("landing.hero.badgeCheckIn")
                    ? t("landing.hero.badgeCheckIn")
                    : "Visitor Check In"}
                </p>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                  {i18n?.exists?.("landing.hero.badgeVerified")
                    ? t("landing.hero.badgeVerified")
                    : "Verified Secure"}
                </p>
              </div>
            </motion.div>

            {/* Floating badge card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="hidden md:block absolute -bottom-8 sm:-bottom-6 right-4 sm:-right-6 bg-white border border-blue-100 rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {i18n?.exists?.("landing.hero.badgeLive")
                    ? t("landing.hero.badgeLive")
                    : "Live Activity"}
                </p>
              </div>
              <p className="text-xl md:text-3xl font-black text-slate-900">
                24/7
              </p>
              <p className="text-xs text-slate-500">
                {i18n?.exists?.("landing.hero.badgeDesc")
                  ? t("landing.hero.badgeDesc")
                  : "Visitors on campus today"}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
