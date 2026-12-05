"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, ArrowRight, Sun, Moon, Phone } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { getWhatsAppBookingUrl, getCallUrl } from "@/lib/contact";
const spaceGrotesk = { className: "font-heading" };
const inter = { className: "font-body" };

interface NavItem {
  name: string;
  href: string;
  isExternalPage?: boolean;
}

const navLinks: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Packages", href: "#packages" },
  { name: "Influencers", href: "/influencers", isExternalPage: true },
  { name: "Our Work", href: "#work" },
  { name: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  // Monitor scroll position to toggle navbar opacity & styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on desktop viewport resize or Esc key press
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Smooth scroll handler with fixed navbar height compensation
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileMenuOpen(false);

    if (href.startsWith("/")) {
      // Direct page navigation (e.g. /influencers)
      return;
    }

    e.preventDefault();

    // If currently on a subpage like /influencers or /book, redirect to home with hash
    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      window.location.href = "/" + href;
      return;
    }

    if (href === "#home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      if (window.history.pushState) {
        window.history.pushState(null, "", window.location.pathname);
      }
      return;
    }

    const targetId = href.replace("#", "");
    let targetElement = document.getElementById(targetId);

    // Gracefully handle alternative section IDs for "Our Work"
    if (!targetElement && targetId === "work") {
      targetElement =
        document.getElementById("portfolio") ||
        document.getElementById("our-work");
    } else if (!targetElement && targetId === "portfolio") {
      targetElement = document.getElementById("work");
    }

    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      if (window.history.pushState) {
        window.history.pushState(null, "", href);
      }
    } else {
      window.location.hash = href;
    }
  };

  return (
    <header
      className={`${inter.className} fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isLight
          ? isScrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-md shadow-slate-200/40 py-2.5 sm:py-3 text-slate-900"
            : "bg-white/80 backdrop-blur-md border-b border-slate-200/60 py-3.5 sm:py-5 text-slate-900"
          : isScrolled
          ? "bg-[#0A0A0A]/92 backdrop-blur-xl border-b border-[#FF7A00]/25 shadow-2xl shadow-black/80 py-2.5 sm:py-3 text-white"
          : "bg-[#0A0A0A]/70 backdrop-blur-md border-b border-white/5 py-3.5 sm:py-5 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center focus:outline-none transition-transform hover:opacity-90 shrink-0"
            aria-label="Shootive - Home"
          >
            {/* Light Theme Logo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-light.png"
              alt="Shootive - Premium Video Production and Cinematic Creative Agency"
              style={{ height: "40px", maxHeight: "40px", width: "auto" }}
              className={`h-8 sm:h-10 w-auto object-contain shrink-0 ${
                isLight ? "block" : "hidden"
              }`}
            />
            {/* Dark Theme Logo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-dark.png"
              alt="Shootive - Premium Video Production and Cinematic Creative Agency"
              style={{ height: "40px", maxHeight: "40px", width: "auto" }}
              className={`h-8 sm:h-10 w-auto object-contain shrink-0 ${
                isLight ? "hidden" : "block"
              }`}
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center space-x-1 lg:space-x-2"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-3 py-1.5 lg:px-3.5 lg:py-2 text-xs lg:text-sm font-medium transition-colors duration-200 group rounded-md ${
                  isLight
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-[#B5B5B5] hover:text-white"
                }`}
              >
                <span>{link.name}</span>
                <span className="absolute bottom-1 left-3 right-3 lg:left-3.5 lg:right-3.5 h-[2px] bg-gradient-to-r from-[#FF7A00] to-[#FFA726] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full shadow-[0_0_8px_rgba(255,122,0,0.6)]" />
              </a>
            ))}
          </nav>

          {/* Desktop Controls: Theme Switcher + CTA Button */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-3">
            {/* Theme Switcher Pill: Dark / White */}
            <div
              className={`flex items-center p-1 rounded-full border shadow-inner backdrop-blur-md ${
                isLight ? "bg-slate-100 border-slate-300" : "bg-white/[0.06] border-white/[0.1]"
              }`}
            >
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  theme === "dark"
                    ? "bg-[#FF7A00] text-black font-extrabold shadow-md shadow-[#FF7A00]/40"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
                aria-label="Switch to Dark mode"
              >
                <Moon className="w-3.5 h-3.5" />
                <span className="text-[10px] lg:text-[11px] uppercase tracking-wider font-bold">Dark</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  theme === "light"
                    ? "bg-white text-slate-900 font-extrabold shadow-md shadow-black/10"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
                aria-label="Switch to White mode"
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-[10px] lg:text-[11px] uppercase tracking-wider font-bold">White</span>
              </button>
            </div>

            {/* Call button */}
            <a
              href={getCallUrl()}
              className={`p-2 lg:px-3 lg:py-2 rounded-full border flex items-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300"
                  : "bg-white/[0.06] hover:bg-white/[0.12] text-white border-white/10"
              }`}
              title="Call Shootive: 94813 44063"
              aria-label="Call Shootive"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span className="hidden xl:inline">Call</span>
            </a>

            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 lg:px-5 py-2 lg:py-2.5 text-xs lg:text-sm font-bold tracking-wide uppercase text-black bg-gradient-to-r from-[#FF7A00] to-[#FF5500] hover:from-[#FFA033] hover:to-[#FF6B00] transition-all duration-200 rounded-full shadow-lg shadow-[#FF7A00]/25 cursor-pointer shrink-0 hover:scale-105"
            >
              <span>BOOK YOUR SHOOT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            {/* Quick Mobile Theme Button */}
            <button
              type="button"
              onClick={() => setTheme(isLight ? "dark" : "light")}
              className={`p-2 rounded-xl border transition-colors ${
                isLight ? "bg-slate-100 border-slate-300 text-slate-800" : "bg-[#161616] border-[#2A2A2A] text-white"
              }`}
              aria-label="Toggle theme"
            >
              {isLight ? <Moon className="w-4 h-4 text-[#FF7A00]" /> : <Sun className="w-4 h-4 text-amber-500" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl border transition-colors shadow-sm ${
                isLight
                  ? "bg-slate-100 border-slate-300 text-slate-900 hover:border-[#FF7A00]/50"
                  : "bg-[#161616] border-[#2A2A2A] text-white hover:text-[#FF7A00] hover:border-[#FF7A00]/50"
              }`}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Animated Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className={`md:hidden overflow-hidden backdrop-blur-2xl border-b shadow-2xl transition-colors duration-300 ${
              isLight
                ? "bg-white/98 border-slate-200 text-slate-900"
                : "bg-[#0A0A0A]/98 border-[#FF7A00]/25 text-white"
            }`}
          >
            <div className="px-4 pt-3 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-base font-medium transition-all border border-transparent ${
                    isLight
                      ? "text-slate-700 hover:text-black hover:bg-slate-100 hover:border-slate-200"
                      : "text-[#B5B5B5] hover:text-white hover:bg-[#161616] hover:border-[#FF7A00]/30"
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-[#FF7A00] opacity-80 text-xs">→</span>
                </a>
              ))}

              {/* Mobile Appearance Toggle */}
              <div
                className={`flex items-center justify-between px-3.5 py-2.5 my-2 rounded-xl border ${
                  isLight ? "bg-slate-50 border-slate-200" : "bg-white/[0.04] border-white/[0.08]"
                }`}
              >
                <span className={`text-xs font-semibold uppercase tracking-wider ${
                  isLight ? "text-slate-600" : "text-[#B5B5B5]"
                }`}>
                  Appearance
                </span>
                <div
                  className={`flex items-center p-0.5 rounded-full border ${
                    isLight ? "bg-slate-200 border-slate-300" : "bg-black/40 border-white/10"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setTheme("dark")}
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      theme === "dark" ? "bg-[#FF7A00] text-black shadow-sm" : isLight ? "text-slate-600" : "text-[#B5B5B5]"
                    }`}
                  >
                    <Moon className="w-3 h-3" />
                    <span>Dark</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme("light")}
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      theme === "light" ? "bg-white text-slate-900 shadow-sm" : "text-[#B5B5B5]"
                    }`}
                  >
                    <Sun className="w-3 h-3 text-amber-500" />
                    <span>White</span>
                  </button>
                </div>
              </div>

              <div className={`pt-2 mt-2 border-t flex flex-col gap-2 ${isLight ? "border-slate-200" : "border-white/10"}`}>
                <a
                  href={getWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold tracking-wide uppercase text-black bg-gradient-to-r from-[#FF7A00] to-[#FF5500] hover:from-[#FFA033] hover:to-[#FF6B00] transition-colors rounded-full shadow-lg shadow-[#FF7A00]/25 text-center cursor-pointer"
                >
                  <span>BOOK YOUR SHOOT</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={getCallUrl()}
                  className={`w-full flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full border transition-colors ${
                    isLight ? "bg-slate-100 border-slate-300 text-slate-800" : "bg-white/[0.06] border-white/15 text-white"
                  }`}
                >
                  <Phone className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>Call Us: +91 94813 44063</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
