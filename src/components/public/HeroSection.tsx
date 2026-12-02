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
    <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 overflow-hidden bg-[#020611] text-white">
      {/* 1. Cinematic Atmospheric Lighting */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Top-center soft ambient dome */}
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1000px] h-[520px] rounded-full opacity-80"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 35%, rgba(56, 189, 248, 0.14) 0%, rgba(99, 102, 241, 0.06) 45%, transparent 75%)",
          }}
        />
        {/* Subtle horizon glow */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{
            background:
              "linear-gradient(to top, rgba(6, 182, 212, 0.05) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Blueprint Grid Ambient Texture with radial mask */}
      <div
        className="absolute inset-0 bg-blueprint-grid opacity-25 pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse 80% 70% at 55% 45%, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 55% 45%, black 30%, transparent 80%)",
        }}
      />

      {/* Main Balanced Viewport Container */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[540px]">
          
          {/* ============================================================== */}
          {/* LEFT COLUMN: Confident Typography & Clear CTAs                 */}
          {/* ============================================================== */}
          <div
            className={`lg:col-span-5 space-y-6 sm:space-y-7 ${
              isRtl ? "text-right lg:order-1" : "text-left lg:order-1"
            }`}
          >
            {/* Studio Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-400/30 text-cyan-200 text-xs font-mono tracking-wider backdrop-blur-md shadow-[0_0_20px_rgba(34,211,238,0.12)]">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t.badge}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </div>

            {/* Confident Sans-Serif Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[66px] font-sans font-bold tracking-[-0.04em] leading-[1.05] text-white">
              <span className="block">{t.headlineLine1}</span>
              <span className="block bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(56,189,248,0.25)]">
                {t.headlineLine2}
              </span>
            </h1>

            {/* Concise Supporting Text */}
            <p className="text-lg sm:text-xl text-slate-300/90 font-normal leading-relaxed max-w-lg">
              {t.supporting}
            </p>

            {/* Clear Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4 justify-start">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 text-slate-950 text-sm font-semibold transition-all shadow-[0_0_28px_rgba(56,189,248,0.45)] hover:shadow-[0_0_40px_rgba(56,189,248,0.65)] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{t.primaryCta}</span>
                <ArrowUpRight className={`h-4 w-4 ${isRtl ? "rotate-[-90deg]" : ""}`} />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-slate-100 border border-white/15 text-sm font-medium transition-all backdrop-blur-md hover:-translate-y-0.5 cursor-pointer"
              >
                <Layers className="h-4 w-4 text-cyan-400" />
                <span>{t.secondaryCta}</span>
                <ArrowDown className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* ============================================================== */}
          {/* RIGHT COLUMN: Signature Dimensional Glass Visual               */}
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
