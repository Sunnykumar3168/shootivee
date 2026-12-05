"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import {
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Video,
  Briefcase,
  Smartphone,
  Film,
  Globe,
  TrendingUp,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import GeminiStar from "./GeminiStar";
import { getWhatsAppBookingUrl } from "@/lib/contact";

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  tag: string;
  description: string;
  features: string[];
  gradientTheme: string;
  badgeBg: string;
  renderVisual: () => React.ReactNode;
}

// =========================================================================
// 3D ISOMETRIC PODIUM ILLUSTRATIONS (Custom Vector 3D Stages matching reference)
// =========================================================================

// 1. Event Videography: 3D Video Cube on Rose Stepped Podium
function PodiumVideoCube() {
  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    >
      <defs>
        <linearGradient id="roseBg" x1="0" y1="0" x2="360" y2="210" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF5E7E" />
          <stop offset="1" stopColor="#E61E50" />
        </linearGradient>
        <linearGradient id="podiumTop" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FFF0F5" />
          <stop offset="1" stopColor="#FFD6E0" />
        </linearGradient>
        <linearGradient id="podiumFront" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FF85A1" />
          <stop offset="1" stopColor="#E01E5A" />
        </linearGradient>
        <linearGradient id="podiumBaseTop" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F8E8EE" />
        </linearGradient>
        <linearGradient id="cubeBody" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#26262E" />
          <stop offset="1" stopColor="#141419" />
        </linearGradient>
        <filter id="shadowRose" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#9E002B" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Card Background Gradient */}
      <rect width="360" height="210" rx="20" fill="url(#roseBg)" />

      {/* Floating Sparkles & Light Beams */}
      <circle cx="60" cy="50" r="3" fill="#FFFFFF" opacity="0.4" />
      <circle cx="310" cy="40" r="4" fill="#FFFFFF" opacity="0.3" />
      <circle cx="330" cy="140" r="2.5" fill="#FFFFFF" opacity="0.25" />

      {/* Base Podium (White Tier) */}
      <g filter="url(#shadowRose)">
        <polygon points="120,158 240,158 280,182 80,182" fill="url(#podiumBaseTop)" />
        <polygon points="80,182 280,182 280,198 80,198" fill="#E2C8D2" />
      </g>

      {/* Upper Stepped Podium (Rose Tier) */}
      <g filter="url(#shadowRose)">
        <polygon points="135,134 225,134 255,152 105,152" fill="url(#podiumTop)" />
        <polygon points="105,152 255,152 255,166 105,166" fill="url(#podiumFront)" />
      </g>

      {/* 3D Modern Video Player Cube */}
      <g filter="url(#shadowRose)">
        {/* Cube Shadow on Podium */}
        <ellipse cx="180" cy="132" rx="36" ry="12" fill="#8B0024" opacity="0.3" />

        {/* Cube Outer Shell (Black Glass Minimalist Cam) */}
        <rect x="145" y="68" width="70" height="64" rx="16" fill="url(#cubeBody)" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="2" />

        {/* Lens Ring / Sensor Dot */}
        <circle cx="204" cy="80" r="4" fill="#FF7A00" />
        <circle cx="204" cy="80" r="1.5" fill="#FFFFFF" />

        {/* Glass Screen Bevel */}
        <rect x="153" y="76" width="54" height="48" rx="10" fill="#18181D" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1.5" />

        {/* Play Icon Badge */}
        <polygon points="175,90 191,100 175,110" fill="#FFFFFF" />
        <circle cx="180" cy="100" r="18" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

// 2. Business Videos: 3D Studio Megaphone on Mint Architectural Blocks
function PodiumMegaphone() {
  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    >
      <defs>
        <linearGradient id="mintBg" x1="0" y1="0" x2="360" y2="210" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00D287" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="mintTier1" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#A7F3D0" />
          <stop offset="1" stopColor="#6EE7B7" />
        </linearGradient>
        <linearGradient id="speakerCone" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E2E8F0" />
        </linearGradient>
        <filter id="shadowMint" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#044E37" floodOpacity="0.32" />
        </filter>
      </defs>

      {/* Card Background Gradient */}
      <rect width="360" height="210" rx="20" fill="url(#mintBg)" />

      {/* Ambient Lighting Stars */}
      <circle cx="310" cy="45" r="3.5" fill="#FFFFFF" opacity="0.4" />
      <circle cx="55" cy="130" r="2.5" fill="#FFFFFF" opacity="0.3" />

      {/* Lower Architectural Podium Block (White) */}
      <g filter="url(#shadowMint)">
        <polygon points="130,158 260,158 295,182 95,182" fill="#FFFFFF" />
        <polygon points="95,182 295,182 295,198 95,198" fill="#CBD5E1" />
      </g>

      {/* Upper Stepped Block (Mint) */}
      <g filter="url(#shadowMint)">
        <polygon points="145,130 245,130 275,152 115,152" fill="url(#mintTier1)" />
        <polygon points="115,152 275,152 275,166 115,166" fill="#059669" />
      </g>

      {/* 3D Broadcast Megaphone / Speaker */}
      <g filter="url(#shadowMint)">
        {/* Drop shadow of megaphone */}
        <ellipse cx="195" cy="138" rx="38" ry="10" fill="#044E37" opacity="0.35" />

        {/* Megaphone Cone Body */}
        <path d="M150 94 L210 74 L210 126 L150 106 Z" fill="url(#speakerCone)" />
        <ellipse cx="150" cy="100" rx="8" ry="6" fill="#0F172A" />

        {/* Outer Flared Bell Mouth */}
        <ellipse cx="210" cy="100" rx="16" ry="26" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
        <ellipse cx="210" cy="100" rx="9" ry="16" fill="#0F172A" />

        {/* Megaphone Handle & Mounting Stand */}
        <path d="M164 104 L160 132 L172 132 L174 104 Z" fill="#334155" />
        <rect x="156" y="130" width="22" height="6" rx="2" fill="#0F172A" />

        {/* Chrome Accent Details */}
        <circle cx="168" cy="104" r="3" fill="#00D287" />
        <circle cx="210" cy="100" r="4" fill="#00D287" />
      </g>
    </svg>
  );
}

