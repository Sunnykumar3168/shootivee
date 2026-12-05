"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Sparkles,
  X,
  Volume2,
  VolumeX,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
} from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";
import { getWhatsAppBookingUrl } from "@/lib/contact";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface ReelItem {
  id: string;
  title: string;
  category: string;
  views: string;
  tag: string;
  videoSrc: string;
  image: string;
  instagramUrl?: string;
}

const REELS: ReelItem[] = [
  {
    id: "reel-vindhu",
    title: "Vindhu Biryani Varieties Showcase",
    category: "Food & Hospitality",
    views: "2.4M",
    tag: "INSTAGRAM REEL",
    videoSrc: "/vindhu-biryani.mp4",
    image: "/vindhu-biryani-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DgP9ACwRoUx/?lqvp=MXZnbnJicWtsdXR4Yw==",
  },
  {
    id: "reel-unifirolabs-1",
    title: "Unifirolabs Digital Solutions & Tech",
    category: "Digital Agency",
    views: "1.8M",
    tag: "INSTAGRAM REEL",
    videoSrc: "/instagram-reel-1.mp4",
    image: "/instagram-reel-1-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DfkEQt4NHCw/?gwpx=MmxoM2ZlZ2hsZXl2",
  },
  {
    id: "reel-unifirolabs-2",
    title: "Unifirolabs Brand Reach & Strategy",
    category: "Brand Growth",
    views: "2.1M",
    tag: "INSTAGRAM REEL",
    videoSrc: "/instagram-reel-2.mp4",
    image: "/instagram-reel-2-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/Dfrmd9ANfgv/?hvrq=djZpbWg3cDZmenA5",
  },
  {
    id: "reel-shootive-launch",
    title: "SHOOTIVE Grand Launch Sindhanur",
    category: "Studio Grand Launch",
    views: "2.8M",
    tag: "SHOOTIVE",
    videoSrc: "/reel-DgRtN65uLpH.mp4",
    image: "/reel-DgRtN65uLpH-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DgRtN65uLpH/",
  },
  {
    id: "reel-shootive-teaser",
    title: "SHOOTIVE Coming Soon Teaser",
    category: "Brand Campaign",
    views: "1.9M",
    tag: "VIRAL TEASER",
    videoSrc: "/reel-DgNUS1luoWu.mp4",
    image: "/reel-DgNUS1luoWu-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DgNUS1luoWu/",
  },
  {
    id: "reel-stree-kurta",
    title: "Stree Fashion Embroidery Kurtas",
    category: "Ethnic Fashion",
    views: "1.7M",
    tag: "FASHION",
    videoSrc: "/reel-DfYqhqNPUt6.mp4",
    image: "/reel-DfYqhqNPUt6-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DfYqhqNPUt6/",
  },
  {
    id: "reel-stree-diwali",
    title: "Stree Fashion Festive Collection",
    category: "Festive Campaign",
    views: "3.1M",
    tag: "DIWALI SPECIAL",
    videoSrc: "/reel-DfR2tkwPhxy.mp4",
    image: "/reel-DfR2tkwPhxy-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DfR2tkwPhxy/",
  },
  {
    id: "reel-stree-womens",
    title: "Stree Fashion Elegance Collection",
    category: "Women's Apparel",
    views: "1.5M",
    tag: "TRENDING",
    videoSrc: "/reel-DeigDDcoPCG.mp4",
    image: "/reel-DeigDDcoPCG-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DeigDDcoPCG/",
  },
  {
    id: "reel-mrfit-diwali",
    title: "Mr.FIT Festive Collection 2026",
    category: "Men's & Kids' Wear",
    views: "2.2M",
    tag: "FEATURED",
    videoSrc: "/reel-DfZnxJUysw0.mp4",
    image: "/reel-DfZnxJUysw0-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DfZnxJUysw0/",
  },
  {
    id: "reel-mrfit-formal",
    title: "Mr.FIT Timeless Formal Styles",
    category: "Men's Formal Wear",
    views: "1.6M",
    tag: "STYLE",
    videoSrc: "/reel-DeMcGBwSPD8.mp4",
    image: "/reel-DeMcGBwSPD8-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DeMcGBwSPD8/",
  },
  {
    id: "reel-mrfit-street",
    title: "Mr.FIT Casual & Streetwear Fits",
    category: "Casual Streetwear",
    views: "1.4M",
    tag: "LOOKBOOK",
    videoSrc: "/reel-DeEsI9ZSwD_.mp4",
    image: "/reel-DeEsI9ZSwD_-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DeEsI9ZSwD_/",
  },
  {
    id: "reel-mrfit-upgrade",
    title: "Mr.FIT Upgrade Your Style",
    category: "Fashion Campaign",
    views: "1.8M",
    tag: "FASHION",
    videoSrc: "/reel-Dd6cPwSyanp.mp4",
    image: "/reel-Dd6cPwSyanp-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/Dd6cPwSyanp/",
  },
  {
    id: "reel-vindhu-thali",
    title: "Vindhu Bhojanam Special Thali & Pulao",
    category: "Food & Dining",
    views: "2.6M",
    tag: "FOOD REEL",
    videoSrc: "/reel-DfY7wJ-uunW.mp4",
    image: "/reel-DfY7wJ-uunW-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DfY7wJ-uunW/",
  },
  {
    id: "reel-ivory-furniture",
    title: "Ivory Interiors Luxury Furniture",
    category: "Home & Interiors",
    views: "1.3M",
    tag: "INTERIORS",
    videoSrc: "/reel-DdVXUk4xUm6.mp4",
    image: "/reel-DdVXUk4xUm6-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DdVXUk4xUm6/",
  },
  {
    id: "reel-madhu-appliances",
    title: "Madhu Appliances Electronics Showcase",
    category: "Retail & Electronics",
    views: "1.5M",
    tag: "ELECTRONICS",
    videoSrc: "/reel-Dd-4MBeoK2H.mp4",
    image: "/reel-Dd-4MBeoK2H-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/Dd-4MBeoK2H/",
  },
  {
    id: "reel-d4-shoes",
    title: "D4 Shoes & Bags Fashion Eyewear",
    category: "Accessories & Footwear",
    views: "1.2M",
    tag: "ACCESSORIES",
    videoSrc: "/reel-DddOcrkzeUl.mp4",
    image: "/reel-DddOcrkzeUl-poster.jpg",
    instagramUrl: "https://www.instagram.com/reel/DddOcrkzeUl/",
  },
];

