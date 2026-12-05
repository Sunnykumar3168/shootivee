"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  Sparkles,
  Flame,
  Gift,
  Users,
  Clock,
  ChevronDown,
  ChevronUp,
  FileText,
  ShieldCheck,
  Layers,
  ArrowRight,
  Tag,
  Hourglass,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import GeminiStar from "./GeminiStar";
import { getWhatsAppBookingUrl } from "@/lib/contact";

interface PackageCardData {
  id: string;
  number: string;
  planBadge: string;
  tag: string;
  title: string;
  tagline: string;
  description: string;
  price: string;
  originalPrice?: string;
  priceNote: string;
  deliverySpeed: string;
  teamSize: string;
  featuresTitle: string;
  features: string[];
  frontFeatures?: string[];
  backFeatures?: string[];
  bonusBadge?: string;
  extraHourRate?: string;
  teamTag?: string;
  mandatoryNotice?: string;
  isPopular?: boolean;
  extraBadge?: string;
  isOffer?: boolean;
  offerBadge?: string;
  slotsLabel?: string;
  offerHeadline?: string;
  offerSubtext?: string;
  buttonText: string;
  renderVignette: (isLight: boolean) => React.ReactNode;
}

// =========================================================================
// 3D CIRCULAR VIGNETTES
// =========================================================================

// Card 1 Vignette: Rapid Shoot (3D Mobile Gimbal & Speed Trails)
function VignetteRapid({ isLight, isActive }: { isLight: boolean; isActive?: boolean }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="vignetteBg1" cx="50%" cy="50%" r="50%">
          <stop stopColor={isActive ? "rgba(255,255,255,0.25)" : isLight ? "#FFF3EB" : "#261910"} />
          <stop offset="1" stopColor={isActive ? "rgba(255,255,255,0.10)" : isLight ? "#FFE4D6" : "#140D08"} />
        </radialGradient>
        <filter id="shadowVig1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor={isActive ? "#000000" : "#FF7A00"} floodOpacity={isActive ? 0.35 : 0.25} />
        </filter>
      </defs>

      <circle
        cx="80"
        cy="80"
        r="70"
        fill="url(#vignetteBg1)"
        stroke={isActive ? "#FFFFFF" : isLight ? "#FFD2B8" : "#FF7A00"}
        strokeWidth="2.5"
        strokeDasharray={isActive ? "none" : "4 4"}
      />

      <path
        d="M30 80 A50 50 0 0 1 130 80"
        fill="none"
        stroke={isActive ? "#FFFFFF" : "#FF7A00"}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity={isActive ? 0.8 : 0.6}
      />

      <g filter="url(#shadowVig1)">
        <line x1="80" y1="95" x2="80" y2="128" stroke={isActive ? "#FFFFFF" : "#334155"} strokeWidth="5" strokeLinecap="round" />
        <rect x="76" y="102" width="8" height="6" rx="2" fill={isActive ? "#000000" : "#FF7A00"} />
        <path d="M68 95 L92 95" stroke={isActive ? "#FFFFFF" : "#475569"} strokeWidth="4" strokeLinecap="round" />
        <rect x="64" y="46" width="32" height="52" rx="7" fill={isActive ? "#1E1E24" : isLight ? "#0F172A" : "#0A0A0E"} stroke={isActive ? "#FFFFFF" : "#FF7A00"} strokeWidth="2" />
        <rect x="67" y="50" width="26" height="44" rx="4" fill={isActive ? "#0D0D11" : isLight ? "#1E293B" : "#181820"} />
        <circle cx="80" cy="62" r="5" fill="#FF7A00" />
        <circle cx="80" cy="62" r="2.5" fill="#FFFFFF" />
        <rect x="72" y="74" width="3" height="10" rx="1" fill={isActive ? "#FFFFFF" : "#FF7A00"} />
        <rect x="78" y="71" width="3" height="15" rx="1" fill="#FFFFFF" />
        <rect x="84" y="76" width="3" height="7" rx="1" fill={isActive ? "#FFFFFF" : "#FF7A00"} />
      </g>

      <polygon points="120,44 112,56 119,56 116,70 128,58 121,58" fill={isActive ? "#FFFFFF" : "#FF7A00"} />
      <circle cx="44" cy="62" r="3" fill={isActive ? "#FFFFFF" : "#FF7A00"} opacity="0.8" />
      <circle cx="128" cy="94" r="3.5" fill={isActive ? "#FFFFFF" : "#FF7A00"} opacity="0.6" />
    </svg>
  );
}

