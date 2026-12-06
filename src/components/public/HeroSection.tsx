"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Sparkles,
  Layers,
  Globe,
  Database,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { PublicLanguage, publicTranslations } from "@/lib/publicI18n";
import { HeroCommandCenter } from "@/components/public/HeroCommandCenter";

interface HeroSectionProps {
  lang: PublicLanguage;
}

const FLOATING_MOTES = [
  { left: "14%", top: "24%", size: 3, duration: 7.5, delay: 0 },
  { left: "26%", top: "16%", size: 2, duration: 9.2, delay: 1.2 },
  { left: "72%", top: "18%", size: 3, duration: 8.4, delay: 0.6 },
  { left: "84%", top: "30%", size: 2, duration: 10.1, delay: 2.1 },
  { left: "42%", top: "12%", size: 2, duration: 8.8, delay: 1.7 },
  { left: "61%", top: "28%", size: 2.5, duration: 9.6, delay: 0.3 },
];

export function HeroSection({ lang }: HeroSectionProps) {
  const t = publicTranslations[lang].hero;
  const isRtl = lang === "he";

  const capabilities = isRtl
    ? [
        { icon: Globe, label: "אתרי Next.js מהירים" },
        { icon: Database, label: "פורטל ומסד נתונים חי" },
        { icon: PhoneCall, label: "טלפוניה וסינון שיחות" },
        { icon: ShieldCheck, label: "בעלות מלאה על הקוד" },
      ]
    : [
        { icon: Globe, label: "Edge Next.js Websites" },
        { icon: Database, label: "Live Portal & Database" },
        { icon: PhoneCall, label: "Cloud Telephony & IVR" },
        { icon: ShieldCheck, label: "100% Code Ownership" },
      ];

  return (
    <section className="relative pt-28 pb-24 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 overflow-hidden bg-[#020611] text-white">
      {/* 1. Cinematic Breathing Atmospheric Lighting */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Drifting top-center aurora dome */}
        <div
          className="absolute -top-36 left-1/2 w-[1150px] h-[580px] rounded-full animate-aurora-drift"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 30%, rgba(56, 189, 248, 0.18) 0%, rgba(99, 102, 241, 0.1) 44%, transparent 74%)",
          }}
        />
        {/* Secondary soft indigo bloom */}
        <motion.div
          animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.07, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-[12%] w-[460px] h-[460px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(129, 140, 248, 0.12) 0%, transparent 70%)",
          }}
        />
        {/* Focused overhead beam illuminating the stage */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[540px] opacity-40"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 0%, transparent 34%, rgba(56,189,248,0.16) 46%, rgba(224,242,254,0.24) 50%, rgba(129,140,248,0.16) 54%, transparent 66%)",
            filter: "blur(18px)",
          }}
        />

        {/* Delicate floating light motes */}
        {FLOATING_MOTES.map((mote, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0, 0.65, 0],
              y: [-10, -48, -82],
            }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
            }}
            className="absolute rounded-full bg-sky-200/80 shadow-[0_0_10px_rgba(125,211,252,0.9)]"
          />
        ))}

        {/* Bottom horizon blend */}
        <div
          className="absolute bottom-0 left-0 right-0 h-44"
          style={{
            background:
              "linear-gradient(to top, rgba(3, 7, 18, 0.96) 0%, rgba(6, 182, 212, 0.04) 55%, transparent 100%)",
          }}
        />
      </div>

      {/* Architectural Blueprint Grid with radial vignette */}
      <div
        className="absolute inset-0 bg-blueprint-grid opacity-30 pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse 75% 65% at 50% 35%, black 25%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 35%, black 25%, transparent 80%)",
        }}
      />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* ============================================================== */}
        {/* TOP CENTERED EDITORIAL HEADER                                  */}
        {/* ============================================================== */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Studio Live Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.045] border border-cyan-400/25 text-cyan-200 text-xs font-medium tracking-wide backdrop-blur-md shadow-[0_0_28px_rgba(56,189,248,0.14)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>{t.badge}</span>
            <span className="h-3 w-[1px] bg-white/15" />
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              {isRtl ? "זמין לפרויקטים" : "Available for Projects"}
            </span>
          </motion.div>

          {/* Commanding Two-Line Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[76px] leading-[1.03] text-white">
            <motion.span
              initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="block font-display font-bold tracking-[-0.035em]"
            >
              {t.headlineLine1}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={`block bg-gradient-to-r from-cyan-300 via-sky-100 to-indigo-300 bg-clip-text text-transparent animate-text-shimmer drop-shadow-[0_0_32px_rgba(56,189,248,0.24)] ${
                isRtl
                  ? "font-display font-extrabold tracking-[-0.03em] mt-1"
                  : "font-serif italic font-normal text-[1.12em] tracking-[-0.015em] -mt-1"
              }`}
            >
              {t.headlineLine2}
            </motion.span>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-xl text-slate-300/90 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            {t.supporting}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="pt-2 flex flex-wrap items-center justify-center gap-3.5"
          >
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 animate-text-shimmer text-slate-950 text-sm font-semibold transition-shadow shadow-[0_0_28px_rgba(56,189,248,0.38)] hover:shadow-[0_0_44px_rgba(56,189,248,0.62)] cursor-pointer"
            >
              <span>{t.primaryCta}</span>
              <ArrowUpRight
                className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  isRtl ? "rotate-[-90deg]" : ""
                }`}
              />
            </motion.a>

            <motion.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              href="#work"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-slate-100 border border-white/15 text-sm font-medium transition-colors backdrop-blur-md cursor-pointer"
            >
              <Layers className="h-4 w-4 text-cyan-400" />
              <span>{t.secondaryCta}</span>
              <ArrowDown className="h-4 w-4 text-slate-400" />
            </motion.a>
          </motion.div>

          {/* Subtle Staggered Capability Strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44 }}
            className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400"
          >
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.label} className="inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-cyan-400/80" />
                  <span>{cap.label}</span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* ============================================================== */}
        {/* FLAGSHIP INTERACTIVE BRIGHTFLOW COMMAND CENTER                 */}
        {/* ============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1400, transformStyle: "preserve-3d" }}
          className="mt-12 sm:mt-16"
        >
          <HeroCommandCenter lang={lang} />
        </motion.div>
      </div>
    </section>
  );
}
