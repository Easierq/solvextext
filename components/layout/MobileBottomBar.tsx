// components/MobileBottomBar.tsx
"use client";

import { Phone } from "lucide-react";
import React from "react";

interface MobileBottomBarProps {
  isOpen?: boolean;
  statusText?: string;
  directionsHref?: string;
  whatsappHref?: string;
}

export default function MobileBottomBar({
  isOpen = true,
  statusText = "Ouvert · jusqu'à 21h00",
  whatsappHref = "https://wa.me/32491735603",
}: MobileBottomBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-neutral-200 bg-white px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-2">
        {/* Live Store Status */}
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${
              isOpen ? "bg-emerald-600" : "bg-red-500"
            }`}
            aria-hidden="true"
          />
          <span className="truncate text-[13px] font-semibold text-gray-600">
            {statusText}
          </span>
        </div>

        {/* Action Pills */}
        <div className="flex shrink-0 items-center gap-4">
          <a
            href="tel:+32491735603"
            className="text-black text-[14px] flex items-center font-semibold transition-colors duration-500"
          >
            <Phone className="w-4 h-4 mr-1" />
            +32 491 73 56 03
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-brand px-4 py-2.5 text-[14px] font-semibold text-neutral-950 transition-transform active:scale-95"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