// 3. Social Media Reels: 3D Idea Bulb & Viral Phone on Purple Circular Steps
function PodiumLightbulb() {
  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    >
      <defs>
        <linearGradient id="purpleBg" x1="0" y1="0" x2="360" y2="210" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8A63F6" />
          <stop offset="1" stopColor="#6739DA" />
        </linearGradient>
        <linearGradient id="bulbGlass" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#E9D5FF" stopOpacity="0.75" />
          <stop offset="1" stopColor="#C084FC" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="podiumCylinder" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#7C3AED" />
          <stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
        <filter id="shadowPurple" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#3B0764" floodOpacity="0.38" />
        </filter>
      </defs>

      {/* Card Background Gradient */}
      <rect width="360" height="210" rx="20" fill="url(#purpleBg)" />

      {/* Ambient Lighting Sparkles */}
      <circle cx="50" cy="45" r="3" fill="#FFFFFF" opacity="0.4" />
      <circle cx="320" cy="65" r="4" fill="#FFFFFF" opacity="0.3" />

      {/* Base Cylindrical Step 1 (White Rim) */}
      <g filter="url(#shadowPurple)">
        <path d="M100 162 C100 150, 260 150, 260 162 L260 182 C260 194, 100 194, 100 182 Z" fill="#E2E8F0" />
        <ellipse cx="180" cy="162" rx="80" ry="16" fill="#FFFFFF" />
      </g>

      {/* Tier 2 Cylindrical Podium (Royal Violet) */}
      <g filter="url(#shadowPurple)">
        <path d="M125 136 C125 126, 235 126, 235 136 L235 156 C235 166, 125 166, 125 156 Z" fill="url(#podiumCylinder)" />
        <ellipse cx="180" cy="136" rx="55" ry="12" fill="#A78BFA" />
      </g>

      {/* 3D Glowing Idea Lightbulb / Viral Creative Spark */}
      <g filter="url(#shadowPurple)">
        {/* Soft bulb shadow */}
        <ellipse cx="180" cy="134" rx="24" ry="7" fill="#2E1065" opacity="0.35" />

        {/* Threaded Metallic Base */}
        <rect x="171" y="112" width="18" height="12" rx="3" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />
        <rect x="173" y="122" width="14" height="4" rx="2" fill="#475569" />

        {/* Bulb Glass Body */}
        <circle cx="180" cy="90" r="22" fill="url(#bulbGlass)" stroke="#FFFFFF" strokeWidth="2" />

        {/* Glow Halo */}
        <circle cx="180" cy="90" r="28" fill="#FFFFFF" opacity="0.12" />

        {/* Glowing Lightning Filament */}
        <polygon points="181,76 174,89 180,89 178,103 187,91 181,91" fill="#FF7A00" />
        <circle cx="180" cy="90" r="5" fill="#FFE5A3" opacity="0.6" filter="blur(2px)" />
      </g>
    </svg>
  );
}

