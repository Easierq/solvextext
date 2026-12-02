"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { useCurrentUser } from "@/hooks/useCurrentUser";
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

interface NavLink {
  key: string;
  defaultName: string;
  href: string;
}

interface MobileMenuSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLink[];
}

export function MobileMenuSidebar({
  isOpen,
  onClose,
  navLinks,
}: MobileMenuSidebarProps) {
  const { t, i18n } = useTranslation();
  const { user, loading } = useCurrentUser();

  useEffect(() => {
    document.body.classList.toggle("sidebar-open", isOpen);
    return () => document.body.classList.remove("sidebar-open");
  }, [isOpen]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  };

  const LogoutDialog = ({ trigger }: { trigger: React.ReactNode }) => (
    <AlertDialog>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent className="z-[500]">
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t("common.logoutConfirmTitle", {
              defaultValue: "Log out of your account?",
            })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t("common.logoutConfirmDesc", {
              defaultValue:
                "You will be redirected to the login page and will need to sign in again to access your account.",
            })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            {t("common.cancel", { defaultValue: "Cancel" })}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            {t("common.logoutAction", { defaultValue: "Yes, log out" })}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed top-0 left-0 right-0 bottom-0 z-[200] bg-blue-50 flex flex-col p-10 overflow-y-scroll hidden-scrollbar"
        >
          <div className="flex justify-between items-center mb-16">
            <Logo />
            <button
              onClick={onClose}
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
                  onClick={onClose}
                  className="text-4xl font-black tracking-tighter hover:italic hover:text-blue-500 transition-all text-blue-900"
                >
                  {t(labelPath, { defaultValue: link.defaultName })}
                </motion.a>
              );
            })}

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
                      onClick={onClose}
                      className="flex items-center gap-3 text-blue-600 text-2xl font-medium tracking-tight hover:text-blue-800 transition-all"
                    >
                      {t("admin.nav.portal", { defaultValue: "Admin Portal" })}
                    </Link>
                  )}
                  <LogoutDialog
                    trigger={
                      <button className="flex items-center gap-3 text-red-500 text-2xl font-medium tracking-tight hover:text-red-700 transition-all text-left">
                        {t("common.signOut", { defaultValue: "Logout" })}
                      </button>
                    }
                  />
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={onClose}
                    className="text-2xl font-bold tracking-tight text-blue-900 hover:text-blue-500 transition-all"
                  >
                    {t("landing.nav.login", { defaultValue: "Login" })}
                  </Link>
                  <Link
                    href="/register"
                    onClick={onClose}
                    className="text-2xl font-bold tracking-tight text-blue-600 hover:text-blue-800 transition-all"
                  >
                    {t("landing.nav.getStarted", {
                      defaultValue: "Get Started",
                    })}
                  </Link>
                </>
              )}
            </motion.div>
          </div>

          <div className="mt-auto pt-10 border-t border-blue-200 flex justify-between items-end">
            <div className="text-right cursor-pointer">
              <p className="text-blue-600 font-bold italic text-xl leading-none mb-1">
                {t("landing.nav.talkPrompt", { defaultValue: "Let's talk." })}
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
  );
}
