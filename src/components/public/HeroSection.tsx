"use client";

import * as React from "react";
import { ArrowUpRight, ArrowDown, Sparkles, Layers } from "lucide-react";
import { PublicLanguage, publicTranslations } from "@/lib/publicI18n";
import { SignatureArchitecturalVisual } from "@/components/public/SignatureArchitecturalVisual";

interface HeroSectionProps {
  lang: PublicLanguage;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = publicTranslations[lang].hero;
  const isRtl = lang === "he";

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-[#030712] text-white">
      {/* 1. Ambient Background Atmosphere (Faded, soft diffuse glow - no competing laser beam) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none select-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 20%, rgba(56, 189, 248, 0.06) 0%, rgba(99, 102, 241, 0.03) 50%, transparent 80%)",
          }}
        />
      </div>

      {/* Blueprint Grid Ambient Texture */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-20 pointer-events-none" />

      {/* Main Balanced Viewport Container */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center min-h-[540px]">
          
          {/* ============================================================== */}
          {/* LEFT COLUMN: Ultra-Clean Typography & Confident Headlines      */}
          {/* ============================================================== */}
          <div
            className={`lg:col-span-5 space-y-6 sm:space-y-8 ${
              isRtl ? "text-right lg:order-1" : "text-left lg:order-1"
            }`}
          >
            {/* Studio Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-400/30 text-cyan-300 text-xs font-mono tracking-wider backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t.badge}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </div>

            {/* Confident Sans-Serif Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-sans font-bold tracking-[-0.04em] leading-[1.06] text-white">
              <span className="block">{t.headlineLine1}</span>
              <span className="block bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                {t.headlineLine2}
              </span>
            </h1>

            {/* Concise Supporting Text (Zero fluff, 1 clear sentence) */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-xl">
              {t.supporting}
            </p>

            {/* Clear Primary & Secondary CTAs */}
            <div
              className={`pt-2 flex flex-wrap items-center gap-4 ${
                isRtl ? "justify-start" : "justify-start"
              }`}
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold transition-all shadow-[0_0_24px_rgba(6,182,212,0.4)] hover:shadow-[0_0_36px_rgba(6,182,212,0.6)] cursor-pointer"
              >
                <span>{t.primaryCta}</span>
                <ArrowUpRight className={`h-4 w-4 ${isRtl ? "rotate-[-90deg]" : ""}`} />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/10 text-sm font-medium transition-colors cursor-pointer"
              >
                <Layers className="h-4 w-4 text-cyan-400" />
                <span>{t.secondaryCta}</span>
                <ArrowDown className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* ============================================================== */}
          {/* RIGHT COLUMN: Signature Dimensional Glass Animation            */}
          {/* Ample top margin on mobile ensures beam starts below buttons   */}
          {/* ============================================================== */}
          <div
            className={`lg:col-span-7 flex items-center justify-center relative mt-12 sm:mt-16 lg:mt-0 ${
              isRtl ? "lg:order-2" : "lg:order-2"
            }`}
          >
            <SignatureArchitecturalVisual lang={lang} />
          </div>

        </div>
      </div>
    </section>
  );
}
