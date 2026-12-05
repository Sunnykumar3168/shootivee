"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

interface FeatureCard {
  number: string;
  title: string;
  description: string;
  renderVisual: (isLight: boolean, isActive: boolean) => React.ReactNode;
}

// =========================================================================
// 3D FLOATING HOLOGRAPHIC OBJECTS (Minimalist 3D Isometric Stages matching Image 2)
// =========================================================================

// 01. Verified Creators: Floating 3D Verified Shield & Spheres on Levitating Platform
function Visual01({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="v01_platTop" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={isLight ? "#FFFFFF" : "#22222B"} />
          <stop offset="1" stopColor={isLight ? "#F1F5F9" : "#141419"} />
        </linearGradient>
        <linearGradient id="v01_shield" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FF9500" />
          <stop offset="1" stopColor="#FF5500" />
        </linearGradient>
      </defs>

      {/* Ambient Floating Drop Shadow Beneath Platform */}
      <ellipse cx="120" cy="122" rx="65" ry="10" fill={isLight ? "#64748B" : "#000000"} opacity={isLight ? 0.16 : 0.65} filter="blur(6px)" />

      {/* Floating Isometric Platform Base */}
      <polygon points="65,100 120,80 175,100 120,118" fill="url(#v01_platTop)" stroke={isLight ? "#E2E8F0" : "#383844"} strokeWidth="1" />
      <polygon points="65,100 120,118 120,124 65,106" fill={isLight ? "#CBD5E1" : "#0E0E12"} />
      <polygon points="175,100 120,118 120,124 175,106" fill={isLight ? "#94A3B8" : "#0A0A0E"} />

      {/* Floating 3D Spheres (Matching Image 2 cluster style) */}
      <circle cx="85" cy="88" r="8" fill={isLight ? "#0284C7" : "#0EA5E9"} />
      <circle cx="83" cy="86" r="3" fill="#FFFFFF" opacity="0.6" />

      <circle cx="155" cy="85" r="11" fill={isLight ? "#0F172A" : "#1E293B"} stroke="#FF7A00" strokeWidth="1.5" />
      <circle cx="152" cy="82" r="4" fill="#FFFFFF" opacity="0.5" />

      {/* 3D Holographic Shield with Verified Mark */}
      <g transform={isActive ? "translate(0, -4)" : "translate(0, 0)"} className="transition-transform duration-300">
        {/* Shield Back Glow */}
        <ellipse cx="120" cy="68" rx="26" ry="30" fill="#FF7A00" opacity={isActive ? 0.35 : 0.18} filter="blur(10px)" />

        {/* Shield 3D Geometry */}
        <path d="M120 40 L138 48 C138 68, 120 80, 120 84 C120 80, 102 68, 102 48 Z" fill="url(#v01_shield)" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M120 42 L136 49 C136 67, 120 78, 120 82 Z" fill="#FFA500" opacity="0.35" />

        {/* Verified Checkmark */}
        <polyline points="112,62 118,68 129,54" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

// 02. Trained & Certified: Floating 3D Clapperboard & Film Slabs on Stepped Podium
function Visual02({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="v02_slab" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={isLight ? "#FFFFFF" : "#1F2937"} />
          <stop offset="1" stopColor={isLight ? "#F1F5F9" : "#111827"} />
        </linearGradient>
      </defs>

      {/* Ambient Floating Drop Shadow */}
      <ellipse cx="120" cy="122" rx="60" ry="9" fill={isLight ? "#64748B" : "#000000"} opacity={isLight ? 0.15 : 0.6} filter="blur(6px)" />

      {/* Lower Floating Step */}
      <polygon points="70,102 120,84 170,102 120,118" fill="url(#v02_slab)" stroke={isLight ? "#E2E8F0" : "#374151"} strokeWidth="1" />
      <polygon points="70,102 120,118 120,123 70,107" fill={isLight ? "#CBD5E1" : "#0F172A"} />
      <polygon points="170,102 120,118 120,123 170,107" fill={isLight ? "#94A3B8" : "#0B0F19"} />

      {/* Floating 3D Director Clapperboard / Certificate Slate */}
      <g transform={isActive ? "translate(0, -5)" : "translate(0, 0)"} className="transition-transform duration-300">
        {/* Glow */}
        <rect x="90" y="44" width="60" height="48" rx="8" fill="#FF7A00" opacity={isActive ? 0.3 : 0.12} filter="blur(12px)" />

        {/* Clapperboard Body */}
        <rect x="92" y="58" width="56" height="40" rx="6" fill={isLight ? "#0F172A" : "#0A0A0E"} stroke={isLight ? "#334155" : "#383844"} strokeWidth="1.5" />

        {/* Top Striped Hinge Stick */}
        <rect x="90" y="48" width="60" height="12" rx="3" fill="#1E293B" transform="rotate(-6 90 48)" stroke="#FF7A00" strokeWidth="1.5" />
        <line x1="98" y1="48" x2="104" y2="60" stroke="#FF7A00" strokeWidth="2.5" />
        <line x1="112" y1="48" x2="118" y2="60" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="126" y1="48" x2="132" y2="60" stroke="#FF7A00" strokeWidth="2.5" />
        <line x1="140" y1="48" x2="146" y2="60" stroke="#FFFFFF" strokeWidth="2.5" />

        {/* Star Filter Emblem */}
        <circle cx="120" cy="78" r="10" fill="#FF7A00" />
        <polygon points="120,72 122,76 126,77 123,80 124,84 120,82 116,84 117,80 114,77 118,76" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

// 03. Reels in 10 Minutes: Floating 3D High-Speed Timer / Chronometer Cylinders
function Visual03({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="v03_cylTop" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={isLight ? "#FFFFFF" : "#2A2A36"} />
          <stop offset="1" stopColor={isLight ? "#E2E8F0" : "#16161D"} />
        </linearGradient>
      </defs>

      {/* Floating Ambient Shadow */}
      <ellipse cx="120" cy="122" rx="55" ry="9" fill={isLight ? "#64748B" : "#000000"} opacity={isLight ? 0.16 : 0.65} filter="blur(6px)" />

      {/* Cylindrical Base Podium (Matching Image 2 Lecture/Meeting cylinders) */}
      <path d="M75 106 C75 96, 165 96, 165 106 L165 116 C165 126, 75 126, 75 116 Z" fill={isLight ? "#CBD5E1" : "#0F172A"} />
      <ellipse cx="120" cy="106" rx="45" ry="11" fill="url(#v03_cylTop)" stroke={isLight ? "#CBD5E1" : "#383844"} strokeWidth="1" />

      {/* Floating 3D 10-Minute Chronometer Disc */}
      <g transform={isActive ? "translate(0, -6)" : "translate(0, 0)"} className="transition-transform duration-300">
        {/* Amber Speed Glow */}
        <ellipse cx="120" cy="68" rx="28" ry="28" fill="#FF7A00" opacity={isActive ? 0.4 : 0.18} filter="blur(12px)" />

        {/* Dial Face */}
        <circle cx="120" cy="68" r="26" fill={isLight ? "#0F172A" : "#08080C"} stroke="#FF7A00" strokeWidth="2.5" />
        <circle cx="120" cy="68" r="21" fill="none" stroke={isLight ? "#334155" : "#26262E"} strokeWidth="1" strokeDasharray="3 3" />

        {/* Speed Arc */}
        <path d="M120 45 A23 23 0 0 1 143 68" fill="none" stroke="#FF7A00" strokeWidth="3" strokeLinecap="round" />

        {/* Fast Lightning Arrow */}
        <polygon points="121,54 114,67 121,67 119,81 129,69 122,69" fill="#FF7A00" />
        <circle cx="120" cy="68" r="2" fill="#FFFFFF" />

        {/* Floating Accent Spheres */}
        <circle cx="78" cy="64" r="6" fill="#FF7A00" />
        <circle cx="162" cy="74" r="7" fill={isLight ? "#38BDF8" : "#0284C7"} />
      </g>
    </svg>
  );
}

// 04. Live Tracking: Floating 3D Navigation Beacon & Radar Waves
function Visual04({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Floating Ambient Shadow */}
      <ellipse cx="120" cy="122" rx="65" ry="9" fill={isLight ? "#64748B" : "#000000"} opacity={isLight ? 0.16 : 0.65} filter="blur(6px)" />

      {/* Hexagonal Floating Grid Stage */}
      <polygon points="68,100 120,80 172,100 120,118" fill={isLight ? "#FFFFFF" : "#181820"} stroke={isLight ? "#E2E8F0" : "#33333F"} strokeWidth="1" />
      <polygon points="68,100 120,118 120,123 68,105" fill={isLight ? "#CBD5E1" : "#0D0D12"} />
      <polygon points="172,100 120,118 120,123 172,105" fill={isLight ? "#94A3B8" : "#08080C"} />

      {/* 3D Radar Concentric Waves on Platform */}
      <ellipse cx="120" cy="98" rx="36" ry="12" fill="none" stroke="#FF7A00" strokeWidth="1" opacity="0.4" />
      <ellipse cx="120" cy="98" rx="20" ry="7" fill="none" stroke="#FF7A00" strokeWidth="1" opacity="0.7" />

      {/* Floating 3D GPS Location Pin */}
      <g transform={isActive ? "translate(0, -6)" : "translate(0, 0)"} className="transition-transform duration-300">
        <ellipse cx="120" cy="64" rx="22" ry="24" fill="#FF7A00" opacity={isActive ? 0.35 : 0.15} filter="blur(10px)" />

        {/* Pin Geometry */}
        <path
          d="M120 40 C108 40, 100 48, 100 58 C100 72, 120 92, 120 92 C120 92, 140 72, 140 58 C140 48, 132 40, 120 40 Z"
          fill="#FF7A00"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <circle cx="120" cy="56" r="6" fill="#FFFFFF" />

        {/* Dynamic Satellite Wave Ring */}
        <circle cx="150" cy="52" r="4" fill={isLight ? "#0284C7" : "#38BDF8"} />
        <circle cx="88" cy="72" r="5" fill="#FF7A00" opacity="0.8" />
      </g>
    </svg>
  );
}

// 05. Instant Booking: Floating 3D Pass / Confirmation Slab with Spark
function Visual05({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Floating Ambient Shadow */}
      <ellipse cx="120" cy="122" rx="60" ry="9" fill={isLight ? "#64748B" : "#000000"} opacity={isLight ? 0.15 : 0.6} filter="blur(6px)" />

      {/* Floating Pedestal */}
      <polygon points="70,102 120,82 170,102 120,118" fill={isLight ? "#FFFFFF" : "#1A1A22"} stroke={isLight ? "#E2E8F0" : "#33333F"} strokeWidth="1" />
      <polygon points="70,102 120,118 120,123 70,107" fill={isLight ? "#CBD5E1" : "#0E0E14"} />
      <polygon points="170,102 120,118 120,123 170,107" fill={isLight ? "#94A3B8" : "#09090D"} />

      {/* 3D Floating Ticket / Booking Pass Slab */}
      <g transform={isActive ? "translate(0, -6)" : "translate(0, 0)"} className="transition-transform duration-300">
        <ellipse cx="120" cy="66" rx="26" ry="24" fill="#FF7A00" opacity={isActive ? 0.35 : 0.15} filter="blur(12px)" />

        {/* Isometric Slab (Calendar / Pass) */}
        <polygon points="90,62 120,44 150,62 120,78" fill={isLight ? "#0F172A" : "#0B0B10"} stroke="#FF7A00" strokeWidth="1.5" />
        <polygon points="90,62 120,78 120,86 90,70" fill={isLight ? "#1E293B" : "#14141C"} />
        <polygon points="150,62 120,78 120,86 150,70" fill={isLight ? "#334155" : "#1A1A26"} />

        {/* Glowing Confirmation Check & Calendar Bar */}
        <line x1="98" y1="58" x2="142" y2="58" stroke="#FF7A00" strokeWidth="2.5" />
        <polyline points="113,67 118,72 127,62" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Instant Flash Spark */}
        <circle cx="148" cy="46" r="6" fill="#FF7A00" />
        <polygon points="148,42 149,45 152,46 149,47 148,50 147,47 144,46 147,45" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

// 06. Shot on iPhone: Floating 3D iPhone Pro Sapphire Camera Bump Module
function Visual06({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Floating Ambient Shadow */}
      <ellipse cx="120" cy="122" rx="65" ry="9" fill={isLight ? "#64748B" : "#000000"} opacity={isLight ? 0.16 : 0.65} filter="blur(6px)" />

      {/* Floating Glass Platform Base */}
      <polygon points="65,100 120,80 175,100 120,118" fill={isLight ? "#FFFFFF" : "#181822"} stroke={isLight ? "#E2E8F0" : "#383848"} strokeWidth="1" />
      <polygon points="65,100 120,118 120,123 65,105" fill={isLight ? "#CBD5E1" : "#0D0D12"} />
      <polygon points="175,100 120,118 120,123 175,105" fill={isLight ? "#94A3B8" : "#08080C"} />

      {/* Floating 3D iPhone Pro Camera Module */}
      <g transform={isActive ? "translate(0, -6)" : "translate(0, 0)"} className="transition-transform duration-300">
        <ellipse cx="120" cy="65" rx="30" ry="26" fill="#FF7A00" opacity={isActive ? 0.35 : 0.15} filter="blur(12px)" />

        {/* Rounded Titanium Camera Island Plate */}
        <rect x="94" y="42" width="52" height="52" rx="16" fill={isLight ? "#0F172A" : "#121218"} stroke={isLight ? "#334155" : "#383844"} strokeWidth="2" />

        {/* Triple Lens Module Rings (Classic iPhone Pro Layout) */}
        {/* Top-Left Lens */}
        <circle cx="108" cy="54" r="8" fill="#000000" stroke={isLight ? "#64748B" : "#475569"} strokeWidth="1.5" />
        <circle cx="108" cy="54" r="4.5" fill="#1E293B" />
        <circle cx="107" cy="53" r="1.5" fill="#38BDF8" />

        {/* Bottom-Left Lens */}
        <circle cx="108" cy="78" r="8" fill="#000000" stroke={isLight ? "#64748B" : "#475569"} strokeWidth="1.5" />
        <circle cx="108" cy="78" r="4.5" fill="#1E293B" />
        <circle cx="107" cy="77" r="1.5" fill="#FF7A00" />

        {/* Right Lens */}
        <circle cx="130" cy="66" r="8" fill="#000000" stroke={isLight ? "#64748B" : "#475569"} strokeWidth="1.5" />
        <circle cx="130" cy="66" r="4.5" fill="#1E293B" />
        <circle cx="129" cy="65" r="1.5" fill="#38BDF8" />

        {/* LiDAR & True Tone Flash */}
        <circle cx="130" cy="50" r="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
        <circle cx="130" cy="80" r="2.5" fill="#1E293B" />
      </g>
    </svg>
  );
}

// 07. From Shoot to Share: Floating 3D Reel Connecting to Cloud Stream
function Visual07({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Floating Ambient Shadow */}
      <ellipse cx="120" cy="122" rx="60" ry="9" fill={isLight ? "#64748B" : "#000000"} opacity={isLight ? 0.15 : 0.6} filter="blur(6px)" />

      {/* Floating Isometric Step Base */}
      <polygon points="68,102 120,82 172,102 120,118" fill={isLight ? "#FFFFFF" : "#1A1A24"} stroke={isLight ? "#E2E8F0" : "#383848"} strokeWidth="1" />
      <polygon points="68,102 120,118 120,123 68,107" fill={isLight ? "#CBD5E1" : "#0E0E14"} />
      <polygon points="172,102 120,118 120,123 172,107" fill={isLight ? "#94A3B8" : "#09090D"} />

      {/* 3D Film Reel to Wireless AirDrop Stream */}
      <g transform={isActive ? "translate(0, -6)" : "translate(0, 0)"} className="transition-transform duration-300">
        <ellipse cx="120" cy="66" rx="26" ry="24" fill="#FF7A00" opacity={isActive ? 0.35 : 0.15} filter="blur(12px)" />

        {/* Film Canister / Reel */}
        <ellipse cx="105" cy="72" rx="16" ry="9" fill={isLight ? "#0F172A" : "#111827"} stroke="#FF7A00" strokeWidth="1.5" />
        <circle cx="105" cy="72" r="3" fill="#FF7A00" />

        {/* Connecting Glowing Trajectory Beam */}
        <path d="M105 66 C110 50, 130 50, 135 60" fill="none" stroke="#FF7A00" strokeWidth="2" strokeDasharray="3 3" />

        {/* Cloud / Instant AirDrop Wave Disc */}
        <ellipse cx="136" cy="62" rx="14" ry="8" fill={isLight ? "#0284C7" : "#0284C7"} stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M130 62 L136 57 L142 62 M136 57 L136 67" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Floating Particles */}
        <circle cx="120" cy="52" r="2.5" fill="#FF7A00" />
        <circle cx="148" cy="76" r="4" fill={isLight ? "#38BDF8" : "#38BDF8"} />
      </g>
    </svg>
  );
}

// 08. Customer Support: Floating 3D Studio Headset & Acoustic Sound Spheres
function Visual08({ isLight, isActive }: { isLight: boolean; isActive: boolean }) {
  return (
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Floating Ambient Shadow */}
      <ellipse cx="120" cy="122" rx="55" ry="9" fill={isLight ? "#64748B" : "#000000"} opacity={isLight ? 0.15 : 0.6} filter="blur(6px)" />

      {/* Floating Cylindrical Pedestal */}
      <path d="M78 106 C78 96, 162 96, 162 106 L162 116 C162 126, 78 126, 78 116 Z" fill={isLight ? "#CBD5E1" : "#0F172A"} />
      <ellipse cx="120" cy="106" rx="42" ry="10" fill={isLight ? "#FFFFFF" : "#1F2937"} stroke={isLight ? "#E2E8F0" : "#374151"} strokeWidth="1" />

      {/* 3D Headset & 24/7 Acoustic Waves */}
      <g transform={isActive ? "translate(0, -6)" : "translate(0, 0)"} className="transition-transform duration-300">
        <ellipse cx="120" cy="65" rx="26" ry="24" fill="#FF7A00" opacity={isActive ? 0.35 : 0.15} filter="blur(12px)" />

        {/* Headband Arc */}
        <path d="M96 70 C96 46, 144 46, 144 70" fill="none" stroke={isLight ? "#0F172A" : "#FFFFFF"} strokeWidth="3.5" strokeLinecap="round" />

        {/* Left Earcup */}
        <rect x="91" y="66" width="10" height="18" rx="5" fill="#FF7A00" />

        {/* Right Earcup */}
        <rect x="139" y="66" width="10" height="18" rx="5" fill="#FF7A00" />

        {/* Microphone Boom */}
        <path d="M96 78 C96 86, 110 88, 116 86" fill="none" stroke="#FF7A00" strokeWidth="2" strokeLinecap="round" />
        <circle cx="118" cy="85" r="3" fill="#FFFFFF" />

        {/* Floating 24/7 Live Support Badge */}
        <circle cx="120" cy="56" r="9" fill="#00D287" stroke="#FFFFFF" strokeWidth="1.5" />
        <polyline points="117,56 119,58 124,54" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

// =========================================================================
// 8 FEATURES DATA WITH 3D VISUALS
// =========================================================================

const FEATURES_LIST: FeatureCard[] = [
  {
    number: "01",
    title: "Dedicated Videographers",
    description:
      "A dedicated team of experienced videographers equipped with cinema-grade cameras, prime lenses, and stabilizers to capture stunning, high-impact footage.",
    renderVisual: (isLight, isActive) => <Visual01 isLight={isLight} isActive={isActive} />,
  },
  {
    number: "02",
    title: "Experienced Editors",
    description:
      "Skilled in-house video editors with deep post-production experience in dynamic storytelling, color grading, audio mixing, and viral pacing.",
    renderVisual: (isLight, isActive) => <Visual02 isLight={isLight} isActive={isActive} />,
  },
  {
    number: "03",
    title: "Reels in 10 minutes",
    description:
      "Shot, cut and exported before your event wraps. Post on Instagram and TikTok while the moment is still happening.",
    renderVisual: (isLight, isActive) => <Visual03 isLight={isLight} isActive={isActive} />,
  },
  {
    number: "04",
    title: "Live tracking",
    description:
      "Book a Reel-Maker like you book a cab: live updates, creator ETA tracking, and status notifications inside the app.",
    renderVisual: (isLight, isActive) => <Visual04 isLight={isLight} isActive={isActive} />,
  },
  {
    number: "05",
    title: "Instant booking",
    description:
      "No more waiting for quotes. Get immediate confirmation as soon as you book. Fast, simple, and completely hassle-free.",
    renderVisual: (isLight, isActive) => <Visual05 isLight={isLight} isActive={isActive} />,
  },
  {
    number: "06",
    title: "Shot on iPhone",
    description:
      "All reels are captured on latest iPhone Pro Max or cinema gear, delivering viral studio quality without bulky disruptions.",
    renderVisual: (isLight, isActive) => <Visual06 isLight={isLight} isActive={isActive} />,
  },
  {
    number: "07",
    title: "From Shoot to Share",
    description:
      "Shoot, edit, deliver, and share. Shootive takes care of the entire creative content journey end-to-end.",
    renderVisual: (isLight, isActive) => <Visual07 isLight={isLight} isActive={isActive} />,
  },
  {
    number: "08",
    title: "Customer support",
    description:
      "24/7 dedicated support to keep your day running smoothly. Anytime assistance, just a WhatsApp message or call away.",
    renderVisual: (isLight, isActive) => <Visual08 isLight={isLight} isActive={isActive} />,
  },
];

export default function Features() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeCard, setActiveCard] = useState<string>("06"); // Matching user's screenshot where 06 is active
  const featuresScrollRef = useRef<HTMLDivElement>(null);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  const handleFeaturesScroll = () => {
    if (featuresScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = featuresScrollRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll <= 0) return;
      const progress = scrollLeft / maxScroll;
      const idx = Math.min(
        FEATURES_LIST.length - 1,
        Math.max(0, Math.round(progress * (FEATURES_LIST.length - 1)))
      );
      setActiveFeatureIdx(idx);
    }
  };

  const scrollFeaturesTo = (index: number) => {
    if (featuresScrollRef.current) {
      const card = featuresScrollRef.current.children[index] as HTMLElement;
      if (card) {
        card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        setActiveFeatureIdx(index);
      }
    }
  };

  return (
    <section
      id="features"
      className={`features-section relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-12 overflow-hidden selection:bg-[#FF7A00]/30 selection:text-white transition-colors duration-300 ${
        isLight ? "bg-[#F8FAFC] text-slate-900" : "bg-[#0A0A0C] text-white"
      }`}
    >
      {/* Background Ambient Flare (Matching Shootive orange glow) */}
      <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(255,122,0,0.14)_0%,_rgba(255,87,34,0.06)_45%,_transparent_70%)] blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-40 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(255,122,0,0.09)_0%,_transparent_70%)] blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* =========================================================================
            SECTION HEADER
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 sm:mb-20"
        >
          {/* Label: FEATURES */}
          <span
            className={`font-small-label text-[10.5px] sm:text-xs font-bold tracking-[3px] uppercase block mb-3.5 ${
              isLight ? "text-slate-500" : "text-neutral-400"
            }`}
          >
            FEATURES
          </span>

          {/* Headline: Everything you need, inside one app. */}
          <h2
            className={`font-section-heading text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.12] max-w-2xl ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            Everything you need,
            <span className={`block font-normal ${isLight ? "text-slate-500" : "text-[#B5B5B5]/90"}`}>
              inside one app.
            </span>
          </h2>
        </motion.div>

        {/* =========================================================================
            8-CARD UNIFIED GRID LAYOUT WITH 3D FLOATING HOLOGRAPHIC PODIUMS (SIDE SCROLL ON MOBILE)
            ========================================================================= */}
        <div className="relative">
          <div
            ref={featuresScrollRef}
            onScroll={handleFeaturesScroll}
            className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7 lg:gap-8 items-stretch overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-smooth px-4 -mx-4 sm:mx-0 sm:px-0 pb-4 pt-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {FEATURES_LIST.map((item, index) => {
              const isActive = activeCard === item.number;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                  onMouseEnter={() => setActiveCard(item.number)}
                  onClick={() => setActiveCard(item.number)}
                  animate={{
                    y: isActive ? -8 : 0,
                    scale: isActive ? 1.02 : 1,
                  }}
                  style={
                    isLight
                      ? {
                          backgroundColor: "#FFFFFF",
                          borderColor: isActive ? "#FF7A00" : "#E2E8F0",
                          boxShadow: isActive
                            ? "0 22px 50px rgba(255, 122, 0, 0.16), 0 0 25px rgba(255, 122, 0, 0.08)"
                            : "0 4px 20px rgba(0, 0, 0, 0.04)",
                        }
                      : {
                          backgroundColor: isActive ? "rgba(20, 20, 23, 0.95)" : "rgba(255, 255, 255, 0.02)",
                          borderColor: isActive ? "rgba(255, 122, 0, 0.5)" : "rgba(255, 255, 255, 0.06)",
                          boxShadow: isActive
                            ? "0 22px 50px rgba(0, 0, 0, 0.85), 0 0 35px rgba(255, 122, 0, 0.12)"
                            : "none",
                        }
                  }
                  className={`feature-card group relative flex flex-col justify-between rounded-[26px] p-6 sm:p-7 min-h-[380px] sm:min-h-[400px] border transition-all duration-300 cursor-pointer select-none w-[78vw] max-w-[310px] sm:w-auto shrink-0 sm:shrink snap-center`}
                >
                {/* Top Subtle Amber Flare on Active Card */}
                {isActive && (
                  <motion.div
                    layoutId="activeFeatureGlow"
                    className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[#FF7A00] to-transparent rounded-full shadow-[0_0_12px_#FF7A00]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}

                <div>
                  {/* =========================================================================
                      UPPER 3D FLOATING HOLOGRAPHIC VISUAL (Matching Image 2 Reference)
                      ========================================================================= */}
                  <div className="relative w-full h-[120px] sm:h-[130px] flex items-center justify-center mb-4 overflow-hidden rounded-xl">
                    <motion.div
                      animate={{
                        y: isActive ? [0, -6, 0] : [0, -3, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.2,
                      }}
                      className="w-full h-full"
                    >
                      {item.renderVisual(isLight, isActive)}
                    </motion.div>
                  </div>

                  {/* Header Row: Large Number (01, 02, etc.) */}
                  <div className="mb-3">
                    <span
                      className={`font-number-bold text-3xl sm:text-4xl font-bold tracking-tight block transition-all duration-300 ${
                        isActive
                          ? "text-[#FF7A00] scale-[1.03] origin-left"
                          : isLight
                          ? "text-slate-300"
                          : "text-white/20"
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>

                  {/* Feature Title */}
                  <h3
                    className={`font-feature-title text-lg sm:text-xl font-semibold tracking-tight mb-2.5 transition-colors duration-300 ${
                      isActive
                        ? "text-[#FF7A00]"
                        : isLight
                        ? "text-slate-900"
                        : "text-white"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Feature Description */}
                  <p
                    className={`font-body-text text-xs sm:text-sm font-normal leading-relaxed transition-colors duration-300 ${
                      isActive
                        ? isLight
                          ? "text-slate-700"
                          : "text-[#E4E4E7]"
                        : isLight
                        ? "text-slate-500"
                        : "text-[#71717A]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* =========================================================================
                    BOTTOM INDICATOR & EXPLORE LINK
                    ========================================================================= */}
                <div
                  className={`pt-4 border-t flex items-center justify-between ${
                    isLight ? "border-slate-100" : "border-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-[#FF7A00] shadow-[0_0_8px_#FF7A00] scale-125"
                          : isLight
                          ? "bg-slate-300"
                          : "bg-white/10"
                      }`}
                    />
                    <span
                      className={`text-[10px] uppercase font-mono tracking-wider transition-colors duration-300 ${
                        isActive ? "text-[#FF7A00]" : isLight ? "text-slate-400" : "text-white/20"
                      }`}
                    >
                      FEATURE {item.number}
                    </span>
                  </div>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[#FF7A00] text-xs font-semibold flex items-center gap-1"
                    >
                      <span>Explore</span>
                      <span>→</span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Horizontal Scroll Indicator (Visible only on mobile) */}
        <div className="flex sm:hidden flex-col items-center justify-center gap-2 mt-4 mb-2">
          <div className="flex items-center gap-1.5">
            {FEATURES_LIST.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollFeaturesTo(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeFeatureIdx === idx
                    ? "w-6 bg-[#FF7A00]"
                    : isLight
                    ? "w-1.5 bg-slate-300 hover:bg-slate-400"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Scroll to feature ${idx + 1}`}
              />
            ))}
          </div>
          <span
            className={`text-[10px] font-medium tracking-wider uppercase opacity-55 flex items-center gap-1.5 ${
              isLight ? "text-slate-600" : "text-neutral-400"
            }`}
          >
            <span>Swipe features sideways</span>
            <span className="text-[#FF7A00] font-bold">↔</span>
          </span>
        </div>
      </div>
      </div>
    </section>
  );
}
