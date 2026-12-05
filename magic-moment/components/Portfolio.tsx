"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Sparkles,
  Clock,
  Film,
  Camera,
  Layers,
  ArrowUpRight,
  X,
  Volume2,
  VolumeX,
  Maximize2,
  CheckCircle2,
  ChevronRight,
  MonitorPlay,
} from "lucide-react";
const spaceGrotesk = { className: "font-heading" };
const inter = { className: "font-body" };

// Category Filter Definitions
export const CATEGORIES = [
  "All",
  "Event Highlights",
  "Business Promotions",
  "Product Videos",
  "Brand Campaigns",
  "Social Media Reels",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<Category, "All">;
  duration: string;
  gradient: string;
  glowColor: string;
  accentHex: string;
  description: string;
  tags: string[];
  specs: {
    resolution: string;
    fps: string;
    camera: string;
    grade: string;
  };
}

// 8 Curated Showcase Projects
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "apex-horizon-gala",
    title: "Apex Horizon Annual Gala 2024",
    client: "Apex Global Ventures",
    category: "Event Highlights",
    duration: "2:45",
    gradient: "from-[#3B1E08] via-[#24122C] to-[#0E0A16]",
    glowColor: "rgba(217, 164, 65, 0.35)",
    accentHex: "#D9A441",
    description:
      "A fast-paced, multi-camera cinematic gala recap capturing keynote revelations, immersive holographic stages, and VIP celebration moments.",
    tags: ["Multi-Camera 4K", "Drone Cinematography", "Same-Day Teaser"],
    specs: {
      resolution: "4K DCI (4096x2160)",
      fps: "60 FPS High-Speed",
      camera: "RED Komodo 6K + Cine Primes",
      grade: "DaVinci Resolve Studio (Film Print LUT)",
    },
  },
  {
    id: "luminary-ai-platform",
    title: "Luminary AI: Enterprise Engine Launch",
    client: "Luminary Systems",
    category: "Business Promotions",
    duration: "1:30",
    gradient: "from-[#08203E] via-[#0D1B2A] to-[#060D17]",
    glowColor: "rgba(56, 189, 248, 0.35)",
    accentHex: "#38BDF8",
    description:
      "High-impact corporate launch film blending authentic executive interviews with futuristic 3D UI interface animations and sound design.",
    tags: ["3D UI Animation", "Founder Spotlight", "Custom Sound FX"],
    specs: {
      resolution: "4K UHD (3840x2160)",
      fps: "24 FPS Cinematic",
      camera: "ARRI Alexa Mini LF",
      grade: "Custom Cool-Slate Tech Palette",
    },
  },
  {
    id: "chronos-v12-tourbillon",
    title: "Chronos V12 Tourbillon Reveal",
    client: "Chronos Haute Horlogerie",
    category: "Product Videos",
    duration: "0:58",
    gradient: "from-[#062B1E] via-[#091D17] to-[#040E0B]",
    glowColor: "rgba(52, 211, 153, 0.35)",
    accentHex: "#34D399",
    description:
      "Macro-probe optical exploration highlighting hand-finished titanium gears, hypnotic balance wheel oscillation, and sapphire crystal reflections.",
    tags: ["Macro Probe Optics", "120 FPS High-Speed", "Precision Lighting"],
    specs: {
      resolution: "6K RAW Downscaled to 4K",
      fps: "120 FPS Slo-Mo",
      camera: "Sony FX9 + 24mm Probe Lens",
      grade: "Luxury Emerald & Brushed Titanium Tone",
    },
  },
  {
    id: "elysian-living-autumn",
    title: "Elysian Living: Autumn Reverie",
    client: "Elysian Lifestyle Atelier",
    category: "Brand Campaigns",
    duration: "2:15",
    gradient: "from-[#38101E] via-[#240B26] to-[#0F0511]",
    glowColor: "rgba(251, 113, 133, 0.35)",
    accentHex: "#FB7185",
    description:
      "Atmospheric brand film capturing serene Scandinavian architectural spaces, warm natural morning light, and tactile sustainable fabrics.",
    tags: ["Anamorphic Lenses", "Narrative Storytelling", "Original Score"],
    specs: {
      resolution: "4K DCI (2.39:1 CinemaScope)",
      fps: "24 FPS Film Rate",
      camera: "ARRI Amira + Atlas Anamorphic",
      grade: "Eastman Kodak 5219 Emulation",
    },
  },
  {
    id: "pulse-audio-drop",
    title: "Pulse Audio: Frequency Shift Reel",
    client: "Pulse Audio Tech",
    category: "Social Media Reels",
    duration: "0:30",
    gradient: "from-[#320B48] via-[#1F0833] to-[#0D041A]",
    glowColor: "rgba(192, 132, 252, 0.35)",
    accentHex: "#C084FC",
    description:
      "High-energy vertical reel engineered for viral TikTok & Instagram reach, featuring bass-reactive velocity cuts and kinetic neon typography.",
    tags: ["9:16 Vertical Story", "Kinetic Typography", "Bass-Synced Edits"],
    specs: {
      resolution: "4K Vertical (2160x3840)",
      fps: "60 FPS Smooth Flow",
      camera: "Sony FX3 + G-Master 24-70mm",
      grade: "Vibrant Cyberpunk Pop & Deep Contrast",
    },
  },
  {
    id: "nexus-tech-summit",
    title: "Nexus Global AI Expo & Summit",
    client: "Nexus World Events",
    category: "Event Highlights",
    duration: "3:10",
    gradient: "from-[#181648] via-[#101436] to-[#08091B]",
    glowColor: "rgba(129, 140, 248, 0.35)",
    accentHex: "#818CF8",
    description:
      "Electrifying 3-day arena documentary with 8,000+ tech leaders, synchronized LED stage walls, and rapid 24-hour highlight distribution.",
    tags: ["Arena Production", "Speed Ramping", "Binaural Mix"],
    specs: {
      resolution: "4K DCI (4096x2160)",
      fps: "60 FPS & 24 FPS Hybrid",
      camera: "Sony Venice + FX6 Multi-Rig",
      grade: "High-Contrast Electric Indigo & Tungsten",
    },
  },
  {
    id: "terra-botanics-harvest",
    title: "Terra Botanics: Seed to Bottle",
    client: "Terra Organics Co.",
    category: "Business Promotions",
    duration: "1:45",
    gradient: "from-[#1E290C] via-[#141E09] to-[#090E04]",
    glowColor: "rgba(163, 230, 53, 0.35)",
    accentHex: "#A3E635",
    description:
      "Inspiring documentary-style brand story exploring sustainable alpine farming, botanical alchemy, and pure cold-press essential extraction.",
    tags: ["Field Cinematography", "Docu-Style Brand", "4K FPV Drone"],
    specs: {
      resolution: "4K UHD (3840x2160)",
      fps: "24 FPS Natural Motion",
      camera: "Canon C300 Mk III + Sumire Primes",
      grade: "Warm Golden Earth & Organic Greens",
    },
  },
  {
    id: "aeroglide-pro-acoustics",
    title: "AeroGlide Pro: Acoustic Master",
    client: "Verve Acoustics",
    category: "Product Videos",
    duration: "1:05",
    gradient: "from-[#3A1B08] via-[#261308] to-[#110804]",
    glowColor: "rgba(251, 146, 60, 0.35)",
    accentHex: "#FB923C",
    description:
      "Sleek blackout studio commercial featuring suspended water droplets, acoustic dispersion ripple simulations, and exploded 3D driver anatomy.",
    tags: ["Phantom 240fps", "Blackout Studio", "CGI Composite"],
    specs: {
      resolution: "4K DCI (4096x2160)",
      fps: "240 FPS Ultra High-Speed",
      camera: "Phantom Miro LC320S",
      grade: "High-Key Amber Contrast & Deep Shadows",
    },
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  // Simulated player state for interactive preview modal
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playProgress, setPlayProgress] = useState<number>(24);

  // Smooth scroll helper with navigation offset
  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      if (window.history.pushState) {
        window.history.pushState(null, "", `#${targetId}`);
      }
    } else {
      window.location.hash = `#${targetId}`;
    }
  };

  // Filter items based on active category
  const filteredItems = useMemo(() => {
    if (activeCategory === "All") {
      return PORTFOLIO_ITEMS;
    }
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Calculate count for each category
  const getCategoryCount = (cat: Category) => {
    if (cat === "All") return PORTFOLIO_ITEMS.length;
    return PORTFOLIO_ITEMS.filter((item) => item.category === cat).length;
  };

  // Keyboard shortcut listener for Modal (Esc to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };

    if (selectedItem) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  // Simulated video playback progress
  useEffect(() => {
    if (!selectedItem || !isPlaying) return;

    const interval = setInterval(() => {
      setPlayProgress((prev) => {
        if (prev >= 98) return 0;
        return prev + 0.8;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [selectedItem, isPlaying]);

  const openPreview = (item: PortfolioItem) => {
    setSelectedItem(item);
    setIsPlaying(true);
    setPlayProgress(18);
  };

  return (
    <section
      id="portfolio"
      className="relative bg-[#101010] py-24 sm:py-32 overflow-hidden border-b border-[#383838]"
    >
      {/* Anchor for Navbar link compatibility with #work */}
      <div id="work" className="absolute -top-24 pointer-events-none" />

      {/* Atmospheric lighting and subtle ambient glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,_rgba(217,164,65,0.08)_0%,_transparent_70%)] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[radial-gradient(circle,_rgba(217,164,65,0.05)_0%,_transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-[radial-gradient(circle,_rgba(217,164,65,0.03)_0%,_transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-4 sm:mb-5"
          >
            <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#D9A441]" />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1C1C] border border-[#383838] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#D9A441] uppercase">
                FEATURED PORTFOLIO
              </span>
            </div>
            <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#D9A441]" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className={`${spaceGrotesk.className} text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFFFFF] tracking-tight leading-[1.18]`}
          >
            Stories We&apos;ve Captured.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D9A441] via-[#F0BD5A] to-[#D9A441]">
              Brands We&apos;ve Elevated.
            </span>
          </motion.h2>

          {/* Subtitle Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className={`${inter.className} mt-4 sm:mt-5 text-base sm:text-lg text-[#B5B5B5] leading-relaxed max-w-2xl mx-auto`}
          >
            Explore our curated showcase of commercial campaigns, high-energy
            event highlights, and high-conversion product films. Every project is
            crafted with cinematic intention, precision lighting, and tailored
            soundscapes.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 sm:gap-2.5 pb-4 sm:pb-0 mb-12 sm:mb-16 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = getCategoryCount(category);

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
                className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 flex items-center gap-2 cursor-pointer outline-none select-none ${
                  isActive
                    ? "text-[#101010] font-semibold"
                    : "text-[#B5B5B5] bg-[#1C1C1C] border border-[#383838] hover:text-[#FFFFFF] hover:border-[#D9A441]/50 hover:bg-[#252525]"
                }`}
              >
                {/* Active Sliding Background Pill */}
                {isActive && (
                  <motion.div
                    layoutId="activeFilterPill"
                    className="absolute inset-0 bg-[#D9A441] rounded-full shadow-[0_0_20px_rgba(217,164,65,0.4)]"
                    transition={{
                      type: "spring",
                      stiffness: 450,
                      damping: 35,
                    }}
                  />
                )}

                {/* Tab Label & Count Badge */}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 px-1.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold ${
                    isActive
                      ? "bg-[#101010]/20 text-[#101010]"
                      : "bg-[#252525] text-[#B5B5B5] border border-[#383838]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Portfolio Responsive Grid (3 cols desktop, 2 tablet, 1 mobile) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openPreview(item)}
                className="group relative rounded-2xl overflow-hidden bg-[#252525] aspect-video border border-[#383838] hover:border-[#D9A441] transition-all duration-300 shadow-xl hover:shadow-[0_12px_40px_rgba(217,164,65,0.2)] cursor-pointer select-none"
              >
                {/* Gradient Placeholder Thumbnail with Varied Colors */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-700 ease-out group-hover:scale-105`}
                >
                  {/* Decorative ambient color glow orb */}
                  <div
                    className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-35 pointer-events-none transition-opacity duration-500 group-hover:opacity-55"
                    style={{ backgroundColor: item.accentHex }}
                  />
                  <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full blur-2xl opacity-20 bg-[#D9A441] pointer-events-none" />

                  {/* Subtle Cinematic Grid / Reticle Lines */}
                  <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

                  {/* Corner Camera Crosshairs */}
                  <div className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-white/20 pointer-events-none" />
                  <div className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-white/20 pointer-events-none" />
                  <div className="absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-white/20 pointer-events-none" />
                  <div className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-white/20 pointer-events-none" />
                </div>

                {/* Top Overlay Badges: Category Tag & Duration */}
                <div className="absolute top-3 sm:top-4 inset-x-3 sm:inset-x-4 flex items-center justify-between z-10 pointer-events-none">
                  {/* Category Tag */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-[#101010]/85 backdrop-blur-md text-[#D9A441] border border-[#D9A441]/35 shadow-md">
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: item.accentHex }}
                    />
                    <span>{item.category}</span>
                  </div>

                  {/* Duration Tag */}
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-mono font-medium text-[#FFFFFF] bg-[#101010]/85 backdrop-blur-md border border-white/10 shadow-md">
                    <Clock className="w-3 h-3 text-[#D9A441]" />
                    <span>{item.duration}</span>
                  </div>
                </div>

                {/* Centered Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div className="relative flex items-center justify-center">
                    {/* Pulsing Ripple Rings on Hover */}
                    <div className="absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#D9A441]/20 scale-100 group-hover:scale-140 group-hover:opacity-0 transition-all duration-700 ease-out" />
                    <div className="absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#D9A441]/10 scale-100 group-hover:scale-175 group-hover:opacity-0 transition-all duration-1000 ease-out delay-100" />

                    {/* Circular Gold Button */}
                    <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-[#D9A441] text-[#101010] flex items-center justify-center shadow-[0_0_25px_rgba(217,164,65,0.45)] group-hover:scale-110 group-hover:bg-[#F0BD5A] group-hover:shadow-[0_0_35px_rgba(240,189,90,0.7)] transition-all duration-300">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 ml-0.5 fill-current text-[#101010]" />
                    </div>
                  </div>
                </div>

                {/* Default Bottom Title Overlay (Visible when not hovering) */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent pt-12 pb-4 px-4 sm:px-5 z-10 transition-opacity duration-300 group-hover:opacity-0">
                  <span className="text-[11px] sm:text-xs font-semibold text-[#D9A441] uppercase tracking-wider block mb-0.5">
                    {item.client}
                  </span>
                  <h3
                    className={`${spaceGrotesk.className} text-base sm:text-lg font-bold text-[#FFFFFF] line-clamp-1`}
                  >
                    {item.title}
                  </h3>
                </div>

                {/* Hover Effect: Scale Up & Full Info Overlay */}
                <div className="absolute inset-0 bg-[#101010]/95 backdrop-blur-md p-4 sm:p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                  {/* Top Header of Hover Card */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#D9A441]/15 text-[#D9A441] border border-[#D9A441]/35">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-mono font-medium text-[#B5B5B5] bg-[#1C1C1C] border border-[#383838] px-2 py-0.5 rounded">
                      {item.specs.resolution.split(" ")[0]}
                    </span>
                  </div>

                  {/* Middle Content */}
                  <div className="my-auto py-1">
                    <span className="text-[11px] font-semibold text-[#D9A441] uppercase tracking-wider block">
                      {item.client}
                    </span>
                    <h4
                      className={`${spaceGrotesk.className} text-base sm:text-lg font-bold text-[#FFFFFF] mt-0.5 line-clamp-1`}
                    >
                      {item.title}
                    </h4>
                    <p
                      className={`${inter.className} text-xs text-[#B5B5B5] mt-1 line-clamp-2 leading-relaxed`}
                    >
                      {item.description}
                    </p>

                    {/* Deliverables / Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#1C1C1C] text-[#B5B5B5] border border-[#383838]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Button */}
                  <div className="w-full py-2 rounded-lg bg-[#D9A441] hover:bg-[#F0BD5A] text-[#101010] font-semibold text-xs flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(217,164,65,0.3)] transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch Preview &amp; Specs</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Cinematic Metrics & Capability Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {[
            {
              metric: "150+",
              label: "Films & Reels Delivered",
              sub: "Across 12 industries",
            },
            {
              metric: "100%",
              label: "4K Cinema Standards",
              sub: "DCI & UHD Mastered",
            },
            {
              metric: "24-48h",
              label: "Rush Teaser Delivery",
              sub: "Same-night event cuts",
            },
            {
              metric: "99.4%",
              label: "Client Approval Rate",
              sub: "Over 85 happy brands",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-5 sm:p-6 rounded-2xl bg-[#1C1C1C] border border-[#383838] hover:border-[#D9A441]/50 transition-colors text-center"
            >
              <div
                className={`${spaceGrotesk.className} text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D9A441] via-[#F0BD5A] to-[#D9A441]`}
              >
                {stat.metric}
              </div>
              <div className="text-sm font-semibold text-[#FFFFFF] mt-1 flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D9A441]" />
                <span>{stat.label}</span>
              </div>
              <div className="text-xs text-[#B5B5B5] mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Call to Action Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="mt-12 sm:mt-16 p-8 sm:p-10 rounded-2xl bg-[#1C1C1C] border border-[#383838] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Ambient Corner Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle,_rgba(217,164,65,0.09)_0%,_transparent_70%)] pointer-events-none" />

          <div className="max-w-xl text-center md:text-left relative z-10">
            <h3
              className={`${spaceGrotesk.className} text-xl sm:text-2xl font-bold text-[#FFFFFF]`}
            >
              Have a Vision You Want Captured With Precision?
            </h3>
            <p className="text-sm text-[#B5B5B5] mt-2 leading-relaxed">
              Whether you need an unforgettable wedding highlight, a corporate
              brand film, or viral social media reels, our cinematic crew is
              ready.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto relative z-10">
            <a
              href="#packages"
              onClick={(e) => handleScrollTo(e, "packages")}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#D9A441] hover:bg-[#F0BD5A] text-[#101010] font-semibold text-sm transition-all duration-200 text-center shadow-[0_0_20px_rgba(217,164,65,0.3)] hover:shadow-[0_0_25px_rgba(240,189,90,0.5)] cursor-pointer"
            >
              View Packages &amp; Pricing
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#252525] hover:bg-[#383838] border border-[#383838] hover:border-[#D9A441] text-[#FFFFFF] font-semibold text-sm transition-colors text-center cursor-pointer"
            >
              Request Custom Quote
            </a>
          </div>
        </motion.div>
      </div>

      {/* Interactive Video Preview Modal / Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl bg-[#1C1C1C] border border-[#383838] rounded-2xl overflow-hidden shadow-2xl z-10 my-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                type="button"
                aria-label="Close Preview"
                className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/60 hover:bg-black/90 border border-white/10 text-white hover:text-[#D9A441] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Simulated Cinematic Video Player (Aspect-Video) */}
              <div
                className={`relative w-full aspect-video bg-gradient-to-br ${selectedItem.gradient} overflow-hidden`}
              >
                {/* Cinema Overlay Lighting */}
                <div
                  className="absolute inset-0 opacity-40 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${selectedItem.glowColor} 0%, transparent 70%)`,
                  }}
                />

                {/* Simulated Lens Aperture & Framing Reticles */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full border border-white/10 opacity-30 animate-pulse" />
                  <div className="absolute w-72 h-72 rounded-full border border-dashed border-white/5 opacity-20" />
                </div>

                {/* Top Video Header */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-black/70 backdrop-blur-md text-[#D9A441] border border-[#D9A441]/40">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    PREVIEW REEL
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-black/70 backdrop-blur-md text-white border border-white/10">
                    {selectedItem.specs.resolution.split(" ")[0]}
                  </span>
                </div>

                {/* Center Big Play/Pause Toggle */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    type="button"
                    aria-label={isPlaying ? "Pause Preview" : "Play Preview"}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D9A441] hover:bg-[#F0BD5A] text-[#101010] flex items-center justify-center shadow-[0_0_35px_rgba(217,164,65,0.6)] hover:scale-105 transition-transform cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-7 h-7 sm:w-8 sm:h-8 fill-current" />
                    ) : (
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                    )}
                  </button>
                </div>

                {/* Bottom Video Controls Bar */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-4 z-20">
                  {/* Progress Bar */}
                  <div
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickX = e.clientX - rect.left;
                      const newProgress = Math.min(
                        Math.max((clickX / rect.width) * 100, 0),
                        100
                      );
                      setPlayProgress(newProgress);
                    }}
                    className="w-full h-1.5 bg-white/20 hover:h-2 rounded-full cursor-pointer relative overflow-hidden transition-all mb-3"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-[#D9A441] to-[#F0BD5A] rounded-full relative"
                      style={{ width: `${playProgress}%` }}
                    />
                  </div>

                  {/* Playback Controls & Status */}
                  <div className="flex items-center justify-between text-xs text-white">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        aria-label={isPlaying ? "Pause" : "Play"}
                        className="hover:text-[#D9A441] transition-colors cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current" />
                        )}
                      </button>
                      <button
                        onClick={() => setIsMuted(!isMuted)}
                        aria-label={isMuted ? "Unmute" : "Mute"}
                        className="hover:text-[#D9A441] transition-colors cursor-pointer"
                      >
                        {isMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                      <span className="font-mono text-[#B5B5B5]">
                        00:
                        {Math.floor(
                          (playProgress *
                            parseInt(
                              selectedItem.duration.split(":")[0],
                              10
                            ) *
                            60) /
                            100
                        )
                          .toString()
                          .padStart(2, "0")}
                        {" / "}
                        {selectedItem.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-[#B5B5B5]">
                      <span>{selectedItem.specs.fps}</span>
                      <span>•</span>
                      <span className="text-[#D9A441] hidden sm:inline">
                        MASTER OUTPUT
                      </span>
                      <Maximize2 className="w-4 h-4 hover:text-white transition-colors cursor-pointer" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Body / Production Notes */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[50vh] overflow-y-auto no-scrollbar">
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#383838] pb-5">
                  <div>
                    <span className="text-xs font-semibold text-[#D9A441] uppercase tracking-wider">
                      {selectedItem.client} • {selectedItem.category}
                    </span>
                    <h3
                      className={`${spaceGrotesk.className} text-xl sm:text-2xl font-bold text-[#FFFFFF] mt-1`}
                    >
                      {selectedItem.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#252525] border border-[#383838] text-white">
                      Runtime: {selectedItem.duration}
                    </span>
                  </div>
                </div>

                {/* Synopsis */}
                <div>
                  <h4 className="text-xs font-semibold text-[#B5B5B5] uppercase tracking-wider mb-2">
                    Creative Brief &amp; Execution
                  </h4>
                  <p
                    className={`${inter.className} text-sm text-[#B5B5B5] leading-relaxed`}
                  >
                    {selectedItem.description}
                  </p>
                </div>

                {/* Technical Specifications Grid */}
                <div>
                  <h4 className="text-xs font-semibold text-[#D9A441] uppercase tracking-wider mb-3">
                    Production Specifications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-[#252525] border border-[#383838] flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-[#1C1C1C] text-[#D9A441] border border-[#383838] shrink-0 mt-0.5">
                        <Camera className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[#B5B5B5] block mb-0.5 font-medium">
                          Capture Rig &amp; Optics:
                        </span>
                        <span className="font-semibold text-white">
                          {selectedItem.specs.camera}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#252525] border border-[#383838] flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-[#1C1C1C] text-[#D9A441] border border-[#383838] shrink-0 mt-0.5">
                        <MonitorPlay className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[#B5B5B5] block mb-0.5 font-medium">
                          Master Resolution &amp; Rate:
                        </span>
                        <span className="font-semibold text-white">
                          {selectedItem.specs.resolution} @{" "}
                          {selectedItem.specs.fps}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#252525] border border-[#383838] flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-[#1C1C1C] text-[#D9A441] border border-[#383838] shrink-0 mt-0.5">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[#B5B5B5] block mb-0.5 font-medium">
                          Color Grading Pipeline:
                        </span>
                        <span className="font-semibold text-white">
                          {selectedItem.specs.grade}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#252525] border border-[#383838] flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-[#1C1C1C] text-[#D9A441] border border-[#383838] shrink-0 mt-0.5">
                        <Film className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[#B5B5B5] block mb-0.5 font-medium">
                          Key Deliverables:
                        </span>
                        <span className="font-semibold text-white">
                          {selectedItem.tags.join(" • ")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#383838]">
                  <p className="text-xs text-[#B5B5B5]">
                    Looking for a similar visual treatment for your project?
                  </p>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => setSelectedItem(null)}
                      type="button"
                      className="px-4 py-2.5 rounded-full bg-[#252525] hover:bg-[#383838] border border-[#383838] text-white text-xs font-semibold transition-colors w-full sm:w-auto cursor-pointer"
                    >
                      Close
                    </button>
                    <a
                      href="#packages"
                      onClick={(e) => {
                        setSelectedItem(null);
                        handleScrollTo(e, "packages");
                      }}
                      className="px-5 py-2.5 rounded-full bg-[#D9A441] hover:bg-[#F0BD5A] text-[#101010] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(217,164,65,0.3)] w-full sm:w-auto text-center cursor-pointer"
                    >
                      <span>Book Similar Production</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
