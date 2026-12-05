"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, Heart, ArrowUp } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { getWhatsAppBookingUrl } from "@/lib/contact";

interface NavLinkItem {
  name: string;
  href: string;
}

const navLinks: NavLinkItem[] = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Packages", href: "/#packages" },
  { name: "Influencers", href: "/influencers" },
  { name: "Our Work", href: "/#work" },
  { name: "Contact", href: "/#contact" },
];

function Instagram({
  className = "w-5 h-5",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Facebook({
  className = "w-5 h-5",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

interface SocialLinkItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

const socialLinks: SocialLinkItem[] = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: Instagram,
    label: "Follow Shootive on Instagram",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: Facebook,
    label: "Follow Shootive on Facebook",
  },
  {
    name: "WhatsApp",
    href: getWhatsAppBookingUrl(),
    icon: MessageCircle,
    label: "Chat with Shootive on WhatsApp",
  },
];

export default function Footer() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Determine light mode
  const isLight = mounted ? theme === "light" : false;

  return (
    <footer
      data-theme={isLight ? "light" : "dark"}
      className={`footer-section relative overflow-hidden font-['Manrope'] transition-colors duration-300 ${
        isLight
          ? "bg-white text-slate-800 border-t border-slate-200"
          : "bg-[#0A0A0A] text-[#FFFFFF] border-t border-white/10"
      }`}
    >
      {/* Subtle top amber highlight line */}
      <div className="relative w-full h-[2px]">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF7A00]/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-14 pb-12 sm:pt-16 sm:pb-14">
        {/* Main Multi-Column Section on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Logo & Tagline Column */}
          <div className="lg:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <a
              href="#home"
              className="inline-flex items-center focus:outline-none transition-transform hover:opacity-90"
              aria-label="Shootive - Home"
            >
              {/* White Theme: logo-light.png */}
              <img
                src="/logo-light.png"
                alt="Shootive - Cinematic Video Production Agency Sindhanur Logo"
                style={{ height: "44px", maxHeight: "44px", width: "auto" }}
                className={`logo-light-img h-10 sm:h-11 w-auto object-contain shrink-0 ${
                  isLight ? "block" : "hidden"
                }`}
              />
              {/* Dark Theme: logo-dark.png */}
              <img
                src="/logo-dark.png"
                alt="Shootive - Cinematic Video Production Agency Sindhanur Logo"
                style={{ height: "44px", maxHeight: "44px", width: "auto" }}
                className={`logo-dark-img h-10 sm:h-11 w-auto object-contain shrink-0 ${
                  isLight ? "hidden" : "block"
                }`}
              />
            </a>
            <p
              className={`mt-3 text-sm sm:text-base leading-relaxed max-w-sm font-normal ${
                isLight ? "text-slate-600" : "text-[#B5B5B5]"
              }`}
            >
              Creating Stories. Building Brands.
            </p>
          </div>

          {/* Navigation links in a row (Desktop: center 5 columns) */}
          <div className="md:col-span-2 lg:col-span-5 order-3 lg:order-2 flex justify-center">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-6 sm:gap-8"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`group relative py-1 text-sm sm:text-base font-medium transition-colors duration-200 focus:outline-none ${
                    isLight
                      ? "text-slate-700 hover:text-[#FF7A00]"
                      : "text-[#B5B5B5] hover:text-[#FF7A00]"
                  }`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#FF7A00] to-[#FFA033] transition-all duration-200 ease-out group-hover:w-full" />
                </a>
              ))}
            </nav>
          </div>

          {/* Social links */}
          <div className="lg:col-span-3 order-2 lg:order-3 flex flex-col items-center md:items-end gap-3">
            <span
              className={`text-xs font-semibold tracking-wider uppercase ${
                isLight ? "text-slate-500" : "text-[#B5B5B5]"
              }`}
            >
              Follow Our Journey
            </span>
            <div className="flex items-center gap-3.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`group relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 hover:bg-[#FF7A00] hover:text-black hover:border-[#FF7A00] hover:shadow-md hover:-translate-y-1 focus:outline-none ${
                      isLight
                        ? "bg-slate-100 border-slate-200 text-slate-700"
                        : "bg-white/[0.04] border-white/[0.08] text-[#FF7A00]"
                    }`}
                  >
                    <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider line */}
        <div
          className={`my-9 sm:my-11 h-px w-full border-t ${
            isLight ? "border-slate-200" : "border-white/[0.08]"
          }`}
        />

        {/* Bottom Bar: Copyright, Designed & Developed by Unifirolabs, & Back to top */}
        <div
          className={`flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-center md:text-left ${
            isLight ? "text-slate-600" : "text-[#B5B5B5]"
          }`}
        >
          {/* Copyright notice & Unifirolabs Credit */}
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2">
            <p>&copy; 2026 Shootive. All Rights Reserved.</p>
            <span className={`hidden sm:inline ${isLight ? "text-slate-300" : "text-white/20"}`}>•</span>
            <p>
              Design &amp; Developed by{" "}
              <a
                href="https://www.unifirolabs.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#FF7A00] hover:underline underline-offset-2 transition-colors cursor-pointer"
              >
                Unifirolabs
              </a>
            </p>
          </div>

          {/* Right side: Studio note & Back to top */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <span>Shootive Studio</span>
              <span className={`text-xs ${isLight ? "text-slate-300" : "text-white/20"}`}>•</span>
              <span>Crafted for creators</span>
              <Heart className="h-4 w-4 fill-[#FF7A00] text-[#FF7A00] inline-block transition-transform duration-300 hover:scale-125" />
            </div>

            <a
              href="#home"
              className={`hidden md:inline-flex items-center gap-1.5 text-xs transition-colors duration-200 group focus:outline-none ${
                isLight ? "text-slate-600 hover:text-[#FF7A00]" : "text-[#B5B5B5] hover:text-[#FF7A00]"
              }`}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 text-[#FF7A00]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
