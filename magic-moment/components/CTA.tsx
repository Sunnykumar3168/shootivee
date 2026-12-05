"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  MessageCircle,
  ArrowRight,
  Film,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Phone,
} from "lucide-react";
import GeminiStar from "./GeminiStar";
import { getWhatsAppBookingUrl, getCallUrl } from "@/lib/contact";

// Subtle ambient particle dots for the background
const PARTICLES = [
  { id: 1, top: "12%", left: "10%", size: 4, duration: 6.5, delay: 0 },
  { id: 2, top: "24%", left: "86%", size: 5, duration: 8.0, delay: 1.2 },
  { id: 3, top: "42%", left: "16%", size: 3, duration: 7.2, delay: 0.5 },
  { id: 4, top: "68%", left: "84%", size: 5, duration: 8.8, delay: 1.8 },
  { id: 5, top: "16%", left: "52%", size: 4, duration: 9.5, delay: 0.8 },
  { id: 6, top: "82%", left: "24%", size: 3, duration: 7.0, delay: 2.1 },
  { id: 7, top: "34%", left: "78%", size: 4, duration: 6.8, delay: 1.5 },
  { id: 8, top: "58%", left: "92%", size: 3, duration: 9.0, delay: 0.2 },
  { id: 9, top: "78%", left: "68%", size: 5, duration: 8.2, delay: 2.4 },
  { id: 10, top: "14%", left: "70%", size: 3, duration: 7.8, delay: 1.0 },
  { id: 11, top: "86%", left: "10%", size: 4, duration: 10.0, delay: 0.7 },
  { id: 12, top: "62%", left: "6%", size: 3, duration: 8.4, delay: 1.6 },
];

// Highlight badges
const TRUST_POINTS = [
  {
    icon: Film,
    title: "Cinematic Grade",
    desc: "4K & 8K cinema cameras, lenses & lighting",
  },
  {
    icon: Clock,
    title: "Rapid Turnaround",
    desc: "Fast delivery timelines without compromising quality",
  },
  {
    icon: ShieldCheck,
    title: "Full Creative Ownership",
    desc: "Custom storytelling tailored to your brand identity",
  },
];

export default function CTA() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="contact"
      className="relative w-full py-32 md:py-40 lg:py-48 bg-[#08080A] text-[#FFFFFF] overflow-hidden"
    >
      {/* ---------------- BACKGROUND GRADIENTS & GLOWS ---------------- */}

      {/* Top subtle border divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2A2A2A] to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 sm:w-96 h-px bg-gradient-to-r from-transparent via-[#FF7A00]/60 to-transparent pointer-events-none" />

      {/* Primary Center Golden Ambient Glow Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] sm:w-[850px] sm:h-[480px] lg:w-[1100px] lg:h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,122,0,0.18)_0%,rgba(255,87,34,0.06)_42%,transparent_72%)] blur-3xl pointer-events-none -z-0" />

      {/* Secondary Top Ambient Flare */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(255,122,0,0.12)_0%,transparent_65%)] blur-2xl pointer-events-none -z-0" />

      {/* Bottom Horizon Amber Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[280px] bg-[radial-gradient(ellipse_at_bottom,rgba(255,122,0,0.14)_0%,transparent_60%)] blur-2xl pointer-events-none -z-0" />

      {/* Subtle Concentric Aperture Rings for Cinematic Atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] sm:w-[950px] sm:h-[950px] rounded-full border border-[#FF7A00]/15 pointer-events-none -z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1050px] h-[1050px] sm:w-[1350px] sm:h-[1350px] rounded-full border border-[#2A2A2A]/40 pointer-events-none -z-0" />

      {/* Floating Gold Particle-like Dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-0">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            animate={{
              y: [-12, 12, -12],
              opacity: [0.25, 0.8, 0.25],
              scale: [0.85, 1.2, 0.85],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            className="absolute rounded-full bg-[#FF7A00] shadow-[0_0_10px_#FF7A00]"
          />
        ))}
      </div>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center"
        >
          {/* Eyebrow Pill Badge */}
          <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] shadow-[0_0_20px_rgba(0,0,0,0.5)] backdrop-blur-md">
              <GeminiStar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF7A00]" />
              <span className="font-small-label text-[10.5px] sm:text-xs font-bold uppercase tracking-[3px] text-[#FF7A00]">
                SHOOTIVE — CREATIVE STUDIO
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={itemVariants}
            className="font-section-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-[#FFFFFF] leading-[1.1] sm:leading-[1.1] max-w-4xl"
          >
            Your Brand Has a Story.{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] via-[#FFA033] to-[#FF7A00]">
                Let&apos;s Tell It.
              </span>
              {/* Subtle text underline glow */}
              <span
                aria-hidden="true"
                className="absolute -inset-x-2 -bottom-1 h-3 bg-[#FF7A00]/15 blur-md -z-10 rounded-full"
              />
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="font-body-text mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-[#B5B5B5] max-w-2xl sm:max-w-3xl leading-relaxed font-normal"
          >
            From capturing your first promotional video to building your complete digital presence, we&apos;re here to bring your vision to life.{" "}
            <span className="text-[#FFFFFF] font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] to-[#FFA033] block sm:inline mt-1 sm:mt-0">
              Let&apos;s Create Something Magical.
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md sm:max-w-none"
          >
            {/* Primary Solid Orange Button: BOOK YOUR SHOOT -> WhatsApp */}
            <motion.a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 sm:px-10 sm:py-4.5 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF5500] hover:from-[#FFA033] hover:to-[#FF6B00] text-black font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-[0_0_30px_rgba(255,122,0,0.35)] hover:shadow-[0_0_45px_rgba(255,122,0,0.6)] transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* Animated subtle shimmer highlight inside button */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <GeminiStar className="w-4 h-4 text-black transition-transform duration-300 group-hover:rotate-12 fill-current" />
              <span>BOOK YOUR SHOOT</span>
              <ArrowRight className="w-4 h-4 text-black transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            {/* Outlined Orange Border Button: CALL US: 94813 44063 */}
            <motion.a
              href={getCallUrl()}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 sm:px-10 sm:py-4.5 rounded-full border border-[#FF7A00] hover:border-[#FFA033] bg-[#161616]/70 hover:bg-[#FF7A00]/10 text-white hover:text-[#FFA033] font-bold text-xs sm:text-sm tracking-wider uppercase backdrop-blur-md shadow-lg transition-all duration-300 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#FF7A00] transition-transform duration-300 group-hover:scale-110" />
              <span>CALL: 94813 44063</span>
            </motion.a>
          </motion.div>

          {/* Trust Reassurance Chips */}
          <motion.div
            variants={itemVariants}
            className="mt-16 sm:mt-20 w-full max-w-3xl pt-8 border-t border-white/[0.08]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 text-left">
              {TRUST_POINTS.map((point, index) => {
                const IconComponent = point.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#111116]/80 border border-white/[0.08] backdrop-blur-sm transition-all duration-300 hover:border-[#FF7A00]/30 hover:bg-[#16161D]"
                  >
                    <div className="mt-0.5 w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 text-[#FF7A00]">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-[#FFFFFF] font-['Space_Grotesk',sans-serif]">
                        {point.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-[#B5B5B5] font-['Inter',sans-serif] mt-0.5 leading-snug">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Direct Quick WhatsApp Note */}
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#B5B5B5]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>
                Instant inquiries &amp; project consultation via WhatsApp:{" "}
                <a
                  href={getWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF7A00] hover:underline hover:text-[#FFA033] transition-colors font-semibold"
                >
                  +91 93537 22645
                </a>
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