export default function CurvedReelShowcase() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [offset, setOffset] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [cardSpacing, setCardSpacing] = useState(200);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  // Modal Video Audio State
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  // Performance refs for requestAnimationFrame 60fps/120fps continuous animation
  const offsetRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);
  const lastTimeRef = useRef(0);
  const targetOffsetRef = useRef<number | null>(null);

  // Update card spacing on viewport resize
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setCardSpacing(220);
      } else if (w < 1024) {
        setCardSpacing(175);
      } else {
        setCardSpacing(210);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Sync ref flags
  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  // Continuous smooth 60fps / 120fps glide loop
  useEffect(() => {
    let animId: number;
    lastTimeRef.current = performance.now();

    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = currentTime;

      if (!isDraggingRef.current) {
        if (targetOffsetRef.current !== null) {
          const diff = targetOffsetRef.current - offsetRef.current;
          if (Math.abs(diff) < 0.01) {
            offsetRef.current = targetOffsetRef.current;
            targetOffsetRef.current = null;
          } else {
            offsetRef.current += diff * Math.min(10 * dt, 0.25);
          }
        } else {
          const speed = isHoveredRef.current ? 0.05 : 0.28;
          offsetRef.current = (offsetRef.current + speed * dt) % REELS.length;
        }

        setOffset(offsetRef.current);
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Interactive mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    startOffsetRef.current = offsetRef.current;
    targetOffsetRef.current = null;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    const deltaCards = dx / cardSpacing;
    const newOffset = (startOffsetRef.current - deltaCards + REELS.length * 100) % REELS.length;
    offsetRef.current = newOffset;
    setOffset(newOffset);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    isDraggingRef.current = false;
  };

  // Interactive touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].clientX;
    startOffsetRef.current = offsetRef.current;
    targetOffsetRef.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.touches[0].clientX - startXRef.current;
    const deltaCards = dx / cardSpacing;
    const newOffset = (startOffsetRef.current - deltaCards + REELS.length * 100) % REELS.length;
    offsetRef.current = newOffset;
    setOffset(newOffset);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    isDraggingRef.current = false;
  };

  // Step prev / next with smooth interpolation
  const stepSlide = (direction: -1 | 1) => {
    const current = Math.round(offsetRef.current);
    targetOffsetRef.current = current + direction;
  };

  const toggleModalPlay = () => {
    if (modalVideoRef.current) {
      if (modalVideoRef.current.paused) {
        modalVideoRef.current.play();
        setIsPlaying(true);
      } else {
        modalVideoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleModalMute = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.muted = !modalVideoRef.current.muted;
      setIsMuted(modalVideoRef.current.muted);
    }
  };

  return (
    <section
      id="work"
      className={`relative w-full pt-8 pb-16 overflow-hidden select-none transition-colors duration-300 ${
        isLight ? "bg-white text-slate-900" : "bg-black text-white"
      }`}
    >
      {/* Floating Prev / Next Navigation Controls */}
      <div className="absolute inset-y-0 left-4 sm:left-8 z-30 flex items-center pointer-events-none">
        <button
          type="button"
          onClick={() => stepSlide(-1)}
          className={`pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center backdrop-blur-md shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer border ${
            isLight
              ? "bg-white/95 text-slate-900 border-slate-200 hover:bg-[#FF7A00] hover:text-white hover:border-[#FF7A00]"
              : "bg-black/70 text-white border-white/15 hover:bg-[#FF7A00] hover:text-black hover:border-[#FF7A00]"
          }`}
          aria-label="Previous Reel"
        >
          <ChevronLeft className="w-6 h-6 -translate-x-0.5" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 sm:right-8 z-30 flex items-center pointer-events-none">
        <button
          type="button"
          onClick={() => stepSlide(1)}
          className={`pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center backdrop-blur-md shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer border ${
            isLight
              ? "bg-white/95 text-slate-900 border-slate-200 hover:bg-[#FF7A00] hover:text-white hover:border-[#FF7A00]"
              : "bg-black/70 text-white border-white/15 hover:bg-[#FF7A00] hover:text-black hover:border-[#FF7A00]"
          }`}
          aria-label="Next Reel"
        >
          <ChevronRight className="w-6 h-6 translate-x-0.5" />
        </button>
      </div>

      {/* =========================================================================
          CONTINUOUS CURVED ARCH REEL STAGE (Parabolic Curve with Video Playback)
          ========================================================================= */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          handleMouseUp();
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`relative w-full h-[450px] sm:h-[420px] md:h-[470px] flex items-end justify-center overflow-hidden py-4 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {REELS.map((reel, index) => {
          let diff = index - (offset % REELS.length);
          while (diff < -REELS.length / 2) diff += REELS.length;
          while (diff > REELS.length / 2) diff -= REELS.length;

          if (Math.abs(diff) > 5.8) return null;

          const absDiff = Math.abs(diff);
          const translateY = Math.pow(absDiff, 1.92) * 8.5;
          const rotate = diff * 2.8;
          const scale = Math.max(0.76, 1 - absDiff * 0.042);
          const opacity = Math.max(0.35, 1 - absDiff * 0.095);
          const zIndex = Math.round(35 - absDiff * 3);
          const isCenter = absDiff < 0.55;
          const translateX = diff * cardSpacing;

          return (
            <div
              key={reel.id}
              onClick={() => {
                if (!isDragging) setActiveReel(reel);
              }}
              style={{
                position: "absolute",
                left: "50%",
                transform: `translate(-50%, 0) translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                opacity,
                zIndex,
                willChange: "transform, opacity",
                transition: isDragging ? "none" : "box-shadow 0.3s ease, border-color 0.3s ease, transform 0.2s ease",
              }}
              className={`w-[205px] sm:w-[170px] md:w-[210px] aspect-[9/16] bottom-[25px] sm:bottom-[40px] rounded-2xl sm:rounded-[22px] overflow-hidden group transition-all duration-300 cursor-pointer bg-black ${
                isCenter
                  ? "ring-1 sm:ring-2 ring-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] scale-[1.02]"
                  : "border border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.6)] hover:border-white/30"
              }`}
            >
              {/* Clean Full-Bleed Autoplay Video Clip (Matching Reference Design) */}
              <video
                src={encodeURI(reel.videoSrc)}
                poster={reel.image}
                autoPlay
                muted
                playsInline
                loop
                preload="auto"
                onCanPlay={(e) => {
                  e.currentTarget.play().catch(() => {});
                }}
                onLoadedData={(e) => {
                  e.currentTarget.play().catch(() => {});
                }}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 pointer-events-none"
              />

              {/* Subtle Ambient Hover Play Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-black/25 backdrop-blur-[1px]">
                <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-current ml-0.5 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =========================================================================
          3 CORE VALUE PILLARS (MATCHING REFERENCE DESIGN EXACTLY)
          ========================================================================= */}
      <div className="w-full max-w-5xl mx-auto px-4 mt-10 sm:mt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10 text-center">
          {/* Pillar 1 */}
          <div className="flex flex-col items-center">
            <h4 className="text-base sm:text-lg font-bold text-white font-['Space_Grotesk',sans-serif]">
              Reels in 10 minutes
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xs leading-relaxed">
              Shot, edited, and delivered before your event wraps.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="flex flex-col items-center">
            <h4 className="text-base sm:text-lg font-bold text-white font-['Space_Grotesk',sans-serif]">
              Trained &amp; certified creators
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xs leading-relaxed">
              Every creator clears strict quality filters and is equipped with cinema gear.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="flex flex-col items-center">
            <h4 className="text-base sm:text-lg font-bold text-white font-['Space_Grotesk',sans-serif]">
              Transparent pricing
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xs leading-relaxed">
              Professional reels starting from ₹1,999. No hidden charges.
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          INTERACTIVE HD VIDEO REEL PREVIEW MODAL
          ========================================================================= */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm sm:max-w-md aspect-[9/16] max-h-[88vh] bg-[#0E0E12] rounded-3xl overflow-hidden border border-white/15 shadow-2xl flex flex-col justify-between"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#FF7A00] hover:text-black transition-colors cursor-pointer shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Full HD Video Player */}
              <video
                ref={modalVideoRef}
                src={encodeURI(activeReel.videoSrc)}
                autoPlay
                playsInline
                loop
                muted={isMuted}
                className="absolute inset-0 w-full h-full object-cover"
                onClick={toggleModalPlay}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/45 pointer-events-none" />

              {/* Sound & Controls Bar */}
              <div className="relative z-20 p-5 flex items-center justify-between text-xs text-white/90">
                <span className="px-2.5 py-1 rounded-full bg-black/60 border border-white/10 font-medium">
                  {activeReel.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleModalPlay}
                    className="p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleModalMute}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/10 hover:border-[#FF7A00] transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5 text-neutral-400" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-[#FF7A00]" />
                    )}
                    <span>{isMuted ? "Muted" : "Sound On"}</span>
                  </button>
                </div>
              </div>

              {/* Bottom Info & Action */}
              <div className="relative z-20 p-6 space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#FF7A00] font-bold tracking-wider uppercase mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Featured Reel Production</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                    {activeReel.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B5B5B5] mt-1.5">
                    Original shoot by SHOOTIVE. Cinema cameras, gimbal movement &amp; on-site fast delivery.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href="/book"
                    onClick={() => setActiveReel(null)}
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF5500] hover:from-[#FFA033] hover:to-[#FF6B00] text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#FF7A00]/25 text-center"
                  >
                    <span>Book Shoot Like This</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {activeReel.instagramUrl && (
                    <a
                      href={activeReel.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="py-3 px-3.5 rounded-xl bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all shadow-md"
                    >
                      <InstagramIcon className="w-4 h-4" />
                      <span>Reel</span>
                    </a>
                  )}
                  <a
                    href={getWhatsAppBookingUrl({ reelTitle: activeReel.title })}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-4 rounded-xl bg-[#252525] hover:bg-[#303030] text-white font-medium text-xs sm:text-sm border border-white/10 transition-all"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