// Card 2 Vignette: Half Day Shoot (Studio Tripod, Cinema Camera & Spotlight)
function VignetteHalfDay({ isLight, isActive }: { isLight: boolean; isActive?: boolean }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="vignetteBg2" cx="50%" cy="50%" r="50%">
          <stop stopColor={isActive ? "rgba(255,255,255,0.25)" : isLight ? "#FFF5EB" : "#2A1408"} />
          <stop offset="1" stopColor={isActive ? "rgba(255,255,255,0.10)" : isLight ? "#FFE4CC" : "#140802"} />
        </radialGradient>
        <filter id="shadowVig2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000000" floodOpacity={0.35} />
        </filter>
      </defs>

      <circle
        cx="80"
        cy="80"
        r="70"
        fill="url(#vignetteBg2)"
        stroke={isActive ? "#FFFFFF" : isLight ? "#FFD2B8" : "#FF7A00"}
        strokeWidth="2.5"
      />

      <path d="M40 35 L80 80 L120 35 Z" fill="#FFFFFF" opacity={isActive ? 0.25 : 0.12} />

      <g filter="url(#shadowVig2)">
        <line x1="80" y1="98" x2="52" y2="132" stroke={isActive ? "#FFFFFF" : isLight ? "#334155" : "#1E293B"} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="80" y1="98" x2="80" y2="132" stroke={isActive ? "#FFFFFF" : isLight ? "#475569" : "#334155"} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="80" y1="98" x2="108" y2="132" stroke={isActive ? "#FFFFFF" : isLight ? "#334155" : "#1E293B"} strokeWidth="3.5" strokeLinecap="round" />
        <rect x="73" y="90" width="14" height="8" rx="2" fill={isActive ? "#FFFFFF" : "#FF7A00"} />
        <rect x="62" y="62" width="36" height="28" rx="6" fill={isActive ? "#1E1E24" : isLight ? "#0F172A" : "#0A0A0E"} stroke={isActive ? "#FFFFFF" : "#FF7A00"} strokeWidth="1.5" />
        <path d="M98 68 L114 62 L114 86 L98 82 Z" fill={isActive ? "#000000" : "#334155"} stroke={isActive ? "#FFFFFF" : "#CBD5E1"} strokeWidth="1.5" />
        <ellipse cx="114" cy="74" rx="4" ry="12" fill="#FF7A00" />
        <path d="M68 62 L68 52 L90 52 L90 62" fill="none" stroke={isActive ? "#FFFFFF" : "#64748B"} strokeWidth="3" strokeLinecap="round" />
        <rect x="52" y="56" width="14" height="18" rx="2" fill={isActive ? "#000000" : "#1E293B"} stroke="#FF7A00" strokeWidth="1" />
        <circle cx="59" cy="65" r="2" fill="#FF7A00" />
      </g>

      <circle cx="126" cy="54" r="5" fill={isActive ? "#FFFFFF" : "#FF7A00"} />
      <circle cx="34" cy="74" r="3.5" fill={isActive ? "#FFFFFF" : "#FF7A00"} opacity="0.8" />
    </svg>
  );
}

// Card 3 Vignette: Business Shoot (Growth Spotlight & Strategy Pedestal)
function VignetteBusiness({ isLight, isActive }: { isLight: boolean; isActive?: boolean }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="vignetteBg3" cx="50%" cy="50%" r="50%">
          <stop stopColor={isActive ? "rgba(255,255,255,0.25)" : isLight ? "#FFF3EB" : "#1C1D24"} />
          <stop offset="1" stopColor={isActive ? "rgba(255,255,255,0.10)" : isLight ? "#FFE4D6" : "#0E0F14"} />
        </radialGradient>
        <filter id="shadowVig3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor={isActive ? "#000000" : "#0F172A"} floodOpacity={0.3} />
        </filter>
      </defs>

      <circle
        cx="80"
        cy="80"
        r="70"
        fill="url(#vignetteBg3)"
        stroke={isActive ? "#FFFFFF" : isLight ? "#FFD2B8" : "#383844"}
        strokeWidth="2"
        strokeDasharray={isActive ? "none" : "4 4"}
      />

      <path d="M40 38 L95 110 L125 110 Z" fill={isActive ? "#FFFFFF" : "#FF7A00"} opacity={isActive ? 0.2 : 0.12} />

      <g filter="url(#shadowVig3)">
        <ellipse cx="80" cy="116" rx="42" ry="12" fill={isActive ? "#000000" : isLight ? "#94A3B8" : "#262633"} />
        <ellipse cx="80" cy="112" rx="42" ry="12" fill={isActive ? "#1A1A22" : isLight ? "#FFFFFF" : "#121218"} stroke={isActive ? "#FFFFFF" : isLight ? "#CBD5E1" : "#383848"} strokeWidth="1.5" />
        <rect x="56" y="90" width="10" height="20" rx="2" fill={isActive ? "#FFFFFF" : "#64748B"} />
        <rect x="70" y="78" width="10" height="32" rx="2" fill={isActive ? "rgba(255,255,255,0.7)" : "#0284C7"} />
        <rect x="84" y="66" width="10" height="44" rx="2" fill={isActive ? "#FFD2B8" : "#FF7A00"} />
        <polyline points="61,86 75,74 89,60 106,48" fill="none" stroke={isActive ? "#FFFFFF" : isLight ? "#0F172A" : "#FFFFFF"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="106" cy="48" r="4.5" fill={isActive ? "#FFFFFF" : "#FF7A00"} stroke={isActive ? "#FF7A00" : "#FFFFFF"} strokeWidth="1.5" />
        <circle cx="48" cy="54" r="10" fill={isActive ? "#FFFFFF" : isLight ? "#0F172A" : "#1E293B"} stroke={isActive ? "#000000" : "#FF7A00"} strokeWidth="1.5" />
        <polygon points="45,50 53,54 45,58" fill={isActive ? "#FF7A00" : "#FF7A00"} />
      </g>

      <circle cx="124" cy="86" r="3.5" fill={isActive ? "#FFFFFF" : "#FF7A00"} opacity="0.7" />
      <circle cx="36" cy="94" r="3" fill={isActive ? "#FFFFFF" : "#64748B"} opacity="0.5" />
    </svg>
  );
}

