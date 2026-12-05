"use client";

import React, { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { getWhatsAppBookingUrl } from "@/lib/contact";

interface ProcessStep {
  number: string;
  stepLabel: string;
  title: string;
  phase: string;
  description: string;
  deliverables: string[];
  renderIllustration: (isLight: boolean, isActive: boolean) => React.ReactNode;
}

// =========================================================================
// 3D ISOMETRIC ILLUSTRATIONS (Crafted for each step)
// =========================================================================

// Step 1: Discover (3D Radar Scanner & Insight Moodboard)
function IllustrationDiscover({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 140 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="discGlow" cx="50%" cy="50%" r="50%">
          <stop stopColor="#FF7A00" stopOpacity={isActive ? "0.35" : "0.15"} />
          <stop offset="1" stopColor="#FF7A00" stopOpacity="0" />
        </radialGradient>
        <filter id="shadow3D1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#FF7A00" floodOpacity={isActive ? 0.35 : 0.15} />
        </filter>
      </defs>
      <circle cx="70" cy="55" r="42" fill="url(#discGlow)" />
      
      <g filter="url(#shadow3D1)">
        {/* Isometric base moodboard tile */}
        <polygon points="70,90 112,68 70,46 28,68" fill={isLight ? "#F1F5F9" : "#1A1A24"} stroke={isActive ? "#FF7A00" : isLight ? "#CBD5E1" : "#333344"} strokeWidth="1.5" />
        <polygon points="56,72 78,60 66,53 44,65" fill={isActive ? "#FF7A00" : isLight ? "#E2E8F0" : "#262636"} opacity={isActive ? 0.45 : 0.8} />
        <polygon points="82,66 102,56 92,51 72,61" fill={isLight ? "#CBD5E1" : "#2A2A3C"} />
        
        {/* 3D Floating Scanner Lens */}
        <g transform={isActive ? "translate(0, -4)" : "translate(0, 0)"} className="transition-transform duration-300">
          <ellipse cx="70" cy="42" rx="26" ry="13" fill={isLight ? "#FFFFFF" : "#121218"} stroke="#FF7A00" strokeWidth="2" />
          <ellipse cx="70" cy="42" rx="18" ry="9" fill={isActive ? "#FF7A00" : isLight ? "#FFF3EB" : "#2A180E"} fillOpacity={isActive ? "0.3" : "0.5"} stroke="#FF7A00" strokeWidth="1" strokeDasharray="3 3" />
          
          <line x1="70" y1="33" x2="70" y2="51" stroke="#FF7A00" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="52" y1="42" x2="88" y2="42" stroke="#FF7A00" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="70" cy="42" r="3" fill="#FF7A00" />
          
          {/* Light projection beams */}
          <path d="M50 42 L36 65" stroke="#FF7A00" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.6" />
          <path d="M90 42 L104 65" stroke="#FF7A00" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.6" />
          <path d="M70 51 L70 90" stroke="#FF7A00" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.8" />
        </g>
      </g>
      <circle cx="106" cy="30" r="3" fill="#FF7A00" />
      <circle cx="34" cy="38" r="2" fill="#FF7A00" opacity="0.7" />
    </svg>
  );
}

// Step 2: Plan (3D Isometric Storyboard Tablet & Script Stylus)
function IllustrationPlan({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 140 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="planGlow" cx="50%" cy="50%" r="50%">
          <stop stopColor="#FF7A00" stopOpacity={isActive ? "0.35" : "0.15"} />
          <stop offset="1" stopColor="#FF7A00" stopOpacity="0" />
        </radialGradient>
        <filter id="shadow3D2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#FF7A00" floodOpacity={isActive ? 0.35 : 0.15} />
        </filter>
      </defs>
      <circle cx="70" cy="55" r="42" fill="url(#planGlow)" />
      
      <g filter="url(#shadow3D2)">
        {/* Isometric Tablet base */}
        <polygon points="70,92 114,70 70,48 26,70" fill={isLight ? "#F1F5F9" : "#1A1A24"} stroke={isActive ? "#FF7A00" : isLight ? "#CBD5E1" : "#333344"} strokeWidth="1.5" />
        <polygon points="70,88 110,68 70,52 30,68" fill={isLight ? "#FFFFFF" : "#121218"} />
        
        {/* Storyboard Panels on screen */}
        <polygon points="46,65 60,57 54,53 40,61" fill={isActive ? "#FF7A00" : isLight ? "#E2E8F0" : "#262636"} opacity={isActive ? 0.45 : 0.8} />
        <polygon points="68,65 82,57 76,53 62,61" fill={isLight ? "#E2E8F0" : "#262636"} />
        <polygon points="56,75 70,67 64,63 50,71" fill={isLight ? "#E2E8F0" : "#262636"} />
        <polygon points="78,75 92,67 86,63 72,71" fill={isActive ? "#FF7A00" : isLight ? "#E2E8F0" : "#262636"} opacity={isActive ? 0.45 : 0.8} />
        
        {/* 3D Stylus */}
        <g transform={isActive ? "translate(0, -4)" : "translate(0, 0)"} className="transition-transform duration-300">
          <polygon points="85,30 92,34 68,66 63,63" fill={isLight ? "#0F172A" : "#FFFFFF"} stroke="#FF7A00" strokeWidth="1" />
          <polygon points="63,63 68,66 59,71" fill="#FF7A00" />
          <circle cx="88" cy="32" r="2.5" fill="#FF7A00" />
        </g>
        
        {/* Caliper indicator */}
        <line x1="38" y1="76" x2="65" y2="87" stroke="#FF7A00" strokeWidth="2" strokeLinecap="round" />
        <circle cx="65" cy="87" r="2.5" fill="#FF7A00" />
      </g>
      <circle cx="112" cy="44" r="3" fill="#FF7A00" />
    </svg>
  );
}

// Step 3: Create (3D Cinema Camera on Active Studio Stage)
function IllustrationCreate({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 140 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="createGlow" cx="50%" cy="50%" r="50%">
          <stop stopColor="#FF7A00" stopOpacity={isActive ? "0.35" : "0.15"} />
          <stop offset="1" stopColor="#FF7A00" stopOpacity="0" />
        </radialGradient>
        <filter id="shadow3D3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#FF7A00" floodOpacity={isActive ? 0.35 : 0.15} />
        </filter>
      </defs>
      <circle cx="70" cy="55" r="42" fill="url(#createGlow)" />
      
      <g filter="url(#shadow3D3)">
        {/* Isometric Stage Podium */}
        <polygon points="70,94 114,72 70,50 26,72" fill={isLight ? "#F1F5F9" : "#1A1A24"} stroke={isActive ? "#FF7A00" : isLight ? "#CBD5E1" : "#333344"} strokeWidth="1.5" />
        <polygon points="70,90 110,70 70,54 30,70" fill={isLight ? "#FFFFFF" : "#121218"} />
        
        {/* Studio Spotlight Cone */}
        <polygon points="38,28 92,74 62,84" fill="#FF7A00" opacity={isActive ? "0.22" : "0.12"} />
        
        {/* 3D Cinema Camera Rig */}
        <g transform={isActive ? "translate(0, -4)" : "translate(0, 0)"} className="transition-transform duration-300">
          <line x1="70" y1="68" x2="54" y2="84" stroke={isLight ? "#334155" : "#64748B"} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="70" y1="68" x2="70" y2="86" stroke={isLight ? "#475569" : "#94A3B8"} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="70" y1="68" x2="86" y2="84" stroke={isLight ? "#334155" : "#64748B"} strokeWidth="2.5" strokeLinecap="round" />
          
          {/* Cinema Camera Body */}
          <rect x="56" y="42" width="28" height="20" rx="4" fill={isLight ? "#0F172A" : "#1E1E28"} stroke="#FF7A00" strokeWidth="1.5" />
          <path d="M84 46 L96 42 L96 58 L84 54 Z" fill={isLight ? "#1E293B" : "#0D0D12"} stroke="#FF7A00" strokeWidth="1.2" />
          <ellipse cx="96" cy="50" rx="3" ry="8" fill="#FF7A00" />
          
          <path d="M62 42 L62 34 L78 34 L78 42" fill="none" stroke={isLight ? "#475569" : "#CBD5E1"} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="62" cy="48" r="2.5" fill="#EF4444" />
        </g>
      </g>
      <circle cx="116" cy="38" r="3" fill="#FF7A00" />
    </svg>
  );
}

// Step 4: Deliver (3D Master Reel Vault & Broadcast Waves)
function IllustrationDeliver({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 140 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="delivGlow" cx="50%" cy="50%" r="50%">
          <stop stopColor="#FF7A00" stopOpacity={isActive ? "0.35" : "0.15"} />
          <stop offset="1" stopColor="#FF7A00" stopOpacity="0" />
        </radialGradient>
        <filter id="shadow3D4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#FF7A00" floodOpacity={isActive ? 0.35 : 0.15} />
        </filter>
      </defs>
      <circle cx="70" cy="55" r="42" fill="url(#delivGlow)" />
      
      <g filter="url(#shadow3D4)">
        {/* Isometric Pedestal */}
        <polygon points="70,94 114,72 70,50 26,72" fill={isLight ? "#F1F5F9" : "#1A1A24"} stroke={isActive ? "#FF7A00" : isLight ? "#CBD5E1" : "#333344"} strokeWidth="1.5" />
        <polygon points="70,90 110,70 70,54 30,70" fill={isLight ? "#FFFFFF" : "#121218"} />
        
        {/* 3D Film Reel Cylinder */}
        <g transform={isActive ? "translate(0, -5)" : "translate(0, 0)"} className="transition-transform duration-300">
          <ellipse cx="70" cy="58" rx="22" ry="11" fill={isLight ? "#0F172A" : "#1A1A26"} stroke="#FF7A00" strokeWidth="2" />
          <rect x="48" y="46" width="44" height="12" fill={isLight ? "#1E293B" : "#14141E"} />
          <ellipse cx="70" cy="46" rx="22" ry="11" fill={isLight ? "#FFFFFF" : "#0A0A0F"} stroke="#FF7A00" strokeWidth="2" />
          
          <polygon points="66,41 78,46 66,51" fill="#FF7A00" />
          
          {/* Outgoing Broadcast Arcs */}
          <path d="M94 34 A18 18 0 0 1 108 54" fill="none" stroke="#FF7A00" strokeWidth="2" strokeLinecap="round" opacity={isActive ? "1" : "0.7"} />
          <path d="M100 28 A26 26 0 0 1 116 54" fill="none" stroke="#FF7A00" strokeWidth="2" strokeLinecap="round" opacity={isActive ? "0.8" : "0.4"} />
          
          {/* Master Verified Checkmark Badge */}
          <circle cx="44" cy="38" r="7.5" fill="#FF7A00" />
          <path d="M41 38 L43 40 L47 35.5" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <circle cx="28" cy="34" r="2.5" fill="#FF7A00" opacity="0.6" />
    </svg>
  );
}

// =========================================================================
// PROCESS STEPS CONFIGURATION
// =========================================================================

const steps: ProcessStep[] = [
  {
    number: "01",
    stepLabel: "STEP 01",
    title: "Discover",
    phase: "Discovery & Vision",
    description:
      "We begin by understanding your vision, goals and the story you want to tell.",
    deliverables: [
      "Creative Brief & Alignment",
      "Audience & Market Research",
      "Visual Style & Moodboard",
    ],
    renderIllustration: (isLight, isActive) => <IllustrationDiscover isLight={isLight} isActive={isActive} />,
  },
  {
    number: "02",
    stepLabel: "STEP 02",
    title: "Plan",
    phase: "Pre-Production & Script",
    description:
      "Our team develops creative concepts, storyboards and a detailed production plan.",
    deliverables: [
      "Concept & Scriptwriting",
      "Storyboarding & Shot Lists",
      "Logistics & Production Schedule",
    ],
    renderIllustration: (isLight, isActive) => <IllustrationPlan isLight={isLight} isActive={isActive} />,
  },
  {
    number: "03",
    stepLabel: "STEP 03",
    title: "Create",
    phase: "Production & Shoot",
    description:
      "We capture stunning footage and produce high-quality visual content.",
    deliverables: [
      "Cinematic 4K/8K Capture",
      "Master Lighting & Pro Audio",
      "Dynamic Camera & Drone Direction",
    ],
    renderIllustration: (isLight, isActive) => <IllustrationCreate isLight={isLight} isActive={isActive} />,
  },
  {
    number: "04",
    stepLabel: "STEP 04",
    title: "Deliver",
    phase: "Post-Production & Polish",
    description:
      "Professional editing, color grading and delivery of polished final experiences.",
    deliverables: [
      "Editorial Cut & Cinematic Polish",
      "Cinematic Color Grading",
      "Multi-Platform Master Deliverables",
    ],
    renderIllustration: (isLight, isActive) => <IllustrationDeliver isLight={isLight} isActive={isActive} />,
  },
];

// Framer Motion animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Process() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  return (
    <section
      id="process"
      className={`process-section relative py-24 sm:py-32 overflow-hidden scroll-mt-20 transition-colors duration-300 ${
        isLight ? "bg-[#F8FAFC] text-slate-900" : "bg-[#08080A] text-white"
      }`}
      aria-label="Our Production Process"
    >
      {/* Background Decorative Accents */}
      <div
        className={`absolute inset-0 [background-size:32px_32px] pointer-events-none transition-opacity duration-300 ${
          isLight
            ? "bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] opacity-50"
            : "bg-[radial-gradient(#383838_1px,transparent_1px)] opacity-20"
        }`}
      />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FF7A00]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FF7A00]/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ========================================================= */}
        {/* SECTION HEADER                                            */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          {/* Eyebrow Pill */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-[#FF7A00] mb-5 shadow-sm border transition-colors duration-300 ${
              isLight
                ? "bg-white border-orange-200/80"
                : "bg-[#111116]/90 border-white/[0.08]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
            <span>How We Work</span>
          </div>

          {/* Headline */}
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-['Space_Grotesk',sans-serif] tracking-tight leading-[1.15] ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            From Your Idea to the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] via-[#FFA033] to-[#FF7A00]">
              Final Frame.
            </span>
          </h2>

          {/* Subheading */}
          <p
            className={`mt-5 text-base sm:text-lg leading-relaxed ${
              isLight ? "text-slate-600" : "text-[#B5B5B5]"
            }`}
          >
            Our disciplined four-step creative pipeline ensures visionary storytelling,
            frictionless collaboration, and cinematic excellence from concept to delivery.
          </p>
        </motion.div>

        {/* ========================================================= */}
        {/* DESKTOP TIMELINE ARCHITECTURE (Inspired by Reference Image 2) */}
        {/* 1. Floating Cards with Downward Pointing Connectors       */}
        {/* 2. Connected Horizontal Timeline Track with Nodes         */}
        {/* 3. Bold Milestone Numbers (01, 02, 03, 04) Below Nodes     */}
        {/* ========================================================= */}
        <div className="hidden lg:block relative pb-6">
          {/* STEP 1: The 4 Floating Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-4 gap-6 xl:gap-8 relative z-20 items-stretch"
          >
            {steps.map((step, index) => {
              const isActive = hoveredStep === index;

              return (
                <motion.div
                  key={step.number}
                  variants={cardVariants}
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                  className="flex flex-col group relative cursor-pointer"
                >
                  {/* Card Container: Clean White Card in Light Mode, Obsidian in Dark Mode */}
                  <div
                    style={
                      isLight
                        ? {
                            backgroundColor: "#FFFFFF",
                            borderColor: isActive ? "#FF7A00" : "#E2E8F0",
                            boxShadow: isActive
                              ? "0 22px 50px rgba(255, 122, 0, 0.18), 0 0 25px rgba(255, 122, 0, 0.12)"
                              : "0 10px 30px rgba(0, 0, 0, 0.05)",
                          }
                        : {
                            backgroundColor: "#111116",
                            borderColor: isActive ? "#FF7A00" : "rgba(255, 255, 255, 0.08)",
                            boxShadow: isActive
                              ? "0 22px 50px rgba(255, 122, 0, 0.25), 0 0 30px rgba(255, 122, 0, 0.15)"
                              : "0 15px 40px rgba(0, 0, 0, 0.6)",
                          }
                    }
                    className={`relative flex-1 flex flex-col justify-between rounded-3xl p-6 xl:p-7 border transition-all duration-300 ease-out ${
                      isActive ? "-translate-y-3 scale-[1.02]" : "hover:-translate-y-1"
                    }`}
                  >
                    <div>
                      {/* Top Row: Phase Tag & Step Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border transition-colors duration-300 ${
                            isActive
                              ? "text-[#FF7A00] bg-orange-500/10 border-[#FF7A00]/40 font-bold"
                              : isLight
                              ? "text-slate-600 bg-slate-100 border-slate-200"
                              : "text-[#B5B5B5] bg-white/[0.04] border-white/[0.08]"
                          }`}
                        >
                          {step.stepLabel}
                        </span>

                        <span
                          className={`text-[11px] font-mono tracking-wider transition-colors duration-300 ${
                            isActive
                              ? "text-[#FF7A00] font-semibold"
                              : isLight
                              ? "text-slate-400"
                              : "text-white/30"
                          }`}
                        >
                          {step.phase}
                        </span>
                      </div>

                      {/* 3D Isometric Illustration Stage */}
                      <div className="w-full h-28 flex items-center justify-center my-2 transition-transform duration-300 group-hover:scale-105">
                        {step.renderIllustration(isLight, isActive)}
                      </div>

                      {/* Step Title */}
                      <h3
                        className={`text-2xl font-bold font-['Space_Grotesk',sans-serif] tracking-tight mb-2.5 transition-colors duration-300 ${
                          isActive
                            ? "text-[#FF7A00]"
                            : isLight
                            ? "text-slate-900"
                            : "text-white"
                        }`}
                      >
                        {step.title}
                      </h3>

                      {/* Step Description */}
                      <p
                        className={`text-sm leading-relaxed mb-5 transition-colors duration-300 ${
                          isLight ? "text-slate-600" : "text-[#B5B5B5]"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>

                    {/* Key Milestones List */}
                    <div
                      className={`pt-4 border-t space-y-2.5 transition-colors duration-300 ${
                        isLight ? "border-slate-100" : "border-white/[0.08]"
                      }`}
                    >
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#FF7A00] font-bold">
                        Key Milestones
                      </p>
                      {step.deliverables.map((item, i) => (
                        <div
                          key={i}
                          className={`flex items-start gap-2 text-xs transition-colors duration-300 ${
                            isLight ? "text-slate-700" : "text-[#B5B5B5]"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 transition-transform duration-300 ${
                              isActive ? "bg-[#FF7A00] scale-125 shadow-[0_0_8px_#FF7A00]" : "bg-[#FF7A00]/80"
                            }`}
                          />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Downward Speech-Bubble Pointer Arrow (Directly from Reference Image 2) */}
                    <div
                      style={{
                        backgroundColor: isLight ? "#FFFFFF" : "#111116",
                        borderBottomColor: isActive ? "#FF7A00" : isLight ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)",
                        borderRightColor: isActive ? "#FF7A00" : isLight ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)",
                      }}
                      className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rotate-45 border-b border-r transition-colors duration-300"
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* STEP 2: Vertical Connector Stems Leading Down to Timeline */}
          <div className="grid grid-cols-4 gap-6 xl:gap-8 relative z-10 pt-2 pb-1">
            {steps.map((_, index) => {
              const isActive = hoveredStep === index;
              return (
                <div key={index} className="flex justify-center items-center h-8">
                  <div
                    className={`w-[2.5px] h-full transition-all duration-300 ${
                      isActive
                        ? "bg-[#FF7A00] shadow-[0_0_10px_#FF7A00] scale-y-110"
                        : isLight
                        ? "bg-slate-300"
                        : "bg-[#33333E]"
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* STEP 3: Horizontal Timeline Track with Concentric Milestone Nodes (Image 2 style) */}
          <div className="relative py-2">
            {/* Continuous Horizontal Baseline Track */}
            <div
              className={`absolute top-1/2 left-[12.5%] right-[12.5%] -translate-y-1/2 h-[3px] rounded-full overflow-hidden ${
                isLight ? "bg-slate-200" : "bg-[#25252F]"
              }`}
            >
              {/* Animated Solar Orange Progress Line */}
              <motion.div
                className="w-full h-full bg-gradient-to-r from-[#FF7A00] via-[#FFA033] to-[#FF7A00] shadow-[0_0_12px_rgba(255,122,0,0.8)]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                style={{ transformOrigin: "left" }}
              />
            </div>

            {/* Concentric Milestone Circle Nodes */}
            <div className="grid grid-cols-4 gap-6 xl:gap-8 relative z-20">
              {steps.map((_, index) => {
                const isActive = hoveredStep === index;

                return (
                  <div
                    key={index}
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                    className="flex justify-center items-center cursor-pointer"
                  >
                    <div
                      className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "scale-125 shadow-[0_0_20px_rgba(255,122,0,0.9)]"
                          : "hover:scale-110"
                      }`}
                      style={{
                        backgroundColor: isLight ? "#FFFFFF" : "#111116",
                        border: isActive ? "3px solid #FF7A00" : "2.5px solid #FF7A00",
                      }}
                    >
                      {/* Inner Target Center Dot */}
                      <div
                        className={`w-3 h-3 rounded-full transition-transform duration-300 ${
                          isActive
                            ? "bg-[#FF7A00] scale-110 shadow-[0_0_8px_#FF7A00]"
                            : "bg-[#FF7A00]"
                        }`}
                      />

                      {/* Outer Radiant Pulse Ring on Hover */}
                      {isActive && (
                        <span className="absolute -inset-2 rounded-full border border-[#FF7A00]/50 animate-ping pointer-events-none" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 4: Bold Milestone Numbers (01, 02, 03, 04) Located Below Timeline (Image 2 style) */}
          <div className="grid grid-cols-4 gap-6 xl:gap-8 relative z-20 pt-4">
            {steps.map((step, index) => {
              const isActive = hoveredStep === index;

              return (
                <div
                  key={step.number}
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                  className="flex flex-col items-center justify-center cursor-pointer group"
                >
                  <span
                    className={`text-4xl sm:text-5xl font-black font-['Space_Grotesk',sans-serif] tracking-tight transition-all duration-300 select-none ${
                      isActive
                        ? "text-[#FF7A00] scale-110 drop-shadow-[0_0_15px_rgba(255,122,0,0.5)]"
                        : isLight
                        ? "text-slate-900 group-hover:text-[#FF7A00]"
                        : "text-white/80 group-hover:text-[#FF7A00]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase mt-1 transition-colors duration-300 ${
                      isActive
                        ? "text-[#FF7A00]"
                        : isLight
                        ? "text-slate-400"
                        : "text-white/40"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* MOBILE & TABLET TIMELINE (Vertical Pin Architecture < lg)  */}
        {/* ========================================================= */}
        <div className="lg:hidden relative">
          {/* Continuous Vertical Timeline Connector */}
          <div
            className={`absolute left-[26px] sm:left-[30px] top-6 bottom-6 w-[2.5px] rounded-full -z-0 ${
              isLight ? "bg-slate-200" : "bg-[#25252F]"
            }`}
          >
            <motion.div
              className="w-full h-full bg-gradient-to-b from-[#FF7A00] via-[#FFA033] to-[#FF7A00] shadow-[0_0_10px_rgba(255,122,0,0.6)]"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              style={{ transformOrigin: "top" }}
            />
          </div>

          {/* Staggered Vertical Steps */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col gap-8 relative z-10"
          >
            {steps.map((step, index) => {
              const isActive = hoveredStep === index;

              return (
                <motion.div
                  key={step.number}
                  variants={cardVariants}
                  onClick={() => setHoveredStep(hoveredStep === index ? null : index)}
                  className="relative flex items-start gap-4 sm:gap-6 group"
                >
                  {/* Step Numbered Node (Solar Accent) */}
                  <div className="relative z-10 flex-shrink-0 pt-2">
                    <div
                      className={`w-14 h-14 rounded-full border-2 border-[#FF7A00] flex flex-col items-center justify-center font-['Space_Grotesk',sans-serif] font-black text-base shadow-md transition-all duration-300 ${
                        isActive
                          ? "bg-[#FF7A00] text-black scale-105 shadow-[0_0_20px_rgba(255,122,0,0.5)]"
                          : isLight
                          ? "bg-white text-[#FF7A00]"
                          : "bg-[#111116] text-[#FF7A00]"
                      }`}
                    >
                      <span>{step.number}</span>
                    </div>
                  </div>

                  {/* Card Content with Speech Bubble Pointer facing Left */}
                  <div
                    style={
                      isLight
                        ? {
                            backgroundColor: "#FFFFFF",
                            borderColor: isActive ? "#FF7A00" : "#E2E8F0",
                            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)",
                          }
                        : {
                            backgroundColor: "#111116",
                            borderColor: isActive ? "#FF7A00" : "rgba(255, 255, 255, 0.08)",
                            boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                          }
                    }
                    className="relative flex-1 rounded-2xl p-6 sm:p-7 border transition-all duration-300"
                  >
                    {/* Top Row: Phase Tag & Title */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#FF7A00] font-bold">
                        {step.stepLabel} / {step.phase}
                      </span>
                    </div>

                    {/* 3D Illustration */}
                    <div className="w-24 h-20 my-1">
                      {step.renderIllustration(isLight, isActive)}
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-xl sm:text-2xl font-bold font-['Space_Grotesk',sans-serif] tracking-tight mb-2 ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}
                    >
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p
                      className={`text-sm leading-relaxed mb-5 ${
                        isLight ? "text-slate-600" : "text-[#B5B5B5]"
                      }`}
                    >
                      {step.description}
                    </p>

                    {/* Milestones */}
                    <div
                      className={`pt-4 border-t space-y-2 ${
                        isLight ? "border-slate-100" : "border-white/[0.08]"
                      }`}
                    >
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#FF7A00] font-semibold">
                        Key Milestones
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {step.deliverables.map((item, i) => (
                          <div
                            key={i}
                            className={`flex items-center gap-2 text-xs ${
                              isLight ? "text-slate-700" : "text-[#B5B5B5]"
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7A00] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM CALLOUT / TRANSITION BANNER                        */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          style={
            isLight
              ? {
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E2E8F0",
                  boxShadow: "0 15px 40px rgba(0, 0, 0, 0.05)",
                }
              : {
                  backgroundColor: "#111116",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)",
                }
          }
          className="mt-16 sm:mt-24 p-6 sm:p-8 rounded-3xl border relative overflow-hidden"
        >
          {/* Subtle gold spotlight in corner */}
          <div className="absolute top-0 right-0 w-80 h-40 bg-[#FF7A00]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h4
                className={`text-xl sm:text-2xl font-bold font-['Space_Grotesk',sans-serif] mb-2 ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                Have a project in mind?
              </h4>
              <p
                className={`text-sm sm:text-base max-w-xl leading-relaxed ${
                  isLight ? "text-slate-600" : "text-[#B5B5B5]"
                }`}
              >
                Start at Step 01 today. We will schedule a free discovery call to explore your vision and map out the production strategy.
              </p>
            </div>

            <a
              href={getWhatsAppBookingUrl({ service: "Step 01 Discover" })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF5500] text-black font-extrabold text-sm hover:from-[#FFA033] hover:to-[#FF6B00] transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(255,122,0,0.4)] hover:scale-105 shrink-0"
            >
              <span className="text-black font-extrabold">Begin Your Story</span>
              <ArrowRight className="w-4 h-4 text-black stroke-[2.5]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { Process };
