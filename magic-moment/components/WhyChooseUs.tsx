"use client";

import React, { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  Camera,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Play,
  Volume2,
  Smartphone,
  Share2,
  Check,
  Users,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { getWhatsAppBookingUrl } from "@/lib/contact";

interface Pillar {
  number: string;
  badge: string;
  stat: string;
  statLabel: string;
  title: string;
  description: string;
  icon: React.ElementType;
  highlights: string[];
}

const PILLARS: Pillar[] = [
  {
    number: "01",
    badge: "RAPID TURNAROUND",
    stat: "Instant Reels", // <-- Updated as requested: removed 10min, made instant reels
    statLabel: "Average on-site delivery & viral export",
    title: "Reels Delivered on the Spot",
    description:
      "Shot, edited, color-graded, and exported right at your venue. Post on Instagram and TikTok while your moment is still happening.",
    icon: Zap,
    highlights: ["On-Site Mobile Editing", "Instant AirDrop / Cloud Transfer", "Real-Time Trend Optimization"],
  },
  {
    number: "02",
    badge: "DEDICATED TEAM",
    stat: "Dedicated Team",
    statLabel: "Experienced Videographers & Editors",
    title: "Dedicated Team of Videographers & Editors",
    description:
      "Having a dedicated in-house team of professional videographers and skilled editors with years of experience across commercial shoots, milestone celebrations, and viral social media content.",
    icon: Users,
    highlights: ["Experienced In-House Videographers", "Professional Color Grading & Motion Editing", "Dedicated End-to-End Creative Direction"],
  },
  {
    number: "03",
    badge: "STUDIO EXCELLENCE",
    stat: "4K 60FPS",
    statLabel: "Ultra HD cinema capture",
    title: "Cinema Gear & Precision Color",
    description:
      "Equipped with top-tier cinema bodies, 3-axis gimbal stabilizers, studio audio, and the latest iPhones for ultra-crisp, high-impact visual aesthetics.",
    icon: Camera,
    highlights: ["Cinema Lenses & True HDR", "3-Axis Motorized Gimbal", "Studio Wireless Audio"],
  },
  {
    number: "04",
    badge: "SEAMLESS EXPERIENCE",
    stat: "100%",
    statLabel: "Transparent flat pricing",
    title: "Transparent Pricing & Instant Booking",
    description:
      "No hidden production fees, no waiting days for quotes. Pick your package, confirm via WhatsApp in under 60 seconds, and we handle the rest.",
    icon: CheckCircle2,
    highlights: ["Instant WhatsApp Booking", "Clear Deliverables & Milestones", "Dedicated Concierge Support"],
  },
];

// Card motion animation variant
const cardMotionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhyChooseUs() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  return (
    <section
      id="why-us"
      className={`relative py-24 sm:py-32 lg:py-36 overflow-hidden transition-colors duration-300 ${
        isLight ? "bg-[#F8FAFC] text-slate-900" : "bg-[#08080A] text-white"
      }`}
    >
      {/* Background Ambient Spotlights (Shootive Solar Palette) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,_rgba(255,122,0,0.1)_0%,_transparent_70%)] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(255,122,0,0.05)_0%,_transparent_70%)] blur-[100px] pointer-events-none" />

      {/* Subtle Micro-Grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#FF7A00 1px, transparent 1px)`,
          backgroundSize: "36px 36px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* =========================================================================
            SECTION HEADER
            ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 shadow-sm border transition-colors duration-300 ${
              isLight
                ? "bg-white border-orange-200/80 text-[#FF7A00]"
                : "bg-white/[0.04] border-white/[0.08] text-[#FF7A00]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
            <span className="text-[11px] font-semibold tracking-[0.24em] uppercase font-['Space_Grotesk',sans-serif]">
              WHY CHOOSE US
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.14] mb-6 font-['Space_Grotesk',sans-serif] ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            More Than Videos.{" "}
            <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] via-[#FFA033] to-[#FF7A00]">
              We Create Experiences.
            </span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal ${
              isLight ? "text-slate-600" : "text-[#A1A1AA]"
            }`}
          >
            We merge cinematic vision with high-speed creator execution. Every frame is
            calibrated for emotional connection, aesthetic elegance, and rapid viral distribution.
          </motion.p>
        </div>

        {/* =========================================================================
            BENTO GRID ARCHITECTURE (Matching Reference Image 2 Format)
            Row 1: Wide Content Card (Pillar 01) + Tall iPhone 16 Pro Reel Mockup
            Row 2: Tall Studio Gear HD Photography + Wide Content Card (Pillar 02)
            Row 3: Wide Content Card (Pillar 03) + Tall 4K Cinema Viewfinder HUD
            Row 4: Tall AirDrop / WhatsApp Mockup + Wide Content Card (Pillar 04)
            ========================================================================= */}
        <div className="space-y-8 lg:space-y-10">

          {/* =====================================================================
              BENTO ROW 1: Pillar 01 (Rapid Turnaround) + iPhone 16 Pro Mockup
              ===================================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Left: Wide Content Card (Pillar 01) */}
            <motion.div
              variants={cardMotionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -6 }}
              style={
                isLight
                  ? {
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      boxShadow: "0 10px 35px rgba(0, 0, 0, 0.05)",
                    }
                  : {
                      backgroundColor: "#111116",
                      borderColor: "rgba(255, 255, 255, 0.08)",
                      boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                    }
              }
              className="lg:col-span-7 group relative flex flex-col justify-between rounded-3xl p-7 sm:p-9 border transition-all duration-300 hover:border-[#FF7A00]/50 hover:shadow-[0_20px_50px_rgba(255,122,0,0.12)] overflow-hidden"
            >
              {/* Background Concentric Radial Rings (Image 2 style) */}
              <div className="absolute -top-12 -right-12 w-64 h-64 pointer-events-none opacity-40">
                <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <circle cx="160" cy="40" r="40" stroke="#FF7A00" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                  <circle cx="160" cy="40" r="80" stroke="#FF7A00" strokeWidth="1" opacity="0.4" />
                  <circle cx="160" cy="40" r="120" stroke="#FF7A00" strokeWidth="1" opacity="0.25" />
                  <circle cx="160" cy="40" r="160" stroke="#FF7A00" strokeWidth="1" opacity="0.15" />
                </svg>
              </div>

              {/* Watermark 01 */}
              <span className="absolute right-6 bottom-4 text-7xl sm:text-8xl font-black font-['Space_Grotesk',sans-serif] opacity-[0.04] select-none pointer-events-none">
                01
              </span>

              <div className="relative z-10">
                {/* Header Tag & Pillar Number */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-[#FF7A00] shadow-sm">
                      <Zap className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF7A00]">
                      {PILLARS[0].badge}
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold font-['Space_Grotesk',sans-serif] text-orange-500/40">
                    01
                  </span>
                </div>

                {/* Big Stat Callout: INSTANT REELS */}
                <div className="mb-5 pb-5 border-b border-current/10">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-['Space_Grotesk',sans-serif] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] to-[#FF5500]">
                    {PILLARS[0].stat}
                  </div>
                  <p className={`text-xs mt-1.5 font-medium ${isLight ? "text-slate-500" : "text-[#A1A1AA]"}`}>
                    {PILLARS[0].statLabel}
                  </p>
                </div>

                {/* Title & Description */}
                <h3 className={`text-2xl sm:text-3xl font-bold font-['Space_Grotesk',sans-serif] tracking-tight mb-3 ${
                  isLight ? "text-slate-900" : "text-white"
                }`}>
                  {PILLARS[0].title}
                </h3>
                <p className={`text-sm sm:text-base leading-relaxed mb-6 max-w-xl ${
                  isLight ? "text-slate-600" : "text-[#B5B5B5]"
                }`}>
                  {PILLARS[0].description}
                </p>

                {/* Key Milestones List */}
                <div className="space-y-2.5 pt-4 border-t border-current/10">
                  {PILLARS[0].highlights.map((point, idx) => (
                    <div key={idx} className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium ${
                      isLight ? "text-slate-700" : "text-[#E4E4E7]"
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shrink-0 shadow-[0_0_6px_#FF7A00]" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Quality Standard Pill */}
              <div className="relative z-10 mt-8 pt-4 border-t border-current/10 flex items-center justify-between text-xs">
                <span className={`font-mono text-[11px] uppercase tracking-wider ${isLight ? "text-slate-400" : "text-white/40"}`}>
                  Shootive Velocity Standard
                </span>
                <span className="text-[#FF7A00] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
                  <span>Explore Workflow</span>
                  <span>→</span>
                </span>
              </div>
            </motion.div>

            {/* Right: Tall iPhone 16 Pro Device Mockup with HD Photography (Image 2 style) */}
            <motion.div
              variants={cardMotionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -6 }}
              style={
                isLight
                  ? {
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      boxShadow: "0 10px 35px rgba(0, 0, 0, 0.05)",
                    }
                  : {
                      backgroundColor: "#111116",
                      borderColor: "rgba(255, 255, 255, 0.08)",
                      boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                    }
              }
              className="lg:col-span-5 group relative rounded-3xl p-6 sm:p-8 border flex flex-col justify-between items-center transition-all duration-300 hover:border-[#FF7A00]/50 hover:shadow-[0_20px_50px_rgba(255,122,0,0.15)] overflow-hidden min-h-[380px]"
            >
              {/* Top ambient glow */}
              <div className="absolute -top-16 -right-16 w-44 h-44 bg-[#FF7A00]/15 rounded-full blur-3xl pointer-events-none" />

              {/* Device Header Pill */}
              <div className="w-full flex items-center justify-between mb-4 z-10">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#FF7A00]" />
                  <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#FF7A00]">
                    iPhone 16 Pro Max • On-Site Rig
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-red-500/10 text-red-500 border border-red-500/20 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span>LIVE REEL</span>
                </span>
              </div>

              {/* 3D Realistic Smartphone Mockup Body */}
              <div className="relative w-full max-w-[280px] h-[340px] rounded-[36px] bg-[#0A0A0E] p-3 shadow-2xl border-4 border-slate-700/60 transition-transform duration-500 group-hover:scale-105 z-10">
                {/* Dynamic Island Pill */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-black z-30 flex items-center justify-end px-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                </div>

                {/* Screen Container with HD Image */}
                <div className="relative w-full h-full rounded-[26px] overflow-hidden bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
                    alt="Professional Cinematography Reel in Action"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* On-screen UI Overlays (Matching Image 2 Podcast Toggle Style) */}
                  <div className="absolute top-8 left-3 right-3 flex items-center justify-between z-20">
                    <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] text-white font-medium flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#FF7A00]" />
                      <span>Audio &amp; 4K Video</span>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                      <Share2 className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Bottom Reel Caption Card inside Phone */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 text-white">
                    <p className="text-[11px] font-bold tracking-tight">Viral Moment Exported #01</p>
                    <p className="text-[9px] text-[#A1A1AA] mt-0.5">AirDrop Ready • 9:16 Cinematic Ultra HD</p>
                    <div className="mt-2 w-full h-1 bg-white/20 rounded-full overflow-hidden">
                      <div className="w-full h-full bg-[#FF7A00]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Metric */}
              <div className="w-full mt-4 text-center z-10">
                <span className={`text-[11px] font-mono ${isLight ? "text-slate-500" : "text-white/60"}`}>
                  Direct to Instagram &amp; TikTok before event wraps
                </span>
              </div>
            </motion.div>
          </div>

          {/* =====================================================================
              BENTO ROW 2: Tall Studio Gear HD Photography + Pillar 02 (Elite Talent)
              ===================================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Left: Tall HD Studio Gear Photo Card (Directly from Reference Image 2 Mic Style) */}
            <motion.div
              variants={cardMotionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -6 }}
              style={
                isLight
                  ? {
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      boxShadow: "0 10px 35px rgba(0, 0, 0, 0.05)",
                    }
                  : {
                      backgroundColor: "#111116",
                      borderColor: "rgba(255, 255, 255, 0.08)",
                      boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                    }
              }
              className="lg:col-span-5 group relative rounded-3xl p-6 sm:p-8 border flex flex-col justify-between transition-all duration-300 hover:border-[#FF7A00]/50 hover:shadow-[0_20px_50px_rgba(255,122,0,0.15)] overflow-hidden min-h-[380px]"
            >
              {/* Full-bleed HD Image Container */}
              <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden mb-5">
                <img
                  src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80"
                  alt="High-Definition Studio Recording Microphone"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                {/* Floating Studio Spec Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono uppercase tracking-wider font-semibold flex items-center gap-1.5">
                    <Volume2 className="w-3 h-3 text-[#FF7A00]" />
                    <span>Studio Acoustic Audio</span>
                  </span>
                </div>

                {/* Soundwave bars overlay */}
                <div className="absolute bottom-3 right-3 flex items-end gap-1 px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/20">
                  <span className="w-1 h-3 bg-[#FF7A00] rounded-full animate-bounce" />
                  <span className="w-1 h-5 bg-white rounded-full animate-pulse" />
                  <span className="w-1 h-4 bg-[#FF7A00] rounded-full animate-bounce" />
                  <span className="w-1 h-2 bg-white rounded-full" />
                </div>
              </div>

              {/* Bottom Info text */}
              <div>
                <h4 className={`text-xl font-bold font-['Space_Grotesk',sans-serif] ${isLight ? "text-slate-900" : "text-white"}`}>
                  Experienced Crew &amp; Studio Gear
                </h4>
                <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${isLight ? "text-slate-600" : "text-[#A1A1AA]"}`}>
                  Our dedicated videographers and editors work with cinema-grade cameras, prime lenses, and studio audio.
                </p>
              </div>
            </motion.div>

            {/* Right: Wide Content Card (Pillar 02 - Elite Talent) */}
            <motion.div
              variants={cardMotionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -6 }}
              style={
                isLight
                  ? {
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      boxShadow: "0 10px 35px rgba(0, 0, 0, 0.05)",
                    }
                  : {
                      backgroundColor: "#111116",
                      borderColor: "rgba(255, 255, 255, 0.08)",
                      boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                    }
              }
              className="lg:col-span-7 group relative flex flex-col justify-between rounded-3xl p-7 sm:p-9 border transition-all duration-300 hover:border-[#FF7A00]/50 hover:shadow-[0_20px_50px_rgba(255,122,0,0.12)] overflow-hidden"
            >
              {/* Background Wave Curves (Image 2 style) */}
              <div className="absolute top-2 right-4 w-72 h-32 pointer-events-none opacity-30">
                <svg viewBox="0 0 300 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M0 50 Q 75 0, 150 50 T 300 50" stroke="#FF7A00" strokeWidth="1.5" fill="none" />
                  <path d="M0 70 Q 75 20, 150 70 T 300 70" stroke="#FF7A00" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.6" />
                </svg>
              </div>

              {/* Watermark 02 */}
              <span className="absolute right-6 bottom-4 text-7xl sm:text-8xl font-black font-['Space_Grotesk',sans-serif] opacity-[0.04] select-none pointer-events-none">
                02
              </span>

              <div className="relative z-10">
                {/* Header Tag & Pillar Number */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-[#FF7A00] shadow-sm">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF7A00]">
                      {PILLARS[1].badge}
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold font-['Space_Grotesk',sans-serif] text-orange-500/40">
                    02
                  </span>
                </div>

                {/* Big Stat Callout: TOP 1% */}
                <div className="mb-5 pb-5 border-b border-current/10">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-['Space_Grotesk',sans-serif] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] to-[#FF5500]">
                    {PILLARS[1].stat}
                  </div>
                  <p className={`text-xs mt-1.5 font-medium ${isLight ? "text-slate-500" : "text-[#A1A1AA]"}`}>
                    {PILLARS[1].statLabel}
                  </p>
                </div>

                {/* Title & Description */}
                <h3 className={`text-2xl sm:text-3xl font-bold font-['Space_Grotesk',sans-serif] tracking-tight mb-3 ${
                  isLight ? "text-slate-900" : "text-white"
                }`}>
                  {PILLARS[1].title}
                </h3>
                <p className={`text-sm sm:text-base leading-relaxed mb-6 max-w-xl ${
                  isLight ? "text-slate-600" : "text-[#B5B5B5]"
                }`}>
                  {PILLARS[1].description}
                </p>

                {/* Highlights */}
                <div className="space-y-2.5 pt-4 border-t border-current/10">
                  {PILLARS[1].highlights.map((point, idx) => (
                    <div key={idx} className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium ${
                      isLight ? "text-slate-700" : "text-[#E4E4E7]"
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shrink-0 shadow-[0_0_6px_#FF7A00]" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom standard pill */}
              <div className="relative z-10 mt-8 pt-4 border-t border-current/10 flex items-center justify-between text-xs">
                <span className={`font-mono text-[11px] uppercase tracking-wider ${isLight ? "text-slate-400" : "text-white/40"}`}>
                  Dedicated Creative Crew
                </span>
                <span className="text-[#FF7A00] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
                  <span>Meet Our Team</span>
                  <span>→</span>
                </span>
              </div>
            </motion.div>
          </div>

          {/* =====================================================================
              BENTO ROW 3: Pillar 03 (Studio Excellence) + 4K Cinema Viewfinder HUD
              ===================================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Left: Wide Content Card (Pillar 03 - Studio Excellence) */}
            <motion.div
              variants={cardMotionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -6 }}
              style={
                isLight
                  ? {
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      boxShadow: "0 10px 35px rgba(0, 0, 0, 0.05)",
                    }
                  : {
                      backgroundColor: "#111116",
                      borderColor: "rgba(255, 255, 255, 0.08)",
                      boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                    }
              }
              className="lg:col-span-7 group relative flex flex-col justify-between rounded-3xl p-7 sm:p-9 border transition-all duration-300 hover:border-[#FF7A00]/50 hover:shadow-[0_20px_50px_rgba(255,122,0,0.12)] overflow-hidden"
            >
              {/* Background Sparkle Star (Image 2 style) */}
              <div className="absolute top-4 right-8 w-28 h-28 pointer-events-none opacity-25">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M50 0 C50 25 75 50 100 50 C75 50 50 75 50 100 C50 75 25 50 0 50 C25 50 50 25 50 0 Z" fill="#FF7A00" />
                </svg>
              </div>

              {/* Watermark 03 */}
              <span className="absolute right-6 bottom-4 text-7xl sm:text-8xl font-black font-['Space_Grotesk',sans-serif] opacity-[0.04] select-none pointer-events-none">
                03
              </span>

              <div className="relative z-10">
                {/* Header Tag & Pillar Number */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-[#FF7A00] shadow-sm">
                      <Camera className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF7A00]">
                      {PILLARS[2].badge}
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold font-['Space_Grotesk',sans-serif] text-orange-500/40">
                    03
                  </span>
                </div>

                {/* Big Stat Callout: 4K 60FPS */}
                <div className="mb-5 pb-5 border-b border-current/10">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-['Space_Grotesk',sans-serif] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] to-[#FF5500]">
                    {PILLARS[2].stat}
                  </div>
                  <p className={`text-xs mt-1.5 font-medium ${isLight ? "text-slate-500" : "text-[#A1A1AA]"}`}>
                    {PILLARS[2].statLabel}
                  </p>
                </div>

                {/* Title & Description */}
                <h3 className={`text-2xl sm:text-3xl font-bold font-['Space_Grotesk',sans-serif] tracking-tight mb-3 ${
                  isLight ? "text-slate-900" : "text-white"
                }`}>
                  {PILLARS[2].title}
                </h3>
                <p className={`text-sm sm:text-base leading-relaxed mb-6 max-w-xl ${
                  isLight ? "text-slate-600" : "text-[#B5B5B5]"
                }`}>
                  {PILLARS[2].description}
                </p>

                {/* Highlights */}
                <div className="space-y-2.5 pt-4 border-t border-current/10">
                  {PILLARS[2].highlights.map((point, idx) => (
                    <div key={idx} className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium ${
                      isLight ? "text-slate-700" : "text-[#E4E4E7]"
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shrink-0 shadow-[0_0_6px_#FF7A00]" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom pill */}
              <div className="relative z-10 mt-8 pt-4 border-t border-current/10 flex items-center justify-between text-xs">
                <span className={`font-mono text-[11px] uppercase tracking-wider ${isLight ? "text-slate-400" : "text-white/40"}`}>
                  Shootive Production Specs
                </span>
                <span className="text-[#FF7A00] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
                  <span>See Hardware Stack</span>
                  <span>→</span>
                </span>
              </div>
            </motion.div>

            {/* Right: Tall 4K Cinema Camera HUD Viewfinder Card */}
            <motion.div
              variants={cardMotionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -6 }}
              style={
                isLight
                  ? {
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      boxShadow: "0 10px 35px rgba(0, 0, 0, 0.05)",
                    }
                  : {
                      backgroundColor: "#111116",
                      borderColor: "rgba(255, 255, 255, 0.08)",
                      boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                    }
              }
              className="lg:col-span-5 group relative rounded-3xl p-6 sm:p-8 border flex flex-col justify-between transition-all duration-300 hover:border-[#FF7A00]/50 hover:shadow-[0_20px_50px_rgba(255,122,0,0.15)] overflow-hidden min-h-[380px]"
            >
              {/* Full-bleed HD Cinematography Viewfinder */}
              <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden mb-5">
                <img
                  src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80"
                  alt="Cinema Camera 4K Live Viewfinder"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Viewfinder Crosshair & HUD Lines */}
                <div className="absolute inset-4 border border-white/30 rounded-lg pointer-events-none flex flex-col justify-between p-3">
                  <div className="flex justify-between items-center text-[10px] font-mono text-white/90">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                      <span className="font-bold text-red-400">REC [4K 60]</span>
                    </span>
                    <span>1/120 • F1.8 • ISO 400</span>
                  </div>

                  {/* Center Target Box */}
                  <div className="self-center w-8 h-8 border border-white/60 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#FF7A00] rounded-full" />
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-white/80">
                    <span>HDR 10-BIT • 4:2:2</span>
                    <span>WB: 5600K</span>
                  </div>
                </div>
              </div>

              {/* Bottom text */}
              <div>
                <h4 className={`text-xl font-bold font-['Space_Grotesk',sans-serif] ${isLight ? "text-slate-900" : "text-white"}`}>
                  Cinematic Sensor &amp; Precision Optics
                </h4>
                <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${isLight ? "text-slate-600" : "text-[#A1A1AA]"}`}>
                  Engineered with cinema lenses and HDR color rendering so your footage looks like a high-budget commercial.
                </p>
              </div>
            </motion.div>
          </div>

          {/* =====================================================================
              BENTO ROW 4: Tall AirDrop/Instant Booking Mockup + Pillar 04 (Seamless Experience)
              ===================================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Left: Tall iPad Tablet Mockup with WhatsApp & AirDrop Delivery */}
            <motion.div
              variants={cardMotionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -6 }}
              style={
                isLight
                  ? {
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      boxShadow: "0 10px 35px rgba(0, 0, 0, 0.05)",
                    }
                  : {
                      backgroundColor: "#111116",
                      borderColor: "rgba(255, 255, 255, 0.08)",
                      boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                    }
              }
              className="lg:col-span-5 group relative rounded-3xl p-6 sm:p-8 border flex flex-col justify-between transition-all duration-300 hover:border-[#FF7A00]/50 hover:shadow-[0_20px_50px_rgba(255,122,0,0.15)] overflow-hidden min-h-[380px]"
            >
              {/* Tablet screen container with HD Team photo */}
              <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden mb-5">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Seamless WhatsApp Booking & Instant AirDrop"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30" />

                {/* Floating WhatsApp Instant Confirmation Pill */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <div className="px-3 py-1.5 rounded-full bg-emerald-500/90 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-lg">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>WhatsApp Confirmed in 60s</span>
                  </div>
                </div>

                {/* Bottom Delivery AirDrop Status */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-2xl bg-black/80 backdrop-blur-md border border-white/20 text-white">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>AirDrop to Client</span>
                    <span className="text-[#FF7A00]">100% Completed</span>
                  </div>
                  <div className="mt-2 w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-[#FF7A00]" />
                  </div>
                </div>
              </div>

              {/* Bottom text */}
              <div>
                <h4 className={`text-xl font-bold font-['Space_Grotesk',sans-serif] ${isLight ? "text-slate-900" : "text-white"}`}>
                  Zero Friction • Zero Hidden Charges
                </h4>
                <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${isLight ? "text-slate-600" : "text-[#A1A1AA]"}`}>
                  Book directly with transparent pricing and get your finished videos exported right to your phone.
                </p>
              </div>
            </motion.div>

            {/* Right: Wide Content Card (Pillar 04 - Seamless Experience) */}
            <motion.div
              variants={cardMotionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -6 }}
              style={
                isLight
                  ? {
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      boxShadow: "0 10px 35px rgba(0, 0, 0, 0.05)",
                    }
                  : {
                      backgroundColor: "#111116",
                      borderColor: "rgba(255, 255, 255, 0.08)",
                      boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                    }
              }
              className="lg:col-span-7 group relative flex flex-col justify-between rounded-3xl p-7 sm:p-9 border transition-all duration-300 hover:border-[#FF7A00]/50 hover:shadow-[0_20px_50px_rgba(255,122,0,0.12)] overflow-hidden"
            >
              {/* Background Geometric Grid Dots */}
              <div className="absolute top-4 right-8 w-44 h-28 pointer-events-none opacity-20">
                <svg viewBox="0 0 160 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <circle cx="20" cy="20" r="3" fill="#FF7A00" />
                  <circle cx="60" cy="20" r="3" fill="#FF7A00" />
                  <circle cx="100" cy="20" r="3" fill="#FF7A00" />
                  <circle cx="140" cy="20" r="3" fill="#FF7A00" />
                  <circle cx="20" cy="60" r="3" fill="#FF7A00" />
                  <circle cx="60" cy="60" r="3" fill="#FF7A00" />
                  <circle cx="100" cy="60" r="3" fill="#FF7A00" />
                  <circle cx="140" cy="60" r="3" fill="#FF7A00" />
                  <line x1="20" y1="20" x2="140" y2="20" stroke="#FF7A00" strokeWidth="1" strokeDasharray="4 4" />
                </svg>
              </div>

              {/* Watermark 04 */}
              <span className="absolute right-6 bottom-4 text-7xl sm:text-8xl font-black font-['Space_Grotesk',sans-serif] opacity-[0.04] select-none pointer-events-none">
                04
              </span>

              <div className="relative z-10">
                {/* Header Tag & Pillar Number */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-[#FF7A00] shadow-sm">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF7A00]">
                      {PILLARS[3].badge}
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold font-['Space_Grotesk',sans-serif] text-orange-500/40">
                    04
                  </span>
                </div>

                {/* Big Stat Callout: 100% */}
                <div className="mb-5 pb-5 border-b border-current/10">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-['Space_Grotesk',sans-serif] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] to-[#FF5500]">
                    {PILLARS[3].stat}
                  </div>
                  <p className={`text-xs mt-1.5 font-medium ${isLight ? "text-slate-500" : "text-[#A1A1AA]"}`}>
                    {PILLARS[3].statLabel}
                  </p>
                </div>

                {/* Title & Description */}
                <h3 className={`text-2xl sm:text-3xl font-bold font-['Space_Grotesk',sans-serif] tracking-tight mb-3 ${
                  isLight ? "text-slate-900" : "text-white"
                }`}>
                  {PILLARS[3].title}
                </h3>
                <p className={`text-sm sm:text-base leading-relaxed mb-6 max-w-xl ${
                  isLight ? "text-slate-600" : "text-[#B5B5B5]"
                }`}>
                  {PILLARS[3].description}
                </p>

                {/* Highlights */}
                <div className="space-y-2.5 pt-4 border-t border-current/10">
                  {PILLARS[3].highlights.map((point, idx) => (
                    <div key={idx} className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium ${
                      isLight ? "text-slate-700" : "text-[#E4E4E7]"
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shrink-0 shadow-[0_0_6px_#FF7A00]" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom pill */}
              <div className="relative z-10 mt-8 pt-4 border-t border-current/10 flex items-center justify-between text-xs">
                <span className={`font-mono text-[11px] uppercase tracking-wider ${isLight ? "text-slate-400" : "text-white/40"}`}>
                  Shootive Booking Guarantee
                </span>
                <span className="text-[#FF7A00] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
                  <span>Confirm Package</span>
                  <span>→</span>
                </span>
              </div>
            </motion.div>
          </div>

        </div>

        {/* =========================================================================
            SLEEK ACTION RIBBON (CLEAN & MINIMALIST)
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={
            isLight
              ? {
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E2E8F0",
                  boxShadow: "0 15px 40px rgba(0, 0, 0, 0.05)",
                }
              : {
                  backgroundColor: "#141419",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                }
          }
          className="why-us-ribbon mt-16 sm:mt-20 rounded-3xl p-6 sm:p-8 border flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-[#FF7A00]/15 border border-[#FF7A00]/30 items-center justify-center text-[#FF7A00] shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className={`text-lg sm:text-xl font-bold font-['Space_Grotesk',sans-serif] ${
                isLight ? "text-slate-900" : "text-white"
              }`}>
                Ready to elevate your visual story?
              </h4>
              <p className={`text-xs sm:text-sm mt-0.5 ${
                isLight ? "text-slate-600" : "text-[#A1A1AA]"
              }`}>
                Book a certified creator in 60 seconds. Flat packages, zero hassle.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full md:w-auto">
            <a
              href="#packages"
              className={`py-3 px-6 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 border ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800"
                  : "bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.12] text-white"
              }`}
            >
              Explore Packages
            </a>
            <a
              href={getWhatsAppBookingUrl({ service: "Why Choose Us Consultation" })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 py-3 px-6 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF5500] hover:from-[#FFA033] hover:to-[#FF6B00] text-black font-extrabold text-xs sm:text-sm shadow-lg shadow-[#FF7A00]/25 transition-all duration-300 hover:scale-105"
            >
              <span className="text-black font-extrabold">GET STARTED</span>
              <ArrowRight className="w-4 h-4 text-black stroke-[2.5]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { WhyChooseUs };