// =========================================================================
// LIVE COUNTDOWN TIMER FOR BUSINESS SHOOT (ENDS 29 NOV 2026 11:59 PM IST)
// =========================================================================
function OfferCountdown({ isLight }: { isLight: boolean }) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isExpired: boolean;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: false });

  useEffect(() => {
    // 29 November 2026, 11:59:59 PM IST (UTC+5:30)
    const target = new Date("2026-11-29T23:59:59+05:30").getTime();

    const update = () => {
      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isExpired: false });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  if (timeLeft.isExpired) {
    return (
      <div className="my-2.5 px-3 py-1.5 rounded-lg text-center bg-red-500/10 border border-red-500/20 text-red-600 font-semibold text-[11px] uppercase tracking-wider">
        GRAND LAUNCH OFFER EXPIRED
      </div>
    );
  }

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className={`my-3 p-3 rounded-xl border transition-colors ${
        isLight
          ? "bg-[#F8F9FB] border-[#E8E8E8] text-[#202124]"
          : "bg-[#18191E] border-[#2A2B30] text-white"
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5 text-[#FF6A00]">
          <Hourglass className="w-3 h-3 text-[#FF6A00]" />
          <span>OFFER ENDS IN</span>
        </span>
        <span className={`text-[10px] font-medium ${isLight ? "text-[#666666]" : "text-[#9E9E9E]"}`}>
          29 Nov | 11:59 PM IST
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5 text-center">
        {[
          { label: "DAYS", val: pad(timeLeft.days) },
          { label: "HOURS", val: pad(timeLeft.hours) },
          { label: "MINS", val: pad(timeLeft.minutes) },
          { label: "SECS", val: pad(timeLeft.seconds) },
        ].map((item, idx) => (
          <div
            key={idx}
            className={`py-1.5 px-1 rounded-lg border flex flex-col items-center justify-center transition-colors ${
              isLight
                ? "bg-white border-[#E8E8E8]"
                : "bg-[#121316] border-[#26282E]"
            }`}
          >
            <span className="text-sm font-bold font-mono tracking-tight text-[#FF6A00]">
              {item.val}
            </span>
            <span className={`text-[8px] font-medium tracking-wider uppercase mt-0.5 ${
              isLight ? "text-[#666666]" : "text-[#9E9E9E]"
            }`}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// =========================================================================
// PACKAGES CONFIGURATION DATA (SHOOTIVE by UNIFIROLABS)
// =========================================================================

const THREE_PACKAGES: PackageCardData[] = [
  {
    id: "rapid-shoot",
    number: "01",
    planBadge: "QUICK CONTENT PACKAGE",
    tag: "RAPID SHOOT",
    title: "Rapid Shoot",
    tagline: "Quick shoots. Creative results.",
    description:
      "Perfect for business owners, creators and brands looking for professional social media content in less time.",
    price: "₹ 1,999",
    priceNote: "flat package rate • up to 2 hrs shoot",
    deliverySpeed: "Up to 2 Hours",
    teamSize: "2 Crew Members",
    featuresTitle: "WHAT'S INCLUDED",
    // EXACT 6 POINTS REQUESTED BY USER
    features: [
      "Up to 2 hours of professional on-location shooting",
      "1–2 professionally edited Instagram Reels",
      "Dedicated 2-member shooting crew",
      "Professional videography and content direction",
      "Sound design and engaging video hooks",
      "Social-media-ready videos with final delivery",
    ],
    bonusBadge: "BONUS: 1 FREE PROMOTIONAL POSTER",
    extraHourRate: "₹500 per additional hour",
    teamTag: "TEAM: 2 PROFESSIONAL CREW MEMBERS",
    buttonText: "Book Rapid Shoot",
    renderVignette: (isLight) => <VignetteRapid isLight={isLight} />,
  },
  {
    id: "half-day-shoot",
    number: "02",
    planBadge: "MOST POPULAR",
    tag: "HALF DAY SHOOT",
    title: "Half-Day Shoot",
    tagline: "More time. More creativity. More content.",
    description:
      "A professional half-day production experience designed for businesses that want multiple promotional videos with quality production and creative execution.",
    price: "₹ 4,999",
    priceNote: "complete package rate • up to 5 hrs shoot",
    isPopular: true,
    deliverySpeed: "Up to 5 Hours",
    teamSize: "3 Crew Members",
    featuresTitle: "WHAT'S INCLUDED",
    // EXACT 7 POINTS REQUESTED BY USER
    features: [
      "Up to 5 hours of professional shooting",
      "3 professionally edited cinematic Reels",
      "Dedicated 3-member professional crew",
      "Professional cinematography and production support",
      "Creative direction and shoot planning",
      "Professional camera, lighting and sound setup",
      "Priority editing and social-media-ready delivery",
    ],
    bonusBadge: "BONUS: 1 FREE PROMOTIONAL POSTER",
    extraHourRate: "₹500 per additional hour",
    teamTag: "TEAM: 3 PROFESSIONAL CREW MEMBERS",
    buttonText: "Book Half-Day Shoot",
    renderVignette: (isLight) => <VignetteHalfDay isLight={isLight} />,
  },
  {
    id: "business-shoot",
    number: "03",
    planBadge: "COMPLETE BUSINESS SOLUTION",
    tag: "BUSINESS SHOOT",
    title: "Business Shoot",
    tagline: "Your business deserves more than just videos. It deserves a strategy.",
    description:
      "A complete business-focused content solution designed to build your brand presence, communicate your value and connect with your target audience.",
    // GRAND LAUNCH SPECIAL OFFER PRICING
    isOffer: true,
    originalPrice: "₹ 15,000",
    price: "₹ 12,999",
    offerBadge: "GRAND LAUNCH SPECIAL OFFER",
    slotsLabel: "LIMITED SLOTS AVAILABLE",
    offerHeadline: "GRAND LAUNCH EXCLUSIVE",
    offerSubtext: "Get our Business Shoot Package at a special introductory price.",
    priceNote: "special launch rate • complete business suite",
    extraBadge: "Powered by UNIFIROLABS",
    deliverySpeed: "Full Sprint",
    teamSize: "2 Leads + Teams",
    featuresTitle: "WHAT'S INCLUDED",
    features: [
      "6 professionally produced promotional videos",
      "Business and competitor research",
      "Content strategy and creative planning",
      "Professional video production",
      "Cinematic editing and sound design",
      "Product highlighting and brand storytelling",
      "Multi-platform social media content",
      "Marketing-focused creative direction",
    ],
    teamTag: "TEAM: 2 PRIMARY LEADS + SPECIALIZED CREATIVE & RESEARCH TEAMS",
    mandatoryNotice: "*SHOOTIVE branding/logo is compulsory in all final delivered videos.*",
    buttonText: "Book Slot for Your Business",
    renderVignette: (isLight) => <VignetteBusiness isLight={isLight} />,
  },
];

// Extended Services for Section 04
const EXTENDED_SERVICES = [
  "Brand Identity & Graphic Design",
  "Professional Video Production",
  "Social Media Management",
  "Digital Marketing & Advertising",
  "Website Design & Development",
  "Custom Software Development",
  "Business Automation Solutions",
  "Market Research & Competitor Analysis",
  "Digital Strategy & Brand Positioning",
];

// Terms and Conditions for Section 07
const PACKAGE_TERMS = [
  "SHOOTIVE branding/logo is compulsory and will be included in every final delivered video.",
  "Rapid Shoot includes up to 2 hours of shooting. Additional hours are charged at ₹500 per hour.",
  "Half-Day Shoot includes up to 5 hours of shooting. Additional hours are charged at ₹500 per hour.",
  "One complimentary promotional poster is included with Rapid Shoot and Half-Day Shoot bookings.",
  "Any additional videos or posters beyond the specified package inclusions will be charged separately.",
  "Travel, location permissions, models, special equipment and additional production requirements may attract extra charges.",
  "Shoot schedules are subject to team availability.",
  "Deliverables and delivery timelines will be confirmed before production.",
  "Customized business solutions are quoted separately based on requirements.",
  "Any additional revisions or changes beyond the agreed scope may attract additional charges.",
];

export default function Packages() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  const handleCheckout = (pkg: PackageCardData) => {
    window.open(getWhatsAppBookingUrl({ package: `${pkg.title} (${pkg.price})` }), "_blank");
  };

  const TWO_PACKAGES = [THREE_PACKAGES[0], THREE_PACKAGES[1]];
  const BUSINESS_PKG = THREE_PACKAGES[2];

  return (
    <section
      id="packages"
      className={`packages-section relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        isLight ? "bg-[#F8F9FB] text-[#202124]" : "bg-[#0C0D0E] text-white"
      }`}
    >
      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center">
        {/* =========================================================================
            SECTION HEADER
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          {/* Eyebrow */}
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-3.5 border ${
              isLight
                ? "bg-[#FFF1E6] border-[#FF6A00]/25 text-[#FF6A00]"
                : "bg-[#2A1810] border-[#FF6A00]/30 text-[#FF6A00]"
            }`}
          >
            <GeminiStar className="w-3.5 h-3.5 text-[#FF6A00]" />
            <span className="font-small-label text-[10.5px] sm:text-xs font-bold tracking-[3px] uppercase">
              SHOOTIVE — OUR PACKAGES
            </span>
          </div>

          {/* Sub Eyebrow Tagline */}
          <div className="mb-2.5">
            <span className="font-small-label text-xs sm:text-sm font-bold tracking-[3px] uppercase text-[#FF6A00]">
              EVERY FRAME. A STORY WORTH CAPTURING.
            </span>
          </div>

          {/* Main Headline */}
          <h2
            className={`font-section-heading text-3xl sm:text-5xl md:text-5xl font-normal tracking-tight leading-[1.15] text-balance ${
              isLight ? "text-[#202124]" : "text-white"
            }`}
          >
            We capture what words{" "}
            <span className="text-[#FF6A00] font-normal">
              cannot express.
            </span>
          </h2>

          {/* Subtitle */}
          <p
            className={`font-body-text mt-3.5 text-sm sm:text-base font-normal leading-relaxed max-w-2xl mx-auto ${
              isLight ? "text-[#666666]" : "text-[#9E9E9E]"
            }`}
          >
            From quick promotional shoots to complete business content solutions, SHOOTIVE helps brands create engaging visual content with professional production, creative thinking and strategic support.
          </p>
        </motion.div>

        {/* =========================================================================
            2 + 1 PRICING LAYOUT: ROW 1 (TWO WIDE VERTICAL CARDS)
            ========================================================================= */}
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch pt-4">
          {TWO_PACKAGES.map((pkg, idx) => {
            const isPopular = pkg.isPopular;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredId(pkg.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative flex flex-col h-full"
              >
                {/* Floating "Most Popular" Pill Badge (Card 02) */}
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-[#202124] dark:bg-black text-white border border-white/20 shadow-sm">
                      <Flame className="w-3.5 h-3.5 text-[#FF6A00] fill-[#FF6A00]" />
                      <span>Most Popular</span>
                    </span>
                  </div>
                )}

                {/* Card Container: Clean Minimal Styling */}
                <div
                  className={`relative flex-1 rounded-2xl sm:rounded-3xl p-7 sm:p-8 flex flex-col justify-between border transition-all duration-300 ${
                    isLight
                      ? "bg-white border-[#E8E8E8] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#FF6A00]/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 text-[#202124]"
                      : "bg-[#141518] border-[#2A2B30] shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:border-[#FF6A00]/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:-translate-y-1 text-white"
                  }`}
                >
                  <div className="flex flex-col flex-1">
                    {/* Top Row: Plan Name & Number */}
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-xs font-mono font-bold tracking-[0.16em] uppercase px-3 py-1 rounded-full ${
                          isLight
                            ? "bg-[#FFF1E6] text-[#FF6A00] border border-[#FF6A00]/20"
                            : "bg-[#2A1810] text-[#FF6A00] border border-[#FF6A00]/30"
                        }`}
                      >
                        {pkg.tag}
                      </span>
                      <span
                        className={`font-number-bold text-xs font-bold ${
                          isLight ? "text-[#888888]" : "text-[#777777]"
                        }`}
                      >
                        {pkg.number}
                      </span>
                    </div>

                    {/* Circular 3D Illustration Vignette */}
                    <div className="w-full flex justify-center my-3">
                      <div className="w-28 h-28 sm:w-32 sm:h-32 transition-transform duration-300 hover:scale-105">
                        {pkg.renderVignette(isLight)}
                      </div>
                    </div>

                    {/* Title & Tagline */}
                    <div className="text-center mt-1 mb-2">
                      <h3
                        className={`font-feature-title text-2xl font-semibold ${
                          isLight ? "text-[#202124]" : "text-white"
                        }`}
                      >
                        {pkg.title}
                      </h3>
                      <p className="font-feature-title text-xs font-semibold text-[#FF6A00] mt-0.5">
                        {pkg.tagline}
                      </p>
                      <p
                        className={`font-body-text text-xs mt-1.5 leading-relaxed px-2 font-normal ${
                          isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                        }`}
                      >
                        {pkg.description}
                      </p>
                    </div>

                    {/* Price Section */}
                    <div
                      className={`text-center py-3.5 border-y my-3 ${
                        isLight ? "border-[#E8E8E8]" : "border-[#2A2B30]"
                      }`}
                    >
                      <span
                        className={`font-small-label text-[10px] font-bold tracking-[2px] uppercase block mb-0.5 ${
                          isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                        }`}
                      >
                        Total Package Rate
                      </span>

                      <div
                        className={`font-number-bold text-3xl sm:text-4xl font-bold tracking-tight ${
                          isLight ? "text-[#202124]" : "text-white"
                        }`}
                      >
                        {pkg.price}
                      </div>

                      <span
                        className={`font-body-text text-xs font-normal ${
                          isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                        }`}
                      >
                        {pkg.priceNote}
                      </span>
                    </div>

                    {/* Mini Spec Bar */}
                    <div
                      className={`grid grid-cols-2 gap-2 my-2.5 p-2.5 rounded-xl text-xs border ${
                        isLight
                          ? "bg-[#F8F9FB] border-[#E8E8E8] text-[#202124]"
                          : "bg-[#1A1B20] border-[#2A2B30] text-[#B5B5B5]"
                      }`}
                    >
                      <div className="text-center border-r border-current/15">
                        <span className="text-[10px] uppercase tracking-wider block opacity-70">
                          Speed / Time
                        </span>
                        <span className="font-bold flex items-center justify-center gap-1 text-[11px] mt-0.5">
                          <Clock className="w-3 h-3 text-[#FF6A00]" />
                          {pkg.deliverySpeed}
                        </span>
                      </div>
                      <div className="text-center">
                        <span className="text-[10px] uppercase tracking-wider block opacity-70">
                          Crew Size
                        </span>
                        <span className="font-bold flex items-center justify-center gap-1 text-[11px] mt-0.5">
                          <Users className="w-3 h-3 text-[#FF6A00]" />
                          {pkg.teamSize}
                        </span>
                      </div>
                    </div>

                    {/* BONUS HIGHLIGHT BADGE */}
                    {pkg.bonusBadge && (
                      <div
                        className={`mb-3.5 px-3 py-2 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold text-center ${
                          isLight
                            ? "bg-[#FFF1E6] border-[#FF6A00]/25 text-[#FF6A00]"
                            : "bg-[#2A1810] border-[#FF6A00]/30 text-[#FF6A00]"
                        }`}
                      >
                        <Gift className="w-3.5 h-3.5 shrink-0 text-[#FF6A00]" />
                        <span className="text-[11px]">{pkg.bonusBadge}</span>
                      </div>
                    )}

                    {/* Features Checklist */}
                    <div className="mb-4">
                      <span
                        className={`text-[11px] font-bold tracking-[0.16em] uppercase block mb-3 font-['Space_Grotesk',sans-serif] ${
                          isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                        }`}
                      >
                        {pkg.featuresTitle}
                      </span>

                      <ul className="space-y-2.5">
                        {pkg.features.map((feature, fIdx) => (
                          <li
                            key={fIdx}
                            className={`flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug font-medium ${
                              isLight ? "text-[#202124]" : "text-white/90"
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded-full mt-0.5 flex items-center justify-center shrink-0 ${
                                isLight
                                  ? "bg-[#FFF1E6] text-[#FF6A00]"
                                  : "bg-[#2A1810] text-[#FF6A00]"
                              }`}
                            >
                              <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                            </div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card Footnote / Team & Additional Rates */}
                    <div
                      className={`pt-3 border-t text-[11px] space-y-1 mt-auto ${
                        isLight
                          ? "border-[#E8E8E8] text-[#666666]"
                          : "border-[#2A2B30] text-[#9E9E9E]"
                      }`}
                    >
                      {pkg.teamTag && (
                        <p className="font-semibold tracking-wide flex items-center gap-1.5 text-[11px]">
                          <Users className="w-3 h-3 text-[#FF6A00] shrink-0" />
                          <span>{pkg.teamTag}</span>
                        </p>
                      )}
                      {pkg.extraHourRate && (
                        <p className="italic text-[10px]">
                          *Additional Shooting Hours: {pkg.extraHourRate}*
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Checkout CTA Button (Anchored to Bottom) */}
                  <div className="pt-5 mt-auto">
                    <button
                      type="button"
                      onClick={() => handleCheckout(pkg)}
                      className="w-full py-3.5 px-6 rounded-xl font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 bg-[#FF6A00] hover:bg-[#E55F00] text-white shadow-sm hover:shadow-md transition-all cursor-pointer"
                    >
                      <span>{pkg.buttonText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* =========================================================================
            2 + 1 PRICING LAYOUT: ROW 2 (FULL-WIDTH HORIZONTAL BUSINESS SHOOT CARD)
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="w-full max-w-5xl mx-auto mt-8 lg:mt-10"
        >
          <div
            className={`relative rounded-2xl sm:rounded-3xl border transition-all duration-300 p-6 sm:p-8 lg:p-9 ${
              isLight
                ? "bg-white border-[#E8E8E8] shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:border-[#FF6A00]/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] text-[#202124]"
                : "bg-[#141518] border-[#2A2B30] shadow-[0_4px_24px_rgba(0,0,0,0.4)] hover:border-[#FF6A00]/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.6)] text-white"
            }`}
          >
            {/* Top Bar Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E8E8E8] dark:border-[#2A2B30]">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase border ${
                    isLight
                      ? "bg-[#FFF1E6] border-[#FF6A00]/30 text-[#FF6A00]"
                      : "bg-[#2A1810] border-[#FF6A00]/30 text-[#FF6A00]"
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-[#FF6A00]" />
                  <span>GRAND LAUNCH SPECIAL OFFER</span>
                </span>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400">
                  LIMITED SLOTS AVAILABLE
                </span>
              </div>

              {BUSINESS_PKG.extraBadge && (
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-semibold border ${
                    isLight
                      ? "bg-[#F8F9FB] border-[#E8E8E8] text-[#666666]"
                      : "bg-[#1A1B20] border-[#2A2B30] text-[#9E9E9E]"
                  }`}
                >
                  {BUSINESS_PKG.extraBadge}
                </span>
              )}
            </div>

            {/* Main Horizontal 3-Section Grid */}
            <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-stretch">
              {/* -------------------------------------------------------------
                  LEFT SECTION: Package, Pricing & Countdown Timer (lg:col-span-4)
                  ------------------------------------------------------------- */}
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-14 h-14 shrink-0">
                      {BUSINESS_PKG.renderVignette(isLight)}
                    </div>
                    <div>
                      <span
                        className={`text-[10px] font-mono font-bold tracking-[0.16em] uppercase px-2.5 py-0.5 rounded-full ${
                          isLight
                            ? "bg-[#FFF1E6] text-[#FF6A00]"
                            : "bg-[#2A1810] text-[#FF6A00]"
                        }`}
                      >
                        {BUSINESS_PKG.tag}
                      </span>
                      <h3
                        className={`text-xl sm:text-2xl font-bold font-['Space_Grotesk',sans-serif] mt-1 ${
                          isLight ? "text-[#202124]" : "text-white"
                        }`}
                      >
                        {BUSINESS_PKG.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-[#FF6A00] mt-1">
                    {BUSINESS_PKG.tagline}
                  </p>
                  <p
                    className={`text-xs mt-1.5 leading-relaxed ${
                      isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                    }`}
                  >
                    {BUSINESS_PKG.description}
                  </p>

                  {/* Pricing Box */}
                  <div
                    className={`mt-4 p-3.5 rounded-xl border ${
                      isLight
                        ? "bg-[#F8F9FB] border-[#E8E8E8]"
                        : "bg-[#18191E] border-[#2A2B30]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-[10px] uppercase tracking-wider font-semibold ${
                          isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                        }`}
                      >
                        Grand Launch Offer Rate
                      </span>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        SAVE ₹2,001
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`text-sm font-semibold line-through ${
                          isLight ? "text-[#888888]" : "text-[#777777]"
                        }`}
                      >
                        {BUSINESS_PKG.originalPrice}
                      </span>
                      <span
                        className={`font-number-bold text-3xl font-bold tracking-tight ${
                          isLight ? "text-[#202124]" : "text-white"
                        }`}
                      >
                        {BUSINESS_PKG.price}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] block mt-0.5 ${
                        isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                      }`}
                    >
                      {BUSINESS_PKG.priceNote}
                    </span>
                  </div>
                </div>

                {/* Working Countdown Timer */}
                <div className="mt-3">
                  <OfferCountdown isLight={isLight} />
                </div>
              </div>

              {/* -------------------------------------------------------------
                  MIDDLE SECTION: What's Included 2-Column Checklist (lg:col-span-5)
                  ------------------------------------------------------------- */}
              <div
                className={`lg:col-span-5 flex flex-col justify-between lg:border-l lg:pl-8 ${
                  isLight ? "lg:border-[#E8E8E8]" : "lg:border-[#2A2B30]"
                }`}
              >
                <div>
                  <div className="mb-3">
                    <span
                      className={`text-[11px] font-bold tracking-[0.16em] uppercase block font-['Space_Grotesk',sans-serif] ${
                        isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                      }`}
                    >
                      WHAT'S INCLUDED
                    </span>
                    <h4
                      className={`text-sm font-bold font-['Space_Grotesk',sans-serif] mt-0.5 ${
                        isLight ? "text-[#202124]" : "text-white"
                      }`}
                    >
                      8 Strategic Commercial Deliverables
                    </h4>
                  </div>

                  {/* Clean Two-Column Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 pt-1">
                    {BUSINESS_PKG.features.map((feature, fIdx) => (
                      <div
                        key={fIdx}
                        className={`flex items-start gap-2.5 text-xs sm:text-[12.5px] leading-snug font-medium ${
                          isLight ? "text-[#202124]" : "text-white/90"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full mt-0.5 flex items-center justify-center shrink-0 ${
                            isLight
                              ? "bg-[#FFF1E6] text-[#FF6A00]"
                              : "bg-[#2A1810] text-[#FF6A00]"
                          }`}
                        >
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footnote Notice */}
                <div
                  className={`mt-6 pt-3 border-t text-[11px] ${
                    isLight
                      ? "border-[#E8E8E8] text-[#666666]"
                      : "border-[#2A2B30] text-[#9E9E9E]"
                  }`}
                >
                  <p className="italic">
                    {BUSINESS_PKG.mandatoryNotice}
                  </p>
                </div>
              </div>

              {/* -------------------------------------------------------------
                  RIGHT SECTION: Production Details & Booking Button (lg:col-span-3)
                  ------------------------------------------------------------- */}
              <div
                className={`lg:col-span-3 flex flex-col justify-between lg:border-l lg:pl-8 ${
                  isLight ? "lg:border-[#E8E8E8]" : "lg:border-[#2A2B30]"
                }`}
              >
                <div>
                  <span
                    className={`text-[11px] font-bold tracking-[0.16em] uppercase block mb-3 font-['Space_Grotesk',sans-serif] ${
                      isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                    }`}
                  >
                    PRODUCTION DETAILS
                  </span>

                  {/* Details Card */}
                  <div
                    className={`p-4 rounded-xl border space-y-2.5 text-xs ${
                      isLight
                        ? "bg-[#F8F9FB] border-[#E8E8E8] text-[#202124]"
                        : "bg-[#18191E] border-[#2A2B30] text-[#E0E0E0]"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <Users className="w-3.5 h-3.5 text-[#FF6A00] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block">Dedicated Crew</span>
                        <span
                          className={`text-[11px] ${
                            isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                          }`}
                        >
                          2 Leads + Specialized Teams
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 pt-1 border-t border-current/10">
                      <Clock className="w-3.5 h-3.5 text-[#FF6A00] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block">Production Speed</span>
                        <span
                          className={`text-[11px] ${
                            isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                          }`}
                        >
                          Full Sprint / Priority Delivery
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-current/10 space-y-1.5 text-[11px]">
                      <div className="flex items-center gap-1.5 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                        <span>4K Cinema Master Exports</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                        <span>Reels & 16:9 Formats</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                        <span>Raw Video Cloud Access</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                        <span>Brand Scripting & Review</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Booking Button (User-Specified Text) */}
                <div className="pt-5 mt-auto">
                  <button
                    type="button"
                    onClick={() => handleCheckout(BUSINESS_PKG)}
                    className="w-full py-4 px-5 rounded-xl font-bold text-xs sm:text-sm tracking-wide uppercase flex items-center justify-center gap-2 bg-[#FF6A00] hover:bg-[#E55F00] text-white shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    <span>BOOK SLOT FOR YOUR BUSINESS</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* =========================================================================
            04. CUSTOMIZED BUSINESS SOLUTIONS (POWERED BY UNIFIROLABS)
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`mt-14 w-full max-w-5xl rounded-2xl sm:rounded-3xl p-7 sm:p-8 border transition-all duration-300 ${
            isLight
              ? "bg-white border-[#E8E8E8] shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
              : "bg-[#141518] border-[#2A2B30] shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF1E6] dark:bg-[#2A1810] border border-[#FF6A00]/25 text-[#FF6A00] text-[10px] font-bold tracking-widest uppercase mb-3">
                <Layers className="w-3 h-3" />
                <span>04. Customized Business Solutions</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk',sans-serif] tracking-tight">
                One Business. Multiple Possibilities.
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                }`}
              >
                Not every business has the same goals. Through <strong className="text-[#FF6A00]">UNIFIROLABS</strong>, we provide customized digital and creative solutions based on your exact business requirements. Complete digital support under one roof.
              </p>

              {/* Extended Services Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {EXTENDED_SERVICES.map((srv, sIdx) => (
                  <span
                    key={sIdx}
                    className={`text-xs px-3 py-1 rounded-lg border font-medium ${
                      isLight
                        ? "bg-[#F8F9FB] border-[#E8E8E8] text-[#202124]"
                        : "bg-[#18191E] border-[#2A2B30] text-neutral-300"
                    }`}
                  >
                    ✓ {srv}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start lg:items-end justify-center shrink-0 border-t lg:border-t-0 lg:border-l border-current/10 pt-6 lg:pt-0 lg:pl-8">
              <span className="text-xs uppercase tracking-wider font-semibold opacity-70">
                Customized Pricing
              </span>
              <span className="text-xl sm:text-2xl font-bold font-['Space_Grotesk',sans-serif] text-[#FF6A00] mt-1">
                Tailored to Scope
              </span>
              <p
                className={`text-xs mt-1 max-w-xs ${
                  isLight ? "text-[#666666] lg:text-right" : "text-[#9E9E9E] lg:text-right"
                }`}
              >
                Quoted based on your business goals, roadmap &amp; project requirements.
              </p>
              <a
                href={getWhatsAppBookingUrl({ service: "Custom Business Scope" })}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
              >
                <span>Request Custom Scope</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* =========================================================================
            07. IMPORTANT PACKAGE TERMS & CONDITIONS (ACCORDION / CARD)
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`mt-8 w-full max-w-5xl rounded-2xl border transition-all duration-300 overflow-hidden ${
            isLight
              ? "bg-white border-[#E8E8E8] shadow-sm"
              : "bg-[#141518] border-[#2A2B30]"
          }`}
        >
          <button
            type="button"
            onClick={() => setTermsOpen(!termsOpen)}
            className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer hover:bg-neutral-500/5"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FFF1E6] dark:bg-[#2A1810] border border-[#FF6A00]/20 flex items-center justify-center text-[#FF6A00] shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold font-['Space_Grotesk',sans-serif]">
                  Important Package Terms &amp; Conditions
                </h4>
                <p className={`text-xs ${isLight ? "text-[#666666]" : "text-[#9E9E9E]"}`}>
                  Clear, transparent guidelines for bookings, deliverables &amp; schedules (10 items)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#FF6A00] hidden sm:inline">
                {termsOpen ? "Hide Terms" : "View All Terms"}
              </span>
              <div className="w-7 h-7 rounded-full bg-current/5 flex items-center justify-center">
                {termsOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#FF6A00]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#FF6A00]" />
                )}
              </div>
            </div>
          </button>

          <AnimatePresence>
            {termsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className={`px-6 pb-6 pt-2 border-t ${
                  isLight ? "border-[#E8E8E8]" : "border-[#2A2B30]"
                }`}
              >
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-[13px] leading-relaxed list-decimal list-inside">
                  {PACKAGE_TERMS.map((term, tIdx) => (
                    <li
                      key={tIdx}
                      className={`p-2.5 rounded-lg border transition-colors ${
                        isLight
                          ? "bg-[#F8F9FB] border-[#E8E8E8] text-[#202124]"
                          : "bg-[#18191E] border-[#2A2B30] text-[#B5B5B5]"
                      }`}
                    >
                      <span className="font-medium">{term}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* =========================================================================
            BOTTOM BRANDING NOTICE & VENTURE ATTRIBUTION
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mt-14 text-center max-w-2xl mx-auto space-y-2 pt-8 border-t ${
            isLight ? "border-[#E8E8E8]" : "border-[#2A2B30]"
          }`}
        >
          <div
            className={`flex items-center justify-center gap-2 text-sm sm:text-base font-bold font-['Space_Grotesk',sans-serif] ${
              isLight ? "text-[#202124]" : "text-white"
            }`}
          >
            <span className="text-[#FF6A00] tracking-wider">SHOOTIVE</span>
            <span className={isLight ? "text-[#888888]" : "text-white/30"}>•</span>
            <span className={isLight ? "text-[#666666] font-normal italic" : "text-white/80 font-normal italic"}>
              A Creative Venture by UNIFIROLABS
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#FF6A00] font-medium tracking-wide">
            Every Frame. A Story Worth Capturing.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