// 4. Brand Campaigns: 3D Cinema Prime Lens on Modern Teal Pedestal
function PodiumCinemaLens() {
  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    >
      <defs>
        <linearGradient id="tealBg" x1="0" y1="0" x2="360" y2="210" gradientUnits="userSpaceOnUse">
          <stop stopColor="#14B8A6" />
          <stop offset="1" stopColor="#0F766E" />
        </linearGradient>
        <linearGradient id="lensBody" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#334155" />
          <stop offset="1" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="lensGlass" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#06B6D4" />
          <stop offset="0.6" stopColor="#0284C7" />
          <stop offset="1" stopColor="#1E1B4B" />
        </linearGradient>
        <filter id="shadowTeal" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#042F2E" floodOpacity="0.36" />
        </filter>
      </defs>

      {/* Card Background Gradient */}
      <rect width="360" height="210" rx="20" fill="url(#tealBg)" />

      {/* Ambient Lighting Stars */}
      <circle cx="65" cy="40" r="3" fill="#FFFFFF" opacity="0.35" />
      <circle cx="315" cy="140" r="3.5" fill="#FFFFFF" opacity="0.3" />

      {/* Base Architectural Tier (Teal Block) */}
      <g filter="url(#shadowTeal)">
        <polygon points="120,158 240,158 275,182 85,182" fill="#5EEAD4" />
        <polygon points="85,182 275,182 275,198 85,198" fill="#0D9488" />
      </g>

      {/* Upper Stepped Slab (White) */}
      <g filter="url(#shadowTeal)">
        <polygon points="135,134 225,134 255,152 105,152" fill="#FFFFFF" />
        <polygon points="105,152 255,152 255,166 105,166" fill="#CBD5E1" />
      </g>

      {/* 3D Cinema Prime Lens / Studio Camera Rig */}
      <g filter="url(#shadowTeal)">
        {/* Soft shadow */}
        <ellipse cx="180" cy="132" rx="36" ry="10" fill="#042F2E" opacity="0.4" />

        {/* Lens Barrel Body */}
        <rect x="148" y="70" width="64" height="60" rx="14" fill="url(#lensBody)" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.5" />

        {/* Focusing Ring Grips */}
        <rect x="145" y="84" width="70" height="10" rx="2" fill="#1E293B" stroke="#475569" strokeWidth="1" />
        <line x1="155" y1="84" x2="155" y2="94" stroke="#64748B" strokeWidth="1.5" />
        <line x1="165" y1="84" x2="165" y2="94" stroke="#64748B" strokeWidth="1.5" />
        <line x1="175" y1="84" x2="175" y2="94" stroke="#64748B" strokeWidth="1.5" />
        <line x1="185" y1="84" x2="185" y2="94" stroke="#64748B" strokeWidth="1.5" />
        <line x1="195" y1="84" x2="195" y2="94" stroke="#64748B" strokeWidth="1.5" />
        <line x1="205" y1="84" x2="205" y2="94" stroke="#64748B" strokeWidth="1.5" />

        {/* Aperture Glass Lens Reflection */}
        <circle cx="180" cy="100" r="18" fill="url(#lensGlass)" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="180" cy="100" r="10" fill="#0F172A" />

        {/* Optical Glass Flare Specular */}
        <ellipse cx="174" cy="94" rx="6" ry="3" transform="rotate(-30 174 94)" fill="#FFFFFF" opacity="0.75" />
        <circle cx="186" cy="106" r="2" fill="#38BDF8" />

        {/* Red Cinema Recording Mark */}
        <circle cx="156" cy="78" r="3" fill="#EF4444" />
      </g>
    </svg>
  );
}

