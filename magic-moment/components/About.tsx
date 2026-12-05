"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  Film,
  Award,
  Users,
  Clock,
  ArrowRight,
  Camera,
  Play,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import GeminiStar from "./GeminiStar";

interface StatItemProps {
  value: number;
  suffix?: string;
  label: string;
  description: string;
  icon: React.ElementType;
  delayIndex: number;
}

function StatCounter({
  value,
  suffix = "",
  duration = 2,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTimestamp: number | null = null;
    const durationMs = duration * 1000;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth cubic ease-out
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easedProgress * value));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    const animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

function StatCard({ value, suffix, label, description, icon: Icon, delayIndex }: StatItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: delayIndex * 0.12, ease: "easeOut" }}
      className="group relative bg-[#111116]/90 hover:bg-[#16161d] border border-white/[0.08] hover:border-[#FF7A00]/50 rounded-2xl p-6 sm:p-7 transition-all duration-300 overflow-hidden shadow-xl hover:shadow-[0_8px_30px_rgba(255,122,0,0.14)]"
    >
      {/* Top subtle corner accent glow */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#FF7A00]/10 rounded-full blur-xl group-hover:bg-[#FF7A00]/25 transition-all duration-500 pointer-events-none" />

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-white/[0.04] group-hover:bg-[#FF7A00]/15 border border-white/[0.08] group-hover:border-[#FF7A00]/40 flex items-center justify-center text-[#FF7A00] transition-all duration-300">
            <Icon className="w-6 h-6 transition-transform group-hover:scale-110" />
          </div>
          <span className="text-xs uppercase tracking-widest text-[#B5B5B5] font-mono">
            0{delayIndex + 1}
          </span>
        </div>

        <div>
          <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif] group-hover:text-[#FF7A00] transition-colors duration-300">
            <StatCounter value={value} suffix={suffix} />
          </div>
          <h4 className="mt-2 text-sm sm:text-base font-semibold text-white tracking-wide">
            {label}
          </h4>
          <p className="mt-1 text-xs sm:text-sm text-[#B5B5B5] leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });

  const stats = [
    {
      value: 50,
      suffix: "+",
      label: "Projects Completed",
      description: "Weddings, commercials, promos & creative films",
      icon: Film,
    },
    {
      value: 30,
      suffix: "+",
      label: "Happy Clients",
      description: "Growing businesses & individual celebrations",
      icon: Users,
    },
    {
      value: 2,
      suffix: "+",
      label: "Years Experience",
      description: "Delivering cinematic visual mastery & stories",
      icon: Clock,
    },
    {
      value: 100,
      suffix: "%",
      label: "Client Satisfaction",
      description: "Dedicated to precision, passion & prompt delivery",
      icon: Award,
    },
  ];

  const highlights = [
    {
      title: "Cinematic Storytelling",
      desc: "Every frame crafted with narrative purpose, rich grading, and emotion.",
    },
    {
      title: "State-of-the-Art Gear",
      desc: "Ultra HD 4K cinema cameras, aerial drone views, and studio audio.",
    },
    {
      title: "Strategic Impact",
      desc: "Designed to expand your brand's reach and convert viewers into believers.",
    },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative bg-[#0A0A0C] py-24 sm:py-28 md:py-32 lg:py-36 overflow-hidden text-white"
    >
      {/* Background Ambient Glow & Cinematic Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle radial ambient light */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#FF7A00]/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 left-[-100px] w-[450px] h-[450px] bg-[#FF7A00]/5 rounded-full blur-[120px]" />
        {/* Subtle background grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38383812_1px,transparent_1px),linear-gradient(to_bottom,#38383812_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_50%,#000_60%,transparent_100%)] opacity-70" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Split Layout: Content + Decorative Element */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Text & Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Label / Tag with decorative gold line */}
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="w-8 sm:w-10 h-[2px] bg-[#FF7A00] rounded-full" />
              <span className="font-small-label text-[10.5px] sm:text-xs font-bold tracking-[3px] text-[#FF7A00] uppercase">
                WHO WE ARE
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-section-heading text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal text-white tracking-tight leading-[1.16] mb-6">
              Turning Moments Into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] via-[#FFA033] to-[#FF7A00]">
                Memories.
              </span>
              <br />
              Ideas Into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] via-[#FFA033] to-[#FF7A00]">
                Impact.
              </span>
            </h2>

            {/* Content paragraph */}
            <p className="font-body-text text-[#B5B5B5] text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-normal">
              <strong className="text-white font-semibold">Shootive</strong> is a premier creative video
              production brand focused on professional videography, cinematic storytelling and business promotions.
              We combine creativity, technology and visual excellence to create memorable experiences for individuals
              and impactful content for growing businesses.
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-10 pt-2">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#121217]/90 border border-white/[0.08] rounded-xl p-4 hover:border-[#FF7A00]/40 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2 text-[#FF7A00]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-white">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#B5B5B5] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF5500] text-black font-extrabold text-sm sm:text-base hover:from-[#FFA033] hover:to-[#FF6B00] transition-all duration-300 shadow-[0_0_25px_rgba(255,122,0,0.35)] hover:shadow-[0_0_35px_rgba(255,122,0,0.55)] group"
              >
                <span>Discover Services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#121217] border border-white/[0.12] hover:border-[#FF7A00]/60 text-white hover:text-[#FFA033] font-semibold text-sm sm:text-base transition-all duration-300"
              >
                <span>Let&apos;s Connect</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Stylized Cinematic Decorative Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Ambient Backlight Behind Decorative Frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF7A00]/20 via-[#FF7A00]/5 to-transparent rounded-3xl blur-2xl -z-10" />

            {/* Stylized Viewfinder / Camera Display Graphic */}
            <div className="w-full max-w-md sm:max-w-lg lg:max-w-none bg-gradient-to-b from-[#141419] via-[#0E0E12] to-[#08080A] border border-white/[0.1] rounded-3xl p-6 sm:p-8 relative shadow-2xl overflow-hidden group">
              {/* Corner Viewfinder Guides */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#FF7A00]" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#FF7A00]" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#FF7A00]" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#FF7A00]" />

              {/* Top Camera HUD Bar */}
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.08] text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-white font-bold tracking-wider">REC</span>
                  <span className="text-[#B5B5B5] ml-2">00:03:42:18</span>
                </div>
                <div className="flex items-center gap-2 text-[#FF7A00]">
                  <span className="px-2 py-0.5 rounded bg-[#252525] border border-[#383838] text-[10px] uppercase font-semibold">
                    4K RAW
                  </span>
                  <span className="text-[#B5B5B5]">60 FPS</span>
                </div>
              </div>

              {/* Center Abstract Visual / Lens Aperture Core */}
              <div className="relative my-8 sm:my-10 flex items-center justify-center">
                {/* Outer concentric pulsing ring */}
                <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-dashed border-[#FF7A00]/25 flex items-center justify-center animate-[spin_40s_linear_infinite]" />

                {/* Middle gradient ring */}
                <div className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-white/10 bg-gradient-to-br from-[#1C1C24]/80 via-[#121217]/50 to-[#0A0A0C] flex items-center justify-center shadow-inner" />

                {/* Inner glowing core */}
                <div className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-[#FF7A00]/20 via-[#0A0A0C] to-[#FF7A00]/10 border border-[#FF7A00]/40 flex items-center justify-center shadow-[0_0_30px_rgba(255,122,0,0.2)]">
                  {/* Lens center emblem */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0A0A0C] border-2 border-[#FF7A00] flex items-center justify-center text-[#FF7A00] shadow-[0_0_20px_rgba(255,122,0,0.3)]">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#FF7A00] translate-x-0.5" />
                  </div>
                </div>

                {/* Focus Crosshairs */}
                <div className="absolute w-24 h-0.5 bg-[#FF7A00]/30 pointer-events-none" />
                <div className="absolute h-24 w-0.5 bg-[#FF7A00]/30 pointer-events-none" />
              </div>

              {/* Floating Badge 1 - Top Left */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-16 left-6 bg-[#16161D]/90 backdrop-blur-md border border-white/10 hover:border-[#FF7A00]/40 rounded-xl px-3.5 py-2 flex items-center gap-2.5 shadow-xl text-xs"
              >
                <div className="p-1 rounded bg-[#FF7A00]/15 text-[#FF7A00]">
                  <GeminiStar className="w-3.5 h-3.5 fill-current" />
                </div>
                <div>
                  <div className="text-white font-medium text-[11px]">Cinematic Grade</div>
                  <div className="text-[#B5B5B5] text-[10px]">Shootive Standard</div>
                </div>
              </motion.div>

              {/* Floating Badge 2 - Bottom Right */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 right-6 bg-[#16161D]/90 backdrop-blur-md border border-white/10 hover:border-[#FF7A00]/40 rounded-xl px-3.5 py-2 flex items-center gap-2.5 shadow-xl text-xs"
              >
                <div className="p-1 rounded bg-[#FF7A00]/15 text-[#FF7A00]">
                  <Camera className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-white font-medium text-[11px]">Dynamic Framing</div>
                  <div className="text-[#FF7A00] text-[10px] font-mono">f/1.4 â€¢ 24mm</div>
                </div>
              </motion.div>

              {/* Bottom Camera Settings Footer */}
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#B5B5B5]">
                <div className="flex items-center gap-3">
                  <span>ISO 400</span>
                  <span className="text-white/20">|</span>
                  <span>5600K</span>
                  <span className="text-white/20">|</span>
                  <span>180Â° SHUTTER</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#FF7A00]">
                  <span className="w-1.5 h-3 bg-[#FF7A00] rounded-xs" />
                  <span className="w-1.5 h-4 bg-[#FF7A00] rounded-xs" />
                  <span className="w-1.5 h-2 bg-[#FF7A00] rounded-xs" />
                  <span className="w-1.5 h-5 bg-[#FF7A00] rounded-xs" />
                  <span className="text-[10px] text-white ml-1">AUDIO</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Animated Stats & Highlights */}
        <div className="mt-20 pt-14 border-t border-white/[0.08]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                description={stat.description}
                icon={stat.icon}
                delayIndex={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

