"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Check,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Upload,
  Calendar,
  MapPin,
  Building2,
  User,
  Phone,
  Flame,
  Gift,
  Copy,
  QrCode,
  Sun,
  Moon,
  Home,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { supabase } from "@/lib/supabaseClient";

interface PackageData {
  id: "rapid-shoot" | "half-day-shoot";
  name: string;
  tag: string;
  price: number;
  advance: number;
  remaining: number;
  duration: string;
  reels: string;
  crew: string;
  bonus: string;
  extraHourRate: number;
  isPopular?: boolean;
}

const PACKAGES: Record<string, PackageData> = {
  "rapid-shoot": {
    id: "rapid-shoot",
    name: "RAPID SHOOT",
    tag: "QUICK CONTENT",
    price: 1999,
    advance: 999.5,
    remaining: 999.5,
    duration: "Up to 2 Hours",
    reels: "1–2 Edited Reels",
    crew: "2 Professional Crew Members",
    bonus: "1 Free Promotional Poster",
    extraHourRate: 500,
  },
  "half-day-shoot": {
    id: "half-day-shoot",
    name: "HALF-DAY SHOOT",
    tag: "MOST POPULAR",
    price: 4999,
    advance: 2499.5,
    remaining: 2499.5,
    duration: "Up to 5 Hours",
    reels: "3 Edited Reels",
    crew: "3 Professional Crew Members",
    bonus: "1 Free Promotional Poster",
    extraHourRate: 500,
    isPopular: true,
  },
};

const BUSINESS_CATEGORIES = [
  "E-Commerce & D2C Brands",
  "Restaurant, Café & Food Brands",
  "Fashion, Apparel & Lifestyle",
  "Real Estate & Interior Design",
  "Health, Fitness & Wellness",
  "Tech, SaaS & Startups",
  "Creator, Influencer & Artist",
  "Corporate & Enterprise",
  "Hospitality & Events",
  "Other",
];