// 5. Digital Solutions: 3D Metric Cylinders & Bar Charts on Blue Stage
function PodiumBarChart() {
  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    >
      <defs>
        <linearGradient id="blueBg" x1="0" y1="0" x2="360" y2="210" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="barBlue1" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#60A5FA" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="barGreen1" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="barWhite1" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#CBD5E1" />
        </linearGradient>
        <filter id="shadowBlue" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#172554" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Card Background Gradient */}
      <rect width="360" height="210" rx="20" fill="url(#blueBg)" />

      {/* Floating Sparkles */}
      <circle cx="50" cy="60" r="3.5" fill="#FFFFFF" opacity="0.35" />
      <circle cx="310" cy="50" r="3" fill="#FFFFFF" opacity="0.4" />

      {/* Cylindrical Podium Base (White Step) */}
      <g filter="url(#shadowBlue)">
        <path d="M100 162 C100 150, 260 150, 260 162 L260 182 C260 194, 100 194, 100 182 Z" fill="#93C5FD" />
        <ellipse cx="180" cy="162" rx="80" ry="16" fill="#FFFFFF" />
      </g>

      {/* Upper Royal Blue Cylindrical Tier */}
      <g filter="url(#shadowBlue)">
        <path d="M125 136 C125 126, 235 126, 235 136 L235 156 C235 166, 125 166, 125 156 Z" fill="#1E40AF" />
        <ellipse cx="180" cy="136" rx="55" ry="12" fill="#2563EB" />
      </g>

      {/* 3D Ascending Candlesticks / Digital Chart Pillars */}
      <g filter="url(#shadowBlue)">
        {/* Soft shadow */}
        <ellipse cx="180" cy="134" rx="34" ry="8" fill="#0F172A" opacity="0.3" />

        {/* Pillar 1 (Left - White) */}
        <line x1="154" y1="92" x2="154" y2="128" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="148" y="98" width="12" height="24" rx="2" fill="url(#barWhite1)" />

        {/* Pillar 2 (Center - Emerald Green) */}
        <line x1="176" y1="74" x2="176" y2="126" stroke="#6EE7B7" strokeWidth="2" />
        <rect x="170" y="80" width="12" height="36" rx="2" fill="url(#barGreen1)" />

        {/* Pillar 3 (Right - Cyan/Blue) */}
        <line x1="198" y1="64" x2="198" y2="120" stroke="#93C5FD" strokeWidth="2" />
        <rect x="192" y="70" width="12" height="42" rx="2" fill="url(#barBlue1)" stroke="#FFFFFF" strokeWidth="1" />
      </g>
    </svg>
  );
}

// 6. Business Growth: 3D Precision Compass / Growth Instrument on Gold Steps
function PodiumCompass() {
  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    >
      <defs>
        <linearGradient id="goldBg" x1="0" y1="0" x2="360" y2="210" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F59E0B" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="podiumYellow" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FEF08A" />
          <stop offset="1" stopColor="#FDE047" />
        </linearGradient>
        <filter id="shadowGold" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#78350F" floodOpacity="0.38" />
        </filter>
      </defs>

      {/* Card Background Gradient */}
      <rect width="360" height="210" rx="20" fill="url(#goldBg)" />

      {/* Ambient Lighting Stars */}
      <circle cx="55" cy="50" r="3" fill="#FFFFFF" opacity="0.4" />
      <circle cx="315" cy="65" r="4" fill="#FFFFFF" opacity="0.3" />

      {/* Lower Yellow Podium Block */}
      <g filter="url(#shadowGold)">
        <polygon points="120,158 240,158 275,182 85,182" fill="url(#podiumYellow)" />
        <polygon points="85,182 275,182 275,198 85,198" fill="#B45309" />
      </g>

      {/* Upper Stepped White Slab */}
      <g filter="url(#shadowGold)">
        <polygon points="135,134 225,134 255,152 105,152" fill="#FFFFFF" />
        <polygon points="105,152 255,152 255,166 105,166" fill="#FDE68A" />
      </g>

      {/* 3D Precision Divider / Drafting Compass Instrument */}
      <g filter="url(#shadowGold)">
        {/* Soft shadow */}
        <ellipse cx="180" cy="134" rx="26" ry="8" fill="#78350F" opacity="0.35" />

        {/* Compass Top Hinge / Pivot */}
        <circle cx="180" cy="74" r="8" fill="#1F2937" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="180" cy="74" r="3.5" fill="#F59E0B" />

        {/* Left Arm */}
        <polygon points="176,78 162,130 166,130 180,78" fill="#4B5563" />
        <circle cx="164" cy="130" r="2.5" fill="#111827" />

        {/* Right Arm */}
        <polygon points="180,78 194,130 198,130 184,78" fill="#374151" />
        <circle cx="196" cy="130" r="2.5" fill="#111827" />

        {/* Center Horizontal Adjustment Wheel & Screw */}
        <rect x="166" y="98" width="28" height="4" rx="1.5" fill="#9CA3AF" />
        <circle cx="180" cy="100" r="5" fill="#1F2937" stroke="#E5E7EB" strokeWidth="1" />
      </g>
    </svg>
  );
}

