"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Users,
  Sparkles,
  ArrowRight,
  Globe2,
  Video,
  CheckCircle2,
  TrendingUp,
  MessageCircle,
  Share2,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/components/ThemeProvider";
import { getCallUrl } from "@/lib/contact";

function InstagramIcon({ className = "w-4 h-4", ...props }: React.SVGProps<SVGSVGElement>) {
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

interface InfluencerProfile {
  id: string;
  name: string;
  handle: string;
  instagramUrl: string;
  location: string;
  followers: string;
  followersCount: number;
  categories: string[];
  about: string;
  aboutSecondary: string;
  contentFocus: string;
  language: string;
  image: string;
  verified?: boolean;
}

const INFLUENCERS: InfluencerProfile[] = [
  {
    id: "hamdan-zaki",
    name: "Hamdan Zaki",
    handle: "@hamdan_zaki_officiall",
    instagramUrl: "https://www.instagram.com/hamdan_zaki_officiall/",
    location: "Sindhanur, Karnataka",
    followers: "21.5K+",
    followersCount: 21500,
    categories: ["Blogger", "Lifestyle", "Business Promotions"],
    about:
      "A creative content creator showcasing local businesses, brands and everyday stories through engaging videos.",
    aboutSecondary:
      "Helping businesses gain visibility and connect with audiences through authentic promotional content.",
    contentFocus: "Business Promotions, Lifestyle & Local Discoveries",
    language: "Kannada",
    image: "/influencers/hamdan.jpg",
    verified: true,
  },
  {
    id: "manjunath-t",
    name: "Manjunath T",
    handle: "@kiddu_143",
    instagramUrl: "https://www.instagram.com/kiddu_143/",
    location: "Gangavathi, Karnataka",
    followers: "234K+",
    followersCount: 234000,
    categories: ["Blogger", "Entertainment", "Digital Creator"],
    about:
      "A popular Kannada content creator known for entertaining videos and engaging storytelling.",
    aboutSecondary:
      "Connecting with a massive audience through relatable content, creativity and promotional collaborations.",
    contentFocus: "Entertainment, Lifestyle & Promotions",
    language: "Kannada",
    image: "/influencers/manjunath.jpg",
    verified: true,
  },
  {
    id: "mustafa",
    name: "Mustafa",
    handle: "@mustafa_official37",
    instagramUrl: "https://www.instagram.com/mustafa_official37/",
    location: "Gangavathi, Karnataka",
    followers: "248K+",
    followersCount: 248000,
    categories: ["Lifestyle", "Entertainment", "Brand Promotions"],
    about:
      "A dynamic digital creator creating entertaining content that connects with a wide audience.",
    aboutSecondary:
      "Helping brands reach potential customers through creative collaborations and engaging videos.",
    contentFocus: "Entertainment, Lifestyle & Brand Promotions",
    language: "Kannada",
    image: "/influencers/mustafa.jpg",
    verified: true,
  },
  {
    id: "raynu-shetty",
    name: "Raynu Shetty",
    handle: "@the_hungry_raichurian",
    instagramUrl: "https://www.instagram.com/the_hungry_raichurian/",
    location: "Raichur, Karnataka",
    followers: "121K+",
    followersCount: 121000,
    categories: ["Food Blogger", "Local Discoveries", "Brand Promotions"],
    about:
      "Exploring Raichur's food culture, hidden gems and exciting local brands through engaging content.",
    aboutSecondary:
      "Discovering unique food experiences and helping local businesses gain recognition.",
    contentFocus: "Food Reviews, Restaurants & Local Brands",
    language: "Kannada",
    image: "/influencers/raynu.jpg",
    verified: true,
  },
  {
    id: "salman",
    name: "Salman",
    handle: "@raichur360",
    instagramUrl: "https://www.instagram.com/raichur360/",
    location: "Raichur, Karnataka",
    followers: "43.2K+",
    followersCount: 43200,
    categories: ["Local Blogger", "City Updates", "Digital Promotions"],
    about:
      "Bringing Raichur closer to everyone through local stories, business discoveries and city highlights.",
    aboutSecondary:
      "A platform dedicated to showcasing local businesses, community experiences and everything Raichur has to offer.",
    contentFocus: "Local Businesses, City Updates & Promotions",
    language: "Kannada",
    image: "/influencers/salman.jpg",
    verified: true,
  },
];

export default function InfluencersPage() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  const handleShare = (influencer: InfluencerProfile) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(influencer.instagramUrl);
      setCopiedId(influencer.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isLight ? "bg-[#F8F9FB] text-[#202124]" : "bg-[#101010] text-white"
      }`}
    >
      <Navbar />

      <main className="pt-28 sm:pt-36 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* =========================================================================
              PAGE HEADER
              ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
          >
            {/* Small Label */}
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-3.5 border ${
                isLight
                  ? "bg-[#FFF1E6] border-[#F36B21]/25 text-[#F36B21]"
                  : "bg-[#2A1810] border-[#F36B21]/30 text-[#F36B21]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F36B21]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase font-['Space_Grotesk',sans-serif]">
                OUR CREATOR NETWORK
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className={`text-3xl sm:text-5xl lg:text-5xl font-bold tracking-tight font-['Space_Grotesk',sans-serif] ${
                isLight ? "text-[#202124]" : "text-white"
              }`}
            >
              Meet Our Influencers
            </h1>

            {/* Subtitle */}
            <p
              className={`mt-4 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto ${
                isLight ? "text-[#666666]" : "text-[#A0A0A0]"
              }`}
            >
              Connect with influential local creators who bring brands closer to their audiences.
              Discover creators who inspire communities, promote businesses and help brands grow.
            </p>

            {/* Network Metric Highlights */}
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-lg mx-auto">
              <div
                className={`py-3 px-2 rounded-xl border text-center ${
                  isLight
                    ? "bg-white border-[#E8E8E8] shadow-xs"
                    : "bg-[#181818] border-[#2A2A2A]"
                }`}
              >
                <span className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk',sans-serif] text-[#F36B21] block">
                  665K+
                </span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold opacity-70">
                  Combined Reach
                </span>
              </div>
              <div
                className={`py-3 px-2 rounded-xl border text-center ${
                  isLight
                    ? "bg-white border-[#E8E8E8] shadow-xs"
                    : "bg-[#181818] border-[#2A2A2A]"
                }`}
              >
                <span className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk',sans-serif] text-[#F36B21] block">
                  100%
                </span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold opacity-70">
                  Local Impact
                </span>
              </div>
              <div
                className={`py-3 px-2 rounded-xl border text-center ${
                  isLight
                    ? "bg-white border-[#E8E8E8] shadow-xs"
                    : "bg-[#181818] border-[#2A2A2A]"
                }`}
              >
                <span className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk',sans-serif] text-[#F36B21] block">
                  Kannada
                </span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold opacity-70">
                  Native Language
                </span>
              </div>
            </div>
          </motion.div>

          {/* =========================================================================
              INFLUENCER PROFILE CARDS (HORIZONTAL FORMAT INSPIRED BY REFERENCE)
              ========================================================================= */}
          <div className="space-y-6 sm:space-y-8">
            {INFLUENCERS.map((influencer, idx) => {
              return (
                <motion.article
                  key={influencer.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 p-5 sm:p-7 overflow-hidden ${
                    isLight
                      ? "bg-white border-[#E8E8E8] shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:border-[#F36B21]/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                      : "bg-[#1C1C1C] border-[#2A2A2A] shadow-[0_4px_24px_rgba(0,0,0,0.4)] hover:border-[#F36B21]/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-6 sm:gap-7">
                    {/* -------------------------------------------------------------
                        LEFT SECTION: Large Square Profile Image with Orange Backdrop
                        ------------------------------------------------------------- */}
                    <div className="w-full sm:w-52 md:w-60 h-64 sm:h-auto sm:self-stretch shrink-0 relative">
                      <div
                        className={`w-full h-full rounded-2xl overflow-hidden flex items-center justify-center p-2 border transition-colors ${
                          isLight
                            ? "bg-gradient-to-br from-[#FFF0E6] to-[#FFE2CC] border-[#F36B21]/20"
                            : "bg-gradient-to-br from-[#2D1B10] to-[#1E140E] border-[#F36B21]/30"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={influencer.image}
                          alt={influencer.name}
                          className="w-full h-full object-cover rounded-xl shadow-xs transition-transform duration-300 hover:scale-105"
                          loading="lazy"
                        />
                      </div>

                      {/* Floating Followers Pill on Image */}
                      <div className="absolute bottom-4 left-4 z-10">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-black/85 text-white backdrop-blur-md border border-white/20 shadow-md">
                          <Users className="w-3.5 h-3.5 text-[#F36B21]" />
                          <span>{influencer.followers}</span>
                        </span>
                      </div>
                    </div>

                    {/* -------------------------------------------------------------
                        RIGHT SECTION: Influencer Details, About & Actions
                        ------------------------------------------------------------- */}
                    <div className="flex-1 flex flex-col justify-between w-full">
                      <div>
                        {/* Top Row: Name, Handle & Location Badge */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h2
                                className={`text-2xl sm:text-3xl font-bold font-['Space_Grotesk',sans-serif] tracking-tight ${
                                  isLight ? "text-[#202124]" : "text-white"
                                }`}
                              >
                                {influencer.name}
                              </h2>
                              {influencer.verified && (
                                <CheckCircle2 className="w-5 h-5 text-[#F36B21] shrink-0 fill-[#F36B21]/15" />
                              )}
                            </div>

                            <a
                              href={influencer.instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold font-mono text-[#F36B21] hover:underline mt-0.5"
                            >
                              <InstagramIcon className="w-3.5 h-3.5" />
                              <span>{influencer.handle}</span>
                            </a>
                          </div>

                          {/* Location Badge */}
                          <div
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold self-start shrink-0 border ${
                              isLight
                                ? "bg-[#F8F9FB] border-[#E8E8E8] text-[#666666]"
                                : "bg-[#141414] border-[#2A2A2A] text-[#A0A0A0]"
                            }`}
                          >
                            <MapPin className="w-3.5 h-3.5 text-[#F36B21]" />
                            <span>{influencer.location}</span>
                          </div>
                        </div>

                        {/* Professional Category Tags */}
                        <div className="flex flex-wrap gap-1.5 my-3">
                          {influencer.categories.map((cat, cIdx) => (
                            <span
                              key={cIdx}
                              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                isLight
                                  ? "bg-[#FFF1E6] border-[#F36B21]/20 text-[#F36B21]"
                                  : "bg-[#2A1810] border-[#F36B21]/30 text-[#F36B21]"
                              }`}
                            >
                              {cat}
                            </span>
                          ))}
                        </div>

                        {/* About Me Section (2-line description) */}
                        <div className="my-3 space-y-1">
                          <span
                            className={`text-[10px] font-bold tracking-widest uppercase block ${
                              isLight ? "text-[#888888]" : "text-[#777777]"
                            }`}
                          >
                            ABOUT CREATOR
                          </span>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                              isLight ? "text-[#444444]" : "text-[#CCCCCC]"
                            }`}
                          >
                            {influencer.about}
                          </p>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                              isLight ? "text-[#666666]" : "text-[#9E9E9E]"
                            }`}
                          >
                            {influencer.aboutSecondary}
                          </p>
                        </div>

                        {/* Content Focus & Language Specs */}
                        <div
                          className={`mt-3.5 p-3 rounded-xl border text-xs grid grid-cols-1 sm:grid-cols-2 gap-2.5 ${
                            isLight
                              ? "bg-[#F8F9FB] border-[#E8E8E8] text-[#202124]"
                              : "bg-[#141414] border-[#2A2A2A] text-[#D0D0D0]"
                          }`}
                        >
                          <div>
                            <span
                              className={`text-[10px] uppercase font-bold tracking-wider block ${
                                isLight ? "text-[#888888]" : "text-[#777777]"
                              }`}
                            >
                              Content Focus
                            </span>
                            <span className="font-semibold text-[11px] sm:text-xs text-[#F36B21] flex items-center gap-1.5 mt-0.5">
                              <Video className="w-3.5 h-3.5 shrink-0" />
                              <span>{influencer.contentFocus}</span>
                            </span>
                          </div>

                          <div>
                            <span
                              className={`text-[10px] uppercase font-bold tracking-wider block ${
                                isLight ? "text-[#888888]" : "text-[#777777]"
                              }`}
                            >
                              Language &amp; Region
                            </span>
                            <span className="font-semibold text-[11px] sm:text-xs flex items-center gap-1.5 mt-0.5">
                              <Globe2 className="w-3.5 h-3.5 text-[#F36B21] shrink-0" />
                              <span>{influencer.language} • Karnataka</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Action Buttons */}
                      <div className="pt-5 mt-4 border-t flex flex-wrap items-center justify-between gap-3 border-current/10">
                        <div className="flex items-center gap-2">
                          {/* Instagram Profile Button */}
                          <a
                            href={influencer.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2.5 px-4 sm:px-5 rounded-xl font-bold text-xs sm:text-sm tracking-wide inline-flex items-center gap-2 bg-[#F36B21] hover:bg-[#E05B11] text-white shadow-sm transition-all duration-200 cursor-pointer"
                          >
                            <InstagramIcon className="w-4 h-4" />
                            <span>View Instagram Profile ↗</span>
                          </a>

                          {/* Quick Share Link */}
                          <button
                            type="button"
                            onClick={() => handleShare(influencer)}
                            className={`p-2.5 rounded-xl border transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1.5 ${
                              isLight
                                ? "bg-white border-[#E8E8E8] hover:bg-slate-50 text-[#666666]"
                                : "bg-[#181818] border-[#2A2A2A] hover:bg-[#202020] text-[#9E9E9E]"
                            }`}
                            title="Copy profile link"
                            aria-label={`Copy link for ${influencer.name}`}
                          >
                            <Share2 className="w-4 h-4" />
                            <span className="hidden sm:inline">
                              {copiedId === influencer.id ? "Copied!" : "Share"}
                            </span>
                          </button>
                        </div>

                        {/* Direct Call to Book Creator Shoot: 94813 44063 */}
                        <a
                          href={getCallUrl()}
                          className={`py-2 px-3.5 sm:px-4 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center gap-2 border transition-all duration-200 cursor-pointer shadow-sm hover:scale-[1.02] active:scale-[0.98] ${
                            isLight
                              ? "bg-slate-50 hover:bg-orange-50 border-slate-200 hover:border-[#F36B21] text-[#202124] hover:text-[#F36B21]"
                              : "bg-[#181818] hover:bg-[#222] border-[#2A2A2A] hover:border-[#F36B21] text-white hover:text-[#F36B21]"
                          }`}
                          title={`Call 94813 44063 to book brand shoot with ${influencer.name.split(" ")[0]}`}
                          aria-label={`Call 94813 44063 to book brand shoot with ${influencer.name.split(" ")[0]}`}
                        >
                          <Phone className="w-3.5 h-3.5 text-[#F36B21] fill-current" />
                          <span className="hidden sm:inline">Call to Book with {influencer.name.split(" ")[0]}: 94813 44063</span>
                          <span className="sm:hidden">Call: 94813 44063</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* =========================================================================
              COLLABORATION CALL TO ACTION
              ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`mt-16 rounded-2xl sm:rounded-3xl border p-8 sm:p-10 text-center transition-all ${
              isLight
                ? "bg-white border-[#E8E8E8] shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
                : "bg-[#1C1C1C] border-[#2A2A2A] shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            }`}
          >
            <div className="max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-[#F36B21]">
                START A COLLABORATION
              </span>
              <h3
                className={`text-2xl sm:text-3xl font-bold font-['Space_Grotesk',sans-serif] ${
                  isLight ? "text-[#202124]" : "text-white"
                }`}
              >
                Want to feature your brand with our creators?
              </h3>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isLight ? "text-[#666666]" : "text-[#A0A0A0]"
                }`}
              >
                Whether you need on-location shoots, product reviews, or dedicated creator reels, SHOOTIVE connects you directly with top local voices across Karnataka.
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={getCallUrl()}
                  className="py-3 px-6 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-[#F36B21] hover:bg-[#E05B11] text-white shadow-sm transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
                  title="Call Shootive: 94813 44063"
                  aria-label="Call Shootive at 94813 44063"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Call Now: 94813 44063</span>
                </a>

                <a
                  href="https://wa.me/919353722645?text=Hi%20Shootive,%20I'd%20like%20to%20collaborate%20with%20your%20influencer%20network."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`py-3 px-6 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider border transition-colors inline-flex items-center gap-2 cursor-pointer ${
                    isLight
                      ? "bg-[#F8F9FB] border-[#E8E8E8] text-[#202124] hover:bg-slate-100"
                      : "bg-[#141414] border-[#2A2A2A] text-white hover:bg-[#202020]"
                  }`}
                >
                  <MessageCircle className="w-4 h-4 text-[#F36B21]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
