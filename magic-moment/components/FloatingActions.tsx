"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { getWhatsAppBookingUrl, getCallUrl } from "@/lib/contact";

export default function FloatingActions() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  const handleCall = () => {
    window.location.href = getCallUrl();
  };

  const handleWhatsApp = () => {
    window.open(getWhatsAppBookingUrl(), "_blank");
  };

  return (
    <aside
      aria-label="Quick Contact Actions"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col gap-2 sm:gap-2.5 items-end pointer-events-auto select-none"
    >
      {/* Call Button: 94813 44063 */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05, x: -3 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleCall}
        className={`group flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-full backdrop-blur-md border transition-all duration-300 cursor-pointer ${
          isLight
            ? "bg-white/95 text-slate-900 border-slate-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:border-[#FF7A00] hover:shadow-orange-500/10"
            : "bg-[#111114]/90 text-white border-white/10 hover:border-[#FF7A00] shadow-2xl shadow-black/80"
        }`}
        title="Call Shootive: 94813 44063"
        aria-label="Call Shootive at 94813 44063"
      >
        <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF5500] flex items-center justify-center text-black font-bold shadow-md shadow-[#FF7A00]/40 shrink-0">
          <Phone className="w-3.5 h-3.5 fill-current" />
        </span>
        <span
          className={`text-xs sm:text-sm font-semibold tracking-wide transition-colors ${
            isLight ? "text-slate-900" : "text-white"
          }`}
        >
          Call: 94813 44063
        </span>
      </motion.button>

      {/* Book on WhatsApp */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05, x: -3 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleWhatsApp}
        className={`group flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-full backdrop-blur-md border transition-all duration-300 cursor-pointer ${
          isLight
            ? "bg-white/95 text-slate-900 border-slate-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:border-[#25D366] hover:shadow-green-500/10"
            : "bg-[#111114]/90 text-white border-white/10 hover:border-[#25D366] shadow-2xl shadow-black/80"
        }`}
        title="Book on WhatsApp"
        aria-label="Book on WhatsApp"
      >
        <span className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-md shadow-[#25D366]/40 shrink-0">
          <MessageCircle className="w-3.5 h-3.5 fill-current" />
        </span>
        <span
          className={`text-xs sm:text-sm font-medium tracking-wide transition-colors ${
            isLight ? "text-slate-800" : "text-white"
          }`}
        >
          Book on WhatsApp
        </span>
      </motion.button>
    </aside>
  );
}