function SinglePageBookingContent() {
  const searchParams = useSearchParams();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  // URL Query param pre-selection
  const initialPkg = searchParams.get("package") === "rapid-shoot" ? "rapid-shoot" : "half-day-shoot";

  // 01. Package Selection
  const [selectedPackage, setSelectedPackage] = useState<"rapid-shoot" | "half-day-shoot">(initialPkg);

  // 02. Your Details
  const [brandName, setBrandName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [businessCategory, setBusinessCategory] = useState(BUSINESS_CATEGORIES[0]);
  const [instagramProfile, setInstagramProfile] = useState("");

  // 02.1 Freelancer Promotion (Mandatory Yes/No, conditional fields)
  const [needFreelancer, setNeedFreelancer] = useState<"yes" | "no" | "">("");
  const [targetCity, setTargetCity] = useState("");
  const [freelancerDays, setFreelancerDays] = useState("1 Day");
  const [freelancerDate, setFreelancerDate] = useState("");

  // 03. Shoot Schedule
  const [shootDate, setShootDate] = useState("");
  const [shootTime, setShootTime] = useState("Morning (09:00 AM - 12:00 PM)");
  const [shootLocation, setShootLocation] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  // 04. Booking Payment
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "Bank Transfer">("UPI");
  const [transactionId, setTransactionId] = useState("");
  const [screenshotName, setScreenshotName] = useState("");
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const currentPkg = PACKAGES[selectedPackage];

  const copyUpiId = () => {
    navigator.clipboard.writeText("shootive@icici");
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!brandName.trim() || !contactPerson.trim() || !mobileNumber.trim() || !shootDate || !shootLocation.trim()) {
      alert("Please fill in all required fields (*).");
      return;
    }

    if (!needFreelancer) {
      alert("Please specify if you need a freelancer for promoting your business (Yes or No).");
      return;
    }

    if (needFreelancer === "yes") {
      if (!targetCity.trim()) {
        alert("Please enter the target city for your freelancer promotion.");
        return;
      }
      if (!freelancerDate.trim()) {
        alert("Please select the preferred date for the freelancer promotion.");
        return;
      }
    }

    if (!agreedToTerms) {
      alert("Please confirm the booking agreement checkbox to proceed.");
      return;
    }

    setIsSubmitting(true);
    const ref = `SHT-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      let uploadedScreenshotUrl: string | null = null;

      // 1. Upload payment screenshot to Supabase Storage if attached
      if (screenshotFile) {
        const fileExt = screenshotFile.name.split(".").pop();
        const filePath = `${ref}-${Date.now()}.${fileExt}`;
        const { error: uploadErr } = await supabase.storage
          .from("payment-proofs")
          .upload(filePath, screenshotFile, {
            cacheControl: "3600",
            upsert: true,
          });

        if (!uploadErr) {
          const { data: publicUrlData } = supabase.storage
            .from("payment-proofs")
            .getPublicUrl(filePath);
          uploadedScreenshotUrl = publicUrlData.publicUrl;
        } else {
          console.warn("Storage upload notice:", uploadErr.message);
        }
      }

      // 2. Insert record into Supabase PostgreSQL bookings table
      const { error: insertErr } = await supabase.from("bookings").insert([
        {
          booking_ref: ref,
          package_id: selectedPackage,
          package_name: currentPkg.name,
          package_tag: currentPkg.tag,
          total_price: currentPkg.price,
          advance_amount: currentPkg.advance,
          remaining_balance: currentPkg.remaining,
          duration: currentPkg.duration,
          reels_count: currentPkg.reels,
          crew_count: currentPkg.crew,
          bonus_item: currentPkg.bonus,
          extra_hour_rate: currentPkg.extraHourRate,
          brand_name: brandName.trim(),
          contact_person: contactPerson.trim(),
          mobile_number: mobileNumber.trim(),
          business_category: businessCategory,
          instagram_profile: instagramProfile.trim() || null,
          need_freelancer: needFreelancer === "yes",
          target_city: needFreelancer === "yes" ? targetCity.trim() : null,
          freelancer_duration: needFreelancer === "yes" ? freelancerDays : null,
          freelancer_date: needFreelancer === "yes" && freelancerDate ? freelancerDate : null,
          shoot_date: shootDate,
          shoot_time: shootTime,
          shoot_location: shootLocation.trim(),
          additional_notes: additionalRequirements.trim() || null,
          payment_method: paymentMethod,
          transaction_id: transactionId.trim() || null,
          screenshot_url: uploadedScreenshotUrl,
          agreed_to_terms: true,
          payment_status: "PENDING_VERIFICATION",
          booking_status: "REQUESTED",
        },
      ]);

      if (insertErr) {
        console.error("Supabase insert error:", insertErr);
      }

      setBookingRef(ref);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      console.error("Submission error:", err);
      // Fallback display
      setBookingRef(ref);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppInstant = () => {
    const text = encodeURIComponent(
      `*SHOOTIVE — BOOKING REQUEST*\n` +
      `------------------------------------\n` +
      `*Ref:* ${bookingRef}\n` +
      `*Package:* ${currentPkg.name} (Total: ₹${currentPkg.price.toLocaleString("en-IN")})\n` +
      `*50% Advance:* ₹${currentPkg.advance.toLocaleString("en-IN")}\n` +
      `*Brand:* ${brandName}\n` +
      `*Contact Person:* ${contactPerson}\n` +
      `*Mobile/WhatsApp:* ${mobileNumber}\n` +
      `*Category:* ${businessCategory}\n` +
      `*Instagram:* ${instagramProfile || "N/A"}\n` +
      `*Freelancer Promotion:* ${needFreelancer === "yes" ? `Yes (City: ${targetCity}, Duration: ${freelancerDays}, Date: ${freelancerDate})` : "No"}\n` +
      `*Shoot Date:* ${shootDate} (${shootTime})\n` +
      `*Location:* ${shootLocation}\n` +
      `*Notes:* ${additionalRequirements || "None"}\n` +
      `*Payment Method:* ${paymentMethod}\n` +
      `*UTR / Trans ID:* ${transactionId || "Awaiting Verification"}\n` +
      `------------------------------------\n` +
      `Please verify my 50% advance payment and confirm my shoot schedule!`
    );
    window.open(`https://wa.me/919353722645?text=${text}`, "_blank");
  };

  return (
    <div
      className={`min-h-screen py-8 sm:py-14 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        isLight ? "bg-[#F8FAFC] text-slate-900" : "bg-[#09090C] text-white"
      }`}
    >
      {/* Background Ambient Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(circle,_rgba(255,122,0,0.14)_0%,_transparent_70%)] blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* =========================================================================
            HEADER BAR
            ========================================================================= */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-current/10">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wide uppercase group hover:text-[#FF7A00] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-[#FF7A00]" />
            <span>Home</span>
          </Link>

          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={isLight ? "/logo-light.png" : "/logo-dark.png"}
              alt="Shootive"
              style={{ height: "30px", maxHeight: "30px", width: "auto" }}
              className="h-6 sm:h-7 w-auto object-contain shrink-0"
            />
            <span className="text-xs opacity-40 font-mono">/</span>
            <span className="text-xs font-bold tracking-wide uppercase opacity-75">
              Booking
            </span>
          </div>

          <button
            type="button"
            onClick={() => setTheme(isLight ? "dark" : "light")}
            className={`p-2 rounded-full border transition-all ${
              isLight
                ? "bg-white border-slate-300 text-slate-800 shadow-sm"
                : "bg-white/[0.05] border-white/10 text-white"
            }`}
            aria-label="Toggle theme"
          >
            {isLight ? <Moon className="w-4 h-4 text-[#FF7A00]" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>
        </div>

        {/* =========================================================================
            SUCCESS SCREEN
            ========================================================================= */}
        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`rounded-3xl p-8 sm:p-12 border text-center shadow-2xl ${
              isLight ? "bg-white border-slate-200" : "bg-[#111116] border-white/10"
            }`}
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mb-6 shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold tracking-widest uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Request Received</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-['Space_Grotesk',sans-serif] tracking-tight">
              Your Shoot Request Is Received!
            </h1>

            <p
              className={`mt-3 text-sm sm:text-base max-w-lg mx-auto leading-relaxed ${
                isLight ? "text-slate-600" : "text-[#B5B5B5]"
              }`}
            >
              Thank you for choosing <strong>SHOOTIVE</strong>. Our team will contact you shortly to confirm your shoot schedule and advance payment verification.
            </p>

            {/* Reference Badge */}
            <div className="mt-6 inline-block p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20">
              <span className="text-[11px] uppercase tracking-wider block opacity-70">
                Booking Reference
              </span>
              <span className="text-2xl font-mono font-bold text-[#FF7A00]">
                {bookingRef}
              </span>
            </div>

            {/* Quick Recap */}
            <div
              className={`mt-8 p-5 rounded-2xl border text-left grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-black/30 border-white/5"
              }`}
            >
              <div>
                <span className="block opacity-60">Brand</span>
                <span className="font-bold text-sm">{brandName}</span>
              </div>
              <div>
                <span className="block opacity-60">Package</span>
                <span className="font-bold text-sm text-[#FF7A00]">{currentPkg.name}</span>
              </div>
              <div>
                <span className="block opacity-60">50% Advance</span>
                <span className="font-bold text-sm text-emerald-500">₹{currentPkg.advance.toLocaleString("en-IN")}</span>
              </div>
              <div>
                <span className="block opacity-60">Date</span>
                <span className="font-bold">{shootDate}</span>
              </div>
              <div>
                <span className="block opacity-60">Contact</span>
                <span className="font-bold">{mobileNumber}</span>
              </div>
              <div>
                <span className="block opacity-60">Remaining 50%</span>
                <span className="font-bold opacity-80">₹{currentPkg.remaining.toLocaleString("en-IN")}</span>
              </div>
              {needFreelancer === "yes" && (
                <div className="col-span-2 sm:col-span-3 pt-2 mt-1 border-t border-current/10">
                  <span className="block opacity-60">Freelancer Promotion</span>
                  <span className="font-bold text-[#FF7A00]">
                    Yes — {targetCity} ({freelancerDays}) on {freelancerDate}
                  </span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleWhatsAppInstant}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Verify Instantly on WhatsApp</span>
              </button>

              <Link
                href="/"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border font-bold text-xs uppercase tracking-wider transition-all ${
                  isLight
                    ? "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                    : "border-white/20 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Return to Home</span>
              </Link>
            </div>

            <p className="mt-6 text-xs text-neutral-500 italic">
              *We Capture What Words Cannot Express. Powered by UNIFIROLABS.*
            </p>
          </motion.div>
        ) : (
          /* =========================================================================
             PREMIUM SINGLE-PAGE FORM (UNDER 1 MINUTE BOOKING)
             ========================================================================= */
          <div>
            {/* HERO TITLE */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-3 shadow-sm border bg-[#FF7A00]/10 border-[#FF7A00]/20 text-[#FF7A00]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="text-[11px] font-semibold tracking-widest uppercase font-['Space_Grotesk',sans-serif]">
                  Fast 1-Minute Booking
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-['Space_Grotesk',sans-serif]">
                BOOK YOUR SHOOT
              </h1>

              <p
                className={`mt-2 text-sm sm:text-base max-w-xl mx-auto ${
                  isLight ? "text-slate-600" : "text-[#B5B5B5]"
                }`}
              >
                <strong className="text-[#FF7A00]">Let&apos;s Create Something Worth Capturing!</strong> Choose your package, share your details and secure your shoot with our creative team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* ===================================================================
                  01. SELECT YOUR PACKAGE (TWO LARGE SELECTABLE CARDS)
                  =================================================================== */}
              <div
                className={`rounded-3xl p-6 sm:p-8 border transition-all shadow-xl ${
                  isLight ? "bg-white border-slate-200" : "bg-[#111116] border-white/10"
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base sm:text-lg font-bold font-['Space_Grotesk',sans-serif] uppercase tracking-wider flex items-center gap-2">
                    <span className="text-[#FF7A00]">01.</span>
                    <span>Select Your Package</span>
                  </h2>
                  <span className="text-xs opacity-60 font-medium">Click to select</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(["rapid-shoot", "half-day-shoot"] as const).map((pkgKey) => {
                    const pkg = PACKAGES[pkgKey];
                    const isSelected = selectedPackage === pkgKey;

                    return (
                      <div
                        key={pkg.id}
                        onClick={() => setSelectedPackage(pkgKey)}
                        className={`relative rounded-2xl p-6 border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                          isSelected
                            ? "border-[#FF7A00] ring-2 ring-[#FF7A00]/50 shadow-xl shadow-[#FF7A00]/15 bg-gradient-to-b from-[#FF7A00]/10 via-transparent to-transparent"
                            : isLight
                            ? "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                            : "bg-black/30 border-white/10 hover:border-white/20"
                        }`}
                      >
                        {/* Header Badge */}
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className={`text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ${
                              isSelected
                                ? "bg-[#FF7A00] text-white"
                                : "bg-current/5 text-[#FF7A00]"
                            }`}
                          >
                            {pkg.tag}
                          </span>

                          <div
                            className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                              isSelected
                                ? "border-[#FF7A00] bg-[#FF7A00] text-white"
                                : "border-current/30"
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>

                        {/* Title & Price */}
                        <div>
                          <h3 className="text-xl font-extrabold font-['Space_Grotesk',sans-serif] tracking-tight">
                            {pkg.name}
                          </h3>
                          <div className="mt-1 flex items-baseline gap-2">
                            <span className="text-3xl font-black font-['Space_Grotesk',sans-serif] text-[#FF7A00]">
                              ₹{pkg.price.toLocaleString("en-IN")}
                            </span>
                            <span className="text-xs opacity-60">flat rate</span>
                          </div>

                          {/* Deliverables List */}
                          <ul className="mt-4 space-y-2 text-xs">
                            <li className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#FF7A00] shrink-0" />
                              <span>{pkg.duration}</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#FF7A00] shrink-0" />
                              <span>{pkg.reels}</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#FF7A00] shrink-0" />
                              <span>{pkg.crew}</span>
                            </li>
                            <li className="flex items-center gap-2 font-semibold text-[#FF7A00]">
                              <Gift className="w-3.5 h-3.5 shrink-0" />
                              <span>{pkg.bonus}</span>
                            </li>
                          </ul>
                        </div>

                        {/* Extra Hour Note */}
                        <div className="mt-5 pt-3 border-t border-current/10 flex items-center justify-between text-[11px] opacity-75">
                          <span>Additional Hour: ₹{pkg.extraHourRate}</span>
                          <span className="font-semibold text-[#FF7A00]">
                            50% Advance: ₹{pkg.advance.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ===================================================================
                  02. YOUR DETAILS (COMPACT ESSENTIAL FIELDS)
                  =================================================================== */}
              <div
                className={`rounded-3xl p-6 sm:p-8 border transition-all shadow-xl ${
                  isLight ? "bg-white border-slate-200" : "bg-[#111116] border-white/10"
                }`}
              >
                <h2 className="text-base sm:text-lg font-bold font-['Space_Grotesk',sans-serif] uppercase tracking-wider mb-5 flex items-center gap-2">
                  <span className="text-[#FF7A00]">02.</span>
                  <span>Your Details</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Business / Brand Name *
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 absolute left-3.5 top-3.5 text-neutral-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Acme Studio / Glow Lifestyle"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                          isLight
                            ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                            : "bg-black/30 border-white/10 focus:border-[#FF7A00]"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Contact Person *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3.5 top-3.5 text-neutral-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                          isLight
                            ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                            : "bg-black/30 border-white/10 focus:border-[#FF7A00]"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-neutral-400" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                          isLight
                            ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                            : "bg-black/30 border-white/10 focus:border-[#FF7A00]"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Business Category *
                    </label>
                    <select
                      value={businessCategory}
                      onChange={(e) => setBusinessCategory(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                        isLight
                          ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                          : "bg-[#16161D] border-white/10 focus:border-[#FF7A00] text-white"
                      }`}
                    >
                      {BUSINESS_CATEGORIES.map((cat, cIdx) => (
                        <option key={cIdx} value={cat} className="text-black">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Instagram Profile (Handle or URL)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. @yourbrand or instagram.com/yourbrand"
                      value={instagramProfile}
                      onChange={(e) => setInstagramProfile(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                        isLight
                          ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                          : "bg-black/30 border-white/10 focus:border-[#FF7A00]"
                      }`}
                    />
                  </div>

                  {/* ===================================================================
                      FREELANCER PROMOTION SECTION (MANDATORY YES/NO + CONDITIONAL FIELDS)
                      =================================================================== */}
                  <div className="sm:col-span-2 pt-6 mt-3 border-t border-current/10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#FF7A00] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Do you need a freelancer for promoting your business? *</span>
                        </label>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            isLight ? "text-slate-500" : "text-neutral-400"
                          }`}
                        >
                          Connect with local creators & influencers to promote your brand on social media.
                        </p>
                      </div>

                      {/* YES / NO Selection Buttons */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setNeedFreelancer("yes")}
                          className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 border cursor-pointer ${
                            needFreelancer === "yes"
                              ? "bg-[#FF7A00] text-white border-[#FF7A00] shadow-lg shadow-[#FF7A00]/25"
                              : isLight
                              ? "bg-slate-100 text-slate-700 border-slate-300 hover:border-slate-400"
                              : "bg-white/5 text-neutral-300 border-white/10 hover:border-white/20"
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                              needFreelancer === "yes"
                                ? "border-white bg-white text-[#FF7A00]"
                                : "border-current/40"
                            }`}
                          >
                            {needFreelancer === "yes" && (
                              <span className="w-2 h-2 rounded-full bg-[#FF7A00]" />
                            )}
                          </span>
                          <span>Yes</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setNeedFreelancer("no")}
                          className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 border cursor-pointer ${
                            needFreelancer === "no"
                              ? "bg-[#FF7A00] text-white border-[#FF7A00] shadow-lg shadow-[#FF7A00]/25"
                              : isLight
                              ? "bg-slate-100 text-slate-700 border-slate-300 hover:border-slate-400"
                              : "bg-white/5 text-neutral-300 border-white/10 hover:border-white/20"
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                              needFreelancer === "no"
                                ? "border-white bg-white text-[#FF7A00]"
                                : "border-current/40"
                            }`}
                          >
                            {needFreelancer === "no" && (
                              <span className="w-2 h-2 rounded-full bg-[#FF7A00]" />
                            )}
                          </span>
                          <span>No</span>
                        </button>
                      </div>
                    </div>

                    {/* CONDITIONAL FIELDS: Only visible if "yes" */}
                    <AnimatePresence>
                      {needFreelancer === "yes" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.28, ease: "easeInOut" }}
                          className={`overflow-hidden rounded-2xl p-4 sm:p-5 border transition-all ${
                            isLight
                              ? "bg-amber-500/[0.05] border-amber-500/25 shadow-sm"
                              : "bg-[#FF7A00]/[0.06] border-[#FF7A00]/25"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-3.5 text-xs font-bold tracking-wider uppercase text-[#FF7A00]">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Freelancer Promotion Details</span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                            {/* Target City */}
                            <div>
                              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5">
                                Target City *
                              </label>
                              <div className="relative">
                                <MapPin className="w-4 h-4 absolute left-3.5 top-3.5 text-neutral-400" />
                                <input
                                  type="text"
                                  required={needFreelancer === "yes"}
                                  placeholder="e.g. Raichur, Gangavathi..."
                                  value={targetCity}
                                  onChange={(e) => setTargetCity(e.target.value)}
                                  className={`w-full pl-10 pr-3 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                                    isLight
                                      ? "bg-white border-slate-300 focus:border-[#FF7A00]"
                                      : "bg-black/40 border-white/10 focus:border-[#FF7A00]"
                                  }`}
                                />
                              </div>
                            </div>

                            {/* How Many Days You Need */}
                            <div>
                              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5">
                                How Many Days You Need *
                              </label>
                              <div className="relative">
                                <Clock className="w-4 h-4 absolute left-3.5 top-3.5 text-neutral-400" />
                                <select
                                  value={freelancerDays}
                                  onChange={(e) => setFreelancerDays(e.target.value)}
                                  className={`w-full pl-10 pr-3 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                                    isLight
                                      ? "bg-white border-slate-300 focus:border-[#FF7A00]"
                                      : "bg-[#16161D] border-white/10 focus:border-[#FF7A00] text-white"
                                  }`}
                                >
                                  <option value="1 Day" className="text-black">1 Day Campaign</option>
                                  <option value="2 Days" className="text-black">2 Days Campaign</option>
                                  <option value="3 Days" className="text-black">3 Days Campaign</option>
                                  <option value="5 Days" className="text-black">5 Days Campaign</option>
                                  <option value="7+ Days / Custom" className="text-black">7+ Days / Ongoing</option>
                                </select>
                              </div>
                            </div>

                            {/* Promotion Date */}
                            <div>
                              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5">
                                Promotion Date *
                              </label>
                              <div className="relative">
                                <Calendar className="w-4 h-4 absolute left-3.5 top-3.5 text-neutral-400" />
                                <input
                                  type="date"
                                  required={needFreelancer === "yes"}
                                  value={freelancerDate}
                                  onChange={(e) => setFreelancerDate(e.target.value)}
                                  className={`w-full pl-10 pr-3 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                                    isLight
                                      ? "bg-white border-slate-300 focus:border-[#FF7A00]"
                                      : "bg-black/40 border-white/10 focus:border-[#FF7A00]"
                                  }`}
                                />
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* ===================================================================
                  03. SHOOT SCHEDULE
                  =================================================================== */}
              <div
                className={`rounded-3xl p-6 sm:p-8 border transition-all shadow-xl ${
                  isLight ? "bg-white border-slate-200" : "bg-[#111116] border-white/10"
                }`}
              >
                <h2 className="text-base sm:text-lg font-bold font-['Space_Grotesk',sans-serif] uppercase tracking-wider mb-5 flex items-center gap-2">
                  <span className="text-[#FF7A00]">03.</span>
                  <span>Shoot Schedule</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Preferred Shoot Date *
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 absolute left-3.5 top-3.5 text-neutral-400" />
                      <input
                        type="date"
                        required
                        value={shootDate}
                        onChange={(e) => setShootDate(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                          isLight
                            ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                            : "bg-black/30 border-white/10 focus:border-[#FF7A00]"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Preferred Time *
                    </label>
                    <select
                      value={shootTime}
                      onChange={(e) => setShootTime(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                        isLight
                          ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                          : "bg-[#16161D] border-white/10 focus:border-[#FF7A00] text-white"
                      }`}
                    >
                      <option className="text-black">Morning (09:00 AM - 12:00 PM)</option>
                      <option className="text-black">Afternoon (01:00 PM - 05:00 PM)</option>
                      <option className="text-black">Golden Hour (04:00 PM - 07:00 PM)</option>
                      <option className="text-black">Full Day Flexible</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Shooting Location *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 absolute left-3.5 top-3.5 text-neutral-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Client Office / Café / On-Location Address"
                        value={shootLocation}
                        onChange={(e) => setShootLocation(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                          isLight
                            ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                            : "bg-black/30 border-white/10 focus:border-[#FF7A00]"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Additional Requirements (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Brief story idea, products to shoot, or props needed..."
                      value={additionalRequirements}
                      onChange={(e) => setAdditionalRequirements(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                        isLight
                          ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                          : "bg-black/30 border-white/10 focus:border-[#FF7A00]"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* ===================================================================
                  04. BOOKING PAYMENT (50% ADVANCE REQUIRED)
                  =================================================================== */}
              <div
                className={`rounded-3xl p-6 sm:p-8 border transition-all shadow-xl space-y-6 ${
                  isLight ? "bg-white border-slate-200" : "bg-[#111116] border-white/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-bold font-['Space_Grotesk',sans-serif] uppercase tracking-wider flex items-center gap-2">
                    <span className="text-[#FF7A00]">04.</span>
                    <span>Booking Payment</span>
                  </h2>

                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-orange-500/10 border border-orange-500/20 text-[#FF7A00]">
                    50% Advance Required
                  </span>
                </div>

                {/* ADVANCE BREAKDOWN SUMMARY CARD */}
                <div
                  className={`p-5 rounded-2xl border ${
                    isLight ? "bg-slate-50 border-slate-200" : "bg-black/40 border-white/10"
                  }`}
                >
                  <div className="grid grid-cols-3 gap-2 text-center pb-4 border-b border-current/10">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider opacity-60 block">
                        Package
                      </span>
                      <span className="font-bold text-xs sm:text-sm">{currentPkg.name}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider opacity-60 block">
                        Total Rate
                      </span>
                      <span className="font-bold text-xs sm:text-sm">
                        ₹{currentPkg.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider opacity-60 block">
                        50% Advance
                      </span>
                      <span className="font-extrabold text-xs sm:text-sm text-[#FF7A00]">
                        ₹{currentPkg.advance.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-xs">
                    <span className="opacity-75">Remaining 50% Balance:</span>
                    <span className="font-bold">
                      ₹{currentPkg.remaining.toLocaleString("en-IN")} (Payable before final video delivery)
                    </span>
                  </div>
                </div>

                {/* PAYMENT METHOD SELECTOR */}
                <div className="space-y-4">
                  <label className="block text-xs font-bold uppercase tracking-wider">
                    Payment Method
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    {(["UPI", "Bank Transfer"] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-3 px-4 rounded-xl text-xs font-bold transition-all border ${
                          paymentMethod === method
                            ? "bg-[#FF7A00] text-white border-[#FF7A00] shadow-md shadow-orange-500/20"
                            : isLight
                            ? "bg-slate-100 border-slate-200 text-slate-700"
                            : "bg-white/5 border-white/10 text-neutral-300"
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>

                  {/* UPI Box */}
                  {paymentMethod === "UPI" && (
                    <div className="p-4 rounded-xl bg-current/5 border border-current/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-white p-2 flex items-center justify-center text-slate-900 shrink-0 shadow-sm">
                          <QrCode className="w-8 h-8 text-[#FF7A00]" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider block opacity-70">
                            UPI ID
                          </span>
                          <span className="font-mono font-bold text-sm text-[#FF7A00]">
                            shootive@icici
                          </span>
                          <span className="text-[10px] block opacity-60">
                            UNIFIROLABS / SHOOTIVE
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={copyUpiId}
                        className="px-4 py-2 rounded-full border border-[#FF7A00] text-[#FF7A00] hover:bg-[#FF7A00] hover:text-white transition-all text-xs font-bold flex items-center gap-1.5"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedUpi ? "Copied!" : "Copy UPI ID"}</span>
                      </button>
                    </div>
                  )}

                  {/* Bank Details Box */}
                  {paymentMethod === "Bank Transfer" && (
                    <div className="p-4 rounded-xl bg-current/5 border border-current/10 text-xs space-y-1 font-mono">
                      <p><strong>Bank:</strong> ICICI Bank Ltd.</p>
                      <p><strong>Account Name:</strong> UNIFIROLABS CREATIVE VENTURES</p>
                      <p><strong>Account No:</strong> 000105019876</p>
                      <p><strong>IFSC Code:</strong> ICIC0000001</p>
                    </div>
                  )}

                  {/* Screenshot & UTR */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                        Upload Payment Screenshot
                      </label>
                      <label className="cursor-pointer flex items-center justify-between px-4 py-3 rounded-xl border text-xs font-semibold transition-colors bg-current/5 hover:bg-current/10">
                        <span className="truncate max-w-[200px]">
                          {screenshotName || "Choose Image (JPG/PNG)"}
                        </span>
                        <Upload className="w-4 h-4 text-[#FF7A00] shrink-0" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              setScreenshotName(e.target.files[0].name);
                              setScreenshotFile(e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                        Transaction ID / UTR Number
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 432109876543"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors font-mono ${
                          isLight
                            ? "bg-slate-50 border-slate-300 focus:border-[#FF7A00]"
                            : "bg-black/30 border-white/10 focus:border-[#FF7A00]"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* AGREEMENT CHECKBOX */}
                <div className="pt-2">
                  <label
                    className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors text-xs leading-relaxed ${
                      agreedToTerms
                        ? isLight
                          ? "bg-orange-50 border-orange-200 text-slate-900"
                          : "bg-[#FF7A00]/10 border-[#FF7A00]/30 text-white"
                        : isLight
                        ? "bg-slate-50 border-slate-200 text-slate-700"
                        : "bg-white/[0.02] border-white/10 text-neutral-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="mt-0.5 rounded accent-[#FF7A00] w-4 h-4 shrink-0"
                    />
                    <span className="font-medium">
                      I agree to the booking terms and understand that my booking is confirmed only after advance payment verification.
                    </span>
                  </label>
                </div>
              </div>

              {/* ===================================================================
                  CONFIRM BUTTON
                  =================================================================== */}
              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4.5 px-8 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF5500] hover:from-[#FFA033] hover:to-[#FF6B00] text-black font-extrabold text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-3 shadow-xl shadow-orange-500/30 transition-all hover:scale-[1.02] active:scale-[0.99] cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>CONFIRMING YOUR SHOOT...</span>
                  ) : (
                    <>
                      <span>CONFIRM YOUR SHOOT</span>
                      <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                    </>
                  )}
                </button>

                <p className="mt-3 text-xs opacity-60">
                  Instant verification available via WhatsApp after confirmation.
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading booking...</div>}>
      <SinglePageBookingContent />
    </Suspense>
  );
}
