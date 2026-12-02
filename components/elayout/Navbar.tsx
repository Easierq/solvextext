"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, School, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Logo, LogoWhite } from "./logo";
import { LanguageSelector } from "../uit/LanguageSelector";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { QuickAccessIcon } from "./icons";
import { useCurrentUser } from "@/hooks/useCurrentUser";

// const navLinks = [
//   { name: "Interface", href: "/kiosk/welcome" },
//   { name: "Pricing", href: "/pricing" },
//   { name: "Contact", href: "/contact" },
// ];

const navLinks = [
  { key: "interface", defaultName: "Interface", href: "/kiosk/welcome" },
  { key: "pricing", defaultName: "Pricing", href: "/pricing" },
  { key: "contact", defaultName: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();
  const { user, loading } = useCurrentUser();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("sidebar-open");
    } else {
      document.body.classList.remove("sidebar-open");
    }
    return () => document.body.classList.remove("sidebar-open");
  }, [isOpen]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  };

  // Shared logout confirmation dialog
  const LogoutDialog = ({ trigger }: { trigger: React.ReactNode }) => (
    <AlertDialog>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent className="z-[500]">
        <AlertDialogHeader>
          {/* <AlertDialogTitle>Log out of your account?</AlertDialogTitle> */}
          <AlertDialogTitle>
            {i18n?.exists?.("common.logoutConfirmTitle")
              ? t("common.logoutConfirmTitle")
              : "Log out of your account?"}
          </AlertDialogTitle>
          {/* <AlertDialogDescription>
            You will be redirected to the login page and will need to sign in
            again to access your account.
          </AlertDialogDescription> */}
          <AlertDialogDescription>
            {i18n?.exists?.("common.logoutConfirmDesc")
              ? t("common.logoutConfirmDesc")
              : "You will be redirected to the login page and will need to sign in again to access your account."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          {/* <AlertDialogCancel>Cancel</AlertDialogCancel> */}
          <AlertDialogCancel>
            {i18n?.exists?.("common.cancel") ? t("common.cancel") : "Cancel"}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            {i18n?.exists?.("common.logoutAction")
              ? t("common.logoutAction")
              : "Yes, log out"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );

  // Reusable auth button group for both navbars
  const AuthButtons = ({ isMobile = false }: { isMobile?: boolean }) => {
    if (loading) {
      return (
        <div className="flex gap-2">
          <div className="w-20 min-w-20 h-10 min-h-10 rounded-full bg-blue-100 animate-pulse" />
          <div className="w-24 min-w-28 h-10 min-h-10 rounded-full bg-white/80 animate-pulse" />
        </div>
      );
    }

    if (user) {
      return (
        <div className={cn("flex items-center", isMobile ? "gap-2" : "gap-3")}>
          {user.role === "ADMIN" && (
            <Link href="/admin">
              <Button
                variant="outline"
                className={cn(
                  "flex items-center gap-2 px-4 rounded-full border border-blue-500/40",
                  "bg-blue-500/10 text-blue-600 hover:bg-blue-500/20",
                  "font-semibold text-sm transition-all"
                )}
              >
                <School className="w-4 h-4" />
                {/* Admin Portal */}
                {i18n?.exists?.("admin.nav.portal")
                  ? t("admin.nav.portal")
                  : "Admin Portal"}
              </Button>
            </Link>
          )}

          <LogoutDialog
            trigger={
              <button
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-full",
                  "text-sm font-medium text-red-500 hover:text-red-600",
                  "border border-red-400 hover:border-red-500 hover:bg-red-50",
                  "transition-all"
                )}
              >
                <LogOut className="w-4 h-4" />
                {/* Logout */}
                {i18n?.exists?.("common.signOut")
                  ? t("common.signOut")
                  : "Logout"}
              </button>
            }
          />
        </div>
      );
    }

    // Guest state
    return (
      <div className="flex items-center gap-3">
        <Link href="/login">
          <Button
            variant="outline"
            className={cn(
              "w-auto px-6 text-white font-bold border-none bg-brand rounded-full"
            )}
          >
            {/* Login */}
            {i18n?.exists?.("landing.nav.login")
              ? t("landing.nav.login")
              : "Login"}
          </Button>
        </Link>
        <Link href="/register">
          <Button
            variant="outline"
            className={cn(
              "w-auto px-6 text-black hover:bg-zinc-200 bold rounded-full"
            )}
          >
            {/* Get Started */}
            {i18n?.exists?.("landing.nav.getStarted")
              ? t("landing.nav.getStarted")
              : "Get Started"}
          </Button>
        </Link>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Nav */}
      <nav
        className={`hidden md:flex fixed top-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? "py-4" : "py-8"
        }`}
      >
        <div className="container mx-auto px-6">
          <div
            className={`flex justify-between items-center backdrop-blur-xl bg-white/5 border border-white/10 px-5 py-3 rounded-full transition-all ${
              scrolled ? "shadow-2xl shadow-blue-500/10" : ""
            }`}
          >
            <div className="flex gap-3 sm:gap-5">
              <Logo />
              <LanguageSelector />
            </div>

            <div className="hidden lg:flex items-center gap-4">
              {/* {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-light tracking-[0.2em] text-zinc-900 hover:text-zinc-700 transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-blue-500 transition-all group-hover:w-full" />
                </Link>
              ))} */}

              {navLinks.map((link) => {
                const labelPath = `landing.nav.${link.key}`;
                return (
                  <Link key={link.key} href={link.href} className="...">
                    {i18n?.exists?.(labelPath)
                      ? t(labelPath)
                      : link.defaultName}
                  </Link>
                );
              })}

              <AuthButtons />
            </div>

            <button
              onClick={() => setIsOpen(true)}
              className="w-12 h-12 flex lg:hidden items-center justify-center bg-white/5 border border-slate-400 rounded-full text-slate-600 hover:bg-white/10 transition-all"
            >
              <QuickAccessIcon
                className={cn("h-6 w-6 mr-1 mb-1 cursor-pointer")}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <nav
        className={cn(
          "z-[100] h-16 w-full fixed md:hidden top-0",
          scrolled && "bg-white backdrop-blur-md bg-opacity-70"
        )}
      >
        <div className="flex h-full items-center justify-between max-w-7xl container mx-auto px-6">
          <div className="flex gap-3 sm:gap-5">
            <Logo />
            <LanguageSelector />
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="bg-white/5 border-none text-slate-600 hover:bg-white/10 transition-all"
          >
            <QuickAccessIcon
              className={cn("h-6 w-6 mr-1 mb-1 cursor-pointer")}
            />
          </button>
        </div>
      </nav>

      {/* Sidebar / Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            // className="fixed inset-0 z-[200] bg-blue-50 flex flex-col p-10 overflow-y-scroll hidden-scrollbar"
            className="fixed top-0 left-0 right-0 bottom-0 z-[200] bg-blue-50 flex flex-col p-10 overflow-y-scroll hidden-scrollbar"
          >
            <div className="flex justify-between items-center mb-16">
              <Logo />
              <button
                onClick={() => setIsOpen(false)}
                className="w-12 h-12 flex items-center justify-center border-2 border-blue-900 rounded-full text-blue-900"
              >
                <X />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => {
                const labelPath = `landing.nav.${link.key}`;
                return (
                  <motion.a
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={link.key}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-black tracking-tighter hover:italic hover:text-blue-500 transition-all text-blue-900"
                  >
                    {i18n?.exists?.(labelPath)
                      ? t(labelPath)
                      : link.defaultName}
                  </motion.a>
                );
              })}

              {/* Auth links in sidebar */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="flex flex-col gap-4 mt-4 border-t border-blue-200 pt-6 pb-6"
              >
                {loading ? (
                  <div className="w-32 h-8 bg-blue-200 rounded-full animate-pulse" />
                ) : user ? (
                  <>
                    {user.role === "ADMIN" && (
                      <Link
                        href="/admin"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 text-blue-600 text-2xl font-medium tracking-tight hover:text-blue-800 transition-all"
                      >
                        {/* <School className="w-6 h-6" /> */}
                        {/* Admin Portal */}
                        {i18n?.exists?.("admin.nav.portal")
                          ? t("admin.nav.portal")
                          : "Admin Portal"}
                      </Link>
                    )}
                    <LogoutDialog
                      trigger={
                        <button className="flex items-center gap-3 text-red-500 text-2xl font-medium tracking-tight hover:text-red-700 transition-all text-left">
                          {/* <LogOut className="w-6 h-6" /> */}
                          {/* Logout */}
                          {i18n?.exists?.("common.signOut")
                            ? t("common.signOut")
                            : "Logout"}
                        </button>
                      }
                    />
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setIsOpen(false)}
                      className="text-2xl font-bold tracking-tight text-blue-900 hover:text-blue-500 transition-all"
                    >
                      {/* Login */}
                      {i18n?.exists?.("landing.nav.login")
                        ? t("landing.nav.login")
                        : "Login"}
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setIsOpen(false)}
                      className="text-2xl font-bold tracking-tight text-blue-600 hover:text-blue-800 transition-all"
                    >
                      {/* Get Started */}
                      {i18n?.exists?.("landing.nav.getStarted")
                        ? t("landing.nav.getStarted")
                        : "Get Started"}
                    </Link>
                  </>
                )}
              </motion.div>
            </div>

            <div className="mt-auto pt-10 border-t border-blue-200 flex justify-between items-end">
              <div className="text-right cursor-pointer">
                <p className="text-blue-600 font-bold italic text-xl leading-none mb-1">
                  {/* Let's talk. */}
                  {i18n?.exists?.("landing.nav.talkPrompt")
                    ? t("landing.nav.talkPrompt")
                    : "Let's talk."}
                </p>
                <p className="text-blue-400 text-xs tracking-tighter">
                  hello@oasis.com
                </p>
              </div>
              <div></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
