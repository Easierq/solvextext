"use client";

import { cn } from "@/lib/utils";
import { QuickAccessIcon } from "./icons";

interface MobileMenuToggleProps {
  onClick: () => void;
  className?: string;
}

export function MobileMenuToggle({
  onClick,
  className,
}: MobileMenuToggleProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-12 h-12 flex items-center justify-center bg-white/5 border border-slate-400 rounded-full text-slate-600 hover:bg-white/10 transition-all",
        className
      )}
    >
      <QuickAccessIcon className="h-6 w-6 mr-1 mb-1 cursor-pointer" />
    </button>
  );
}