// =========================================================================
// SERVICES DATA CONFIGURATION
// =========================================================================

const servicesData: ServiceItem[] = [
  {
    id: "event-videography",
    title: "Event Videography",
    category: "Milestones & Celebrations",
    tag: "Milestones & Celebrations",
    description:
      "Birthdays, anniversaries, celebrations and personal moments captured with cinematic excellence.",
    features: ["4K Cinematic Footage", "Drone Aerial Views", "Emotional Highlight Reels"],
    gradientTheme: "from-[#FF5E7E] to-[#E61E50]",
    badgeBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    renderVisual: () => <PodiumVideoCube />,
  },
  {
    id: "business-videos",
    title: "Business Videos",
    category: "Corporate & Commercial",
    tag: "Corporate & Commercial",
    description:
      "Professional product, service and business showcase videos that drive real customer action.",
    features: ["Product Showcases", "Corporate Brand Films", "High-Conversion Ads"],
    gradientTheme: "from-[#00D287] to-[#059669]",
    badgeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    renderVisual: () => <PodiumMegaphone />,
  },
  {
    id: "social-media-reels",
    title: "Social Media Reels",
    category: "Viral & Short-Form",
    tag: "Viral & Short-Form",
    description:
      "Engaging short-form vertical reels optimized for Instagram, TikTok, and viral social reach.",
    features: ["9:16 Vertical Storytelling", "Fast-Paced Motion Edits", "Platform-Native Hooks"],
    gradientTheme: "from-[#8A63F6] to-[#6739DA]",
    badgeBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    renderVisual: () => <PodiumLightbulb />,
  },
  {
    id: "brand-campaigns",
    title: "Brand Campaigns",
    category: "Cinematic Narrative",
    tag: "Cinematic Narrative",
    description:
      "Cinematic promotional commercials and compelling visual brand storytelling that connects deeply.",
    features: ["Creative Concept & Scripting", "Commercial Color Grading", "Multi-Platform Cutdowns"],
    gradientTheme: "from-[#14B8A6] to-[#0F766E]",
    badgeBg: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    renderVisual: () => <PodiumCinemaLens />,
  },
  {
    id: "digital-solutions",
    title: "Digital Solutions",
    category: "Web & Digital Presence",
    tag: "Web & Digital Presence",
    description:
      "Bespoke high-speed websites and interactive digital platforms that elevate your brand presence.",
    features: ["Modern Responsive Design", "High-Converting Landers", "Interactive Brand Experiences"],
    gradientTheme: "from-[#3B82F6] to-[#1D4ED8]",
    badgeBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    renderVisual: () => <PodiumBarChart />,
  },
  {
    id: "business-growth",
    title: "Business Growth",
    category: "Marketing & Strategy",
    tag: "Marketing & Strategy",
    description:
      "Strategic distribution, paid social campaigns, SEO, and multi-channel creative scaling for founders.",
    features: ["Content Calendar Strategy", "SEO & Paid Campaign Setup", "Audience Engagement Scaling"],
    gradientTheme: "from-[#F59E0B] to-[#D97706]",
    badgeBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    renderVisual: () => <PodiumCompass />,
  },
];

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Services() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const servicesScrollRef = useRef<HTMLDivElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  const handleServicesScroll = () => {
    if (servicesScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = servicesScrollRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll <= 0) return;
      const progress = scrollLeft / maxScroll;
      const idx = Math.min(
        servicesData.length - 1,
        Math.max(0, Math.round(progress * (servicesData.length - 1)))
      );
      setActiveServiceIdx(idx);
    }
  };

  const scrollServicesTo = (index: number) => {
    if (servicesScrollRef.current) {
      const card = servicesScrollRef.current.children[index] as HTMLElement;
      if (card) {
        card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        setActiveServiceIdx(index);
      }
    }
  };

  const handleRequestService = (serviceTitle: string) => {
    window.open(getWhatsAppBookingUrl({ service: serviceTitle }), "_blank");
  };

  return (
    <section
      id="services"
      className={`services-section relative py-24 sm:py-32 overflow-hidden transition-colors duration-300 ${
        isLight ? "bg-[#F8FAFC] text-slate-900" : "bg-[#0A0A0C] text-white"
      }`}
    >
      {/* Ambient background lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,_rgba(255,122,0,0.12)_0%,_transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(circle,_rgba(255,122,0,0.06)_0%,_transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* =========================================================================
            SECTION HEADER
            ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          {/* Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-4 sm:mb-5"
          >
            <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#FF7A00]" />
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full shadow-sm border ${
                isLight
                  ? "bg-white border-orange-200/80 text-[#FF7A00]"
                  : "bg-white/[0.04] border-white/[0.08] text-[#FF7A00]"
              }`}
            >
              <GeminiStar className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span className="font-small-label text-[10.5px] sm:text-xs font-bold tracking-[3px] uppercase">
                WHAT WE CREATE
              </span>
            </div>
            <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#FF7A00]" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className={`font-section-heading text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-[1.18] ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            Creative Solutions.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] via-[#FFA033] to-[#FF7A00]">
              Powerful Visual Stories.
            </span>
          </motion.h2>

          {/* Subtitle description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className={`font-body-text mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal ${
              isLight ? "text-slate-600" : "text-[#B5B5B5]"
            }`}
          >
            From high-energy celebration films to commercial campaigns and bespoke
            digital platforms, we turn your key moments into unforgettable visual
            experiences.
          </motion.p>
        </div>

        {/* =========================================================================
            SIX 3D PODIUM SERVICE CARDS (3x2 GRID ON DESKTOP, SIDE SCROLL ON MOBILE)
            ========================================================================= */}
        <div className="relative">
          <motion.div
            ref={servicesScrollRef}
            onScroll={handleServicesScroll}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8 items-stretch overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth px-4 -mx-4 sm:mx-0 sm:px-0 pb-4 pt-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {servicesData.map((service) => {
              return (
                <motion.div
                  key={service.id}
                  variants={cardVariants}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  style={
                    isLight
                      ? {
                          backgroundColor: "#FFFFFF",
                          borderColor: "#E2E8F0",
                          boxShadow: "0 12px 35px rgba(0, 0, 0, 0.06), 0 2px 6px rgba(0, 0, 0, 0.02)",
                        }
                      : {
                          backgroundColor: "#111116",
                          borderColor: "rgba(255, 255, 255, 0.08)",
                          boxShadow: "0 18px 45px rgba(0, 0, 0, 0.65)",
                        }
                  }
                  className={`service-card group relative flex flex-col justify-between rounded-3xl overflow-hidden border transition-all duration-300 hover:border-[#FF7A00]/50 hover:shadow-2xl w-[82vw] sm:w-[340px] md:w-auto shrink-0 md:shrink snap-center`}
                >
                {/* Top Subtle Amber Flare on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF7A00] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

                <div>
                  {/* =========================================================================
                      UPPER 3D PODIUM STAGE (Hero Isometric Illustration Visual)
                      ========================================================================= */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden rounded-t-[22px] p-2.5">
                    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner">
                      {service.renderVisual()}

                      {/* Top-Left Category Tag Pill on the 3D Stage */}
                      <div className="absolute top-3 left-3 z-10">
                        <span className="inline-block px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wide uppercase bg-black/35 backdrop-blur-md text-white border border-white/20 shadow-md">
                          {service.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* =========================================================================
                      LOWER CARD BODY (Typography & Deliverables)
                      ========================================================================= */}
                  <div className="p-6 sm:p-7">
                    {/* Service Title */}
                    <h3
                      className={`service-card-title font-feature-title text-xl sm:text-2xl font-semibold tracking-tight mb-2.5 transition-colors group-hover:text-[#FF7A00] ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}
                    >
                      {service.title}
                    </h3>

                    {/* Service Description */}
                    <p
                      className={`service-card-desc font-body-text text-xs sm:text-sm font-normal leading-relaxed mb-6 min-h-[42px] ${
                        isLight ? "text-slate-600" : "text-[#A1A1AA]"
                      }`}
                    >
                      {service.description}
                    </p>

                    {/* Key Features / Deliverables Checklist */}
                    <div
                      className={`service-card-features pt-4 border-t space-y-2.5 ${
                        isLight ? "border-slate-200" : "border-white/[0.08]"
                      }`}
                    >
                      {service.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className={`font-body-text flex items-center gap-2.5 text-xs sm:text-sm font-normal ${
                            isLight ? "text-slate-700" : "text-[#D4D4D8]"
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#FF7A00] shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* =========================================================================
                    CARD ACTION LINK (WhatsApp Quick Request)
                    ========================================================================= */}
                <div
                  className={`p-6 sm:p-7 pt-0 border-t ${
                    isLight ? "border-slate-100" : "border-white/[0.06]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleRequestService(service.title)}
                    className={`service-card-btn inline-flex items-center justify-between w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                      isLight
                        ? "bg-slate-50 hover:bg-[#FF7A00] text-slate-800 hover:text-black border border-slate-200 hover:border-[#FF7A00]"
                        : "bg-white/[0.04] hover:bg-[#FF7A00] text-white hover:text-black border border-white/[0.08] hover:border-[#FF7A00]"
                    }`}
                  >
                    <span>REQUEST SERVICE</span>
                    <div className="w-6 h-6 rounded-lg bg-black/10 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mobile Side-Scroll Navigation Dots & Swipe Cue */}
        <div className="flex md:hidden flex-col items-center justify-center gap-2 mt-4 mb-2">
          <div className="flex items-center gap-1.5">
            {servicesData.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollServicesTo(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeServiceIdx === idx
                    ? "w-6 bg-[#FF7A00]"
                    : isLight
                    ? "w-1.5 bg-slate-300 hover:bg-slate-400"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Scroll to service ${idx + 1}`}
              />
            ))}
          </div>
          <span
            className={`text-[10px] font-medium tracking-wider uppercase opacity-55 flex items-center gap-1.5 ${
              isLight ? "text-slate-600" : "text-neutral-400"
            }`}
          >
            <span>Swipe cards sideways</span>
            <span className="text-[#FF7A00] font-bold">↔</span>
          </span>
        </div>
      </div>

        {/* =========================================================================
            BOTTOM CUSTOM PACKAGE CALLOUT BANNER
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={
            isLight
              ? {
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E2E8F0",
                  boxShadow: "0 15px 40px rgba(0, 0, 0, 0.06)",
                }
              : {
                  backgroundColor: "#16161D",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.6)",
                }
          }
          className="mt-16 sm:mt-20 p-8 sm:p-10 rounded-3xl border relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left transition-all duration-300"
        >
          {/* Subtle gold accent line on top of banner */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF7A00] to-transparent" />

          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#FF7A00] uppercase mb-2 block font-['Space_Grotesk',sans-serif]">
              NEED A CUSTOM PACKAGE?
            </span>
            <h4
              className={`text-2xl sm:text-3xl font-bold font-['Space_Grotesk',sans-serif] ${
                isLight ? "text-slate-900" : "text-white"
              }`}
            >
              Have a tailored vision in mind?
            </h4>
            <p
              className={`text-sm sm:text-base mt-2 font-normal leading-relaxed ${
                isLight ? "text-slate-600" : "text-[#A1A1AA]"
              }`}
            >
              We collaborate with you to create customized multi-day production schedules,
              full brand revamps, or ongoing content retainer packages.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a
              href="#packages"
              className={`w-full sm:w-auto px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase border transition-all duration-300 text-center ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800"
                  : "bg-white/[0.06] hover:bg-white/[0.12] border-white/10 text-white"
              }`}
            >
              VIEW PACKAGES
            </a>
            <a
              href={getWhatsAppBookingUrl({ service: "Custom Production Package" })}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wider uppercase bg-gradient-to-r from-[#FF7A00] to-[#FF5500] hover:from-[#FFA033] hover:to-[#FF6B00] text-black shadow-lg shadow-[#FF7A00]/25 transition-all duration-300 hover:scale-105 text-center flex items-center justify-center gap-2"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
