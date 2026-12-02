"use client";

import * as React from "react";
import { PublicLanguage } from "@/lib/publicI18n";
import { Globe, LayoutDashboard, ArrowUpRight, FileText } from "lucide-react";

interface SignatureArchitecturalVisualProps {
  lang: PublicLanguage;
}

export function SignatureArchitecturalVisual({ lang }: SignatureArchitecturalVisualProps) {
  const isRtl = lang === "he";

  // Fast, crisp entrance choreography so the first look is immediately rich
  // 0: Initial rich frame -> 1: Rise & illuminate (300ms) -> 2: Light wave (1100ms) -> 3: Previews reveal (1600ms) -> 4: Ambient (2400ms)
  const [phase, setPhase] = React.useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setPrefersReducedMotion(true);
      setPhase(4);
      return;
    }

    const t1 = setTimeout(() => setPhase(1), 250);
    const t2 = setTimeout(() => setPhase(2), 1000);
    const t3 = setTimeout(() => setPhase(3), 1500);
    const t4 = setTimeout(() => setPhase(4), 2300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <div className="relative w-full aspect-[1/1] sm:aspect-[4/3] lg:aspect-[5/4] max-w-[560px] sm:max-w-[620px] lg:max-w-[650px] mx-auto flex items-center justify-center select-none pointer-events-none">
      
      {/* ============================================================== */}
      {/* 1. FOCUSED OVERHEAD LIGHT BEAM (Aligned directly to apex)      */}
      {/* ============================================================== */}
      <div className="absolute -top-12 sm:-top-24 lg:-top-32 left-1/2 -translate-x-1/2 w-44 sm:w-60 lg:w-72 h-32 sm:h-44 lg:h-52 pointer-events-none z-20">
        {/* Core Laser Filament */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] lg:w-[2.5px] h-full bg-gradient-to-b from-cyan-400 via-sky-200 to-white shadow-[0_0_24px_#38bdf8]" />

        {/* Translucent Light Cone */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            phase >= 1 ? "opacity-85" : "opacity-45"
          }`}
          style={{
            background:
              "conic-gradient(from 180deg at 50% 0%, transparent 38%, rgba(56,189,248,0.28) 46%, rgba(255,255,255,0.9) 50%, rgba(56,189,248,0.28) 54%, transparent 62%)",
            filter: "blur(5px)",
          }}
        />

        {/* Apex Prism Flare */}
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 -mb-6 rounded-full bg-white blur-xs transition-all duration-700 ${
            phase >= 1 ? "scale-100 opacity-95 shadow-[0_0_32px_#38bdf8]" : "scale-75 opacity-60"
          }`}
        />
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-24 -mb-12 rounded-full bg-cyan-400/35 blur-xl transition-all duration-700 ${
            phase >= 1 ? "scale-100 opacity-95" : "scale-75 opacity-40"
          }`}
        />
      </div>

      {/* 2. Rich Ambient Tower Spotlight */}
      <div
        className={`absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-sky-300/20 blur-3xl transition-opacity duration-1000 ${
          phase >= 1 ? "opacity-90" : "opacity-50"
        }`}
      />

      {/* ============================================================== */}
      {/* 3. MAIN SVG ARCHITECTURE (Luminous Glass Monolith)             */}
      {/* ============================================================== */}
      <svg
        viewBox="0 0 600 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 overflow-visible drop-shadow-[0_28px_60px_rgba(2,6,23,0.95)]"
      >
        <defs>
          {/* Front Glass Facet Left */}
          <linearGradient id="frontGlassLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.58" />
            <stop offset="30%" stopColor="#0EA5E9" stopOpacity="0.32" />
            <stop offset="72%" stopColor="#0F172A" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0.94" />
          </linearGradient>

          {/* Front Glass Facet Right */}
          <linearGradient id="frontGlassRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A5B4FC" stopOpacity="0.45" />
            <stop offset="35%" stopColor="#6366F1" stopOpacity="0.24" />
            <stop offset="75%" stopColor="#0F172A" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.95" />
          </linearGradient>

          {/* Rear Glass Backing */}
          <linearGradient id="rearGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B132B" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.98" />
          </linearGradient>

          {/* Illuminated Floor Plate Bevel */}
          <linearGradient id="floorPlateBevel" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.75" />
          </linearGradient>

          {/* Specular Reflection Ribbon */}
          <linearGradient id="specularSheen" x1="0%" y1="0%" x2="100%" y2="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Internal Core Energy Column */}
          <linearGradient id="coreEnergy" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.1" />
          </linearGradient>

          {/* Soft Organic Floor Light Wave */}
          <radialGradient id="softFloorWave" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#67E8F9" stopOpacity="0.75" />
            <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>

          {/* Spire Apex Gradient */}
          <linearGradient id="spireGlow" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="40%" stopColor="#67E8F9" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.45" />
          </linearGradient>

          {/* Blueprint Grid Pattern */}
          <pattern id="archGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#38BDF8" strokeWidth="0.5" strokeOpacity="0.24" />
          </pattern>
        </defs>

        {/* ============================================================== */}
        {/* LEVEL 0: Ground Foundation Blueprint Grid                       */}
        {/* ============================================================== */}
        <g className="transition-opacity duration-700" style={{ opacity: 1 }}>
          <path
            d="M 120 420 L 300 320 L 480 420 L 300 520 Z"
            fill="url(#archGrid)"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <ellipse
            cx="300"
            cy="420"
            rx="215"
            ry="92"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeDasharray="4 8"
            strokeOpacity="0.35"
          />
          <ellipse
            cx="300"
            cy="420"
            rx="145"
            ry="62"
            fill="none"
            stroke="#818CF8"
            strokeWidth="0.9"
            strokeOpacity="0.28"
          />
        </g>

        {/* ============================================================== */}
        {/* LEVEL 1: Lower Foundation Monolith Tier                         */}
        {/* ============================================================== */}
        <g
          className="transition-all duration-700 ease-out"
          style={{
            transform: phase >= 1 ? "translateY(0px)" : "translateY(14px)",
            opacity: phase >= 1 ? 1 : 0.75,
          }}
        >
          <path
            d="M 160 370 L 300 290 L 440 370 L 300 450 Z"
            fill="url(#rearGlass)"
            stroke="#1E293B"
            strokeWidth="1"
            strokeOpacity="0.7"
          />
          <path
            d="M 160 370 L 300 290 L 300 420 L 160 500 Z"
            fill="url(#frontGlassLeft)"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeOpacity="0.9"
          />
          <path
            d="M 300 290 L 440 370 L 440 500 L 300 420 Z"
            fill="url(#frontGlassRight)"
            stroke="#818CF8"
            strokeWidth="1.6"
            strokeOpacity="0.8"
          />
          <polygon
            points="160,370 240,324 240,454 160,500"
            fill="url(#specularSheen)"
          />
          <path
            d="M 160 370 L 300 290 L 440 370 L 300 445 Z"
            fill="url(#floorPlateBevel)"
            stroke="#E0F2FE"
            strokeWidth={phase === 2 ? "2.4" : "1.3"}
            strokeOpacity={phase === 2 ? "1" : "0.7"}
            className="transition-all duration-500"
          />
          {/* Illuminated Window Bands */}
          <line x1="175" y1="405" x2="285" y2="342" stroke="#67E8F9" strokeWidth="1.5" strokeOpacity="0.45" />
          <line x1="315" y1="342" x2="425" y2="405" stroke="#A5B4FC" strokeWidth="1.5" strokeOpacity="0.35" />
          <line x1="175" y1="445" x2="285" y2="382" stroke="#67E8F9" strokeWidth="1.2" strokeOpacity="0.3" />
          <line x1="315" y1="382" x2="425" y2="445" stroke="#A5B4FC" strokeWidth="1.2" strokeOpacity="0.25" />
        </g>

        {/* ============================================================== */}
        {/* LEVEL 2: Mid Architectural Tier                                 */}
        {/* ============================================================== */}
        <g
          className="transition-all duration-700 ease-out"
          style={{
            transform: phase >= 1 ? "translateY(0px)" : "translateY(24px)",
            opacity: phase >= 1 ? 1 : 0.7,
          }}
        >
          <path
            d="M 190 260 L 300 195 L 410 260 L 300 325 Z"
            fill="url(#rearGlass)"
            stroke="#1E293B"
            strokeWidth="1"
            strokeOpacity="0.7"
          />
          <path
            d="M 190 260 L 300 195 L 300 340 L 190 405 Z"
            fill="url(#frontGlassLeft)"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeOpacity="0.95"
          />
          <path
            d="M 300 195 L 410 260 L 410 405 L 300 340 Z"
            fill="url(#frontGlassRight)"
            stroke="#818CF8"
            strokeWidth="1.8"
            strokeOpacity="0.85"
          />
          {/* Central Luminous Spine */}
          <line
            x1="300"
            y1="195"
            x2="300"
            y2="340"
            stroke="#E0F2FE"
            strokeWidth="2.2"
            strokeOpacity="0.95"
          />
          <polygon
            points="190,260 255,222 255,366 190,405"
            fill="url(#specularSheen)"
          />
          <path
            d="M 190 260 L 300 195 L 410 260 L 300 325 Z"
            fill="url(#floorPlateBevel)"
            stroke="#E0F2FE"
            strokeWidth={phase === 2 ? "2.4" : "1.5"}
            strokeOpacity={phase === 2 ? "1" : "0.8"}
            className="transition-all duration-500"
          />
          {/* Illuminated Architectural Floor Lines */}
          <line x1="202" y1="298" x2="290" y2="246" stroke="#67E8F9" strokeWidth="1.5" strokeOpacity="0.55" />
          <line x1="310" y1="246" x2="398" y2="298" stroke="#A5B4FC" strokeWidth="1.5" strokeOpacity="0.45" />
          <line x1="202" y1="342" x2="290" y2="290" stroke="#67E8F9" strokeWidth="1.5" strokeOpacity="0.4" />
          <line x1="310" y1="290" x2="398" y2="342" stroke="#A5B4FC" strokeWidth="1.5" strokeOpacity="0.35" />
        </g>

        {/* ============================================================== */}
        {/* LEVEL 3: Upper Crown Tier & Summit Light Channel                */}
        {/* ============================================================== */}
        <g
          className="transition-all duration-700 ease-out"
          style={{
            transform: phase >= 1 ? "translateY(0px)" : "translateY(34px)",
            opacity: phase >= 1 ? 1 : 0.65,
          }}
        >
          <path
            d="M 225 155 L 300 110 L 300 230 L 225 275 Z"
            fill="url(#frontGlassLeft)"
            stroke="#67E8F9"
            strokeWidth="1.8"
            strokeOpacity="0.98"
          />
          <path
            d="M 300 110 L 375 155 L 375 275 L 300 230 Z"
            fill="url(#frontGlassRight)"
            stroke="#A5B4FC"
            strokeWidth="1.8"
            strokeOpacity="0.9"
          />
          <line
            x1="300"
            y1="110"
            x2="300"
            y2="230"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeOpacity="1"
          />
          <path
            d="M 225 155 L 300 110 L 375 155 L 300 200 Z"
            fill="url(#floorPlateBevel)"
            stroke="#FFFFFF"
            strokeWidth={phase === 2 ? "2.4" : "1.6"}
            strokeOpacity="0.9"
            className="transition-all duration-500"
          />
          {/* Vertical Crown Spire Rod */}
          <line
            x1="300"
            y1="50"
            x2="300"
            y2="110"
            stroke="url(#spireGlow)"
            strokeWidth="2.5"
          />
          {/* Summit Optical Prism Node */}
          <circle
            cx="300"
            cy="50"
            r="7"
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <circle
            cx="300"
            cy="50"
            r="18"
            fill="none"
            stroke="#67E8F9"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            strokeOpacity="0.85"
          />
        </g>

        {/* ============================================================== */}
        {/* FINALE MOMENT: ORGANIC LIGHT WAVE SWEEPING THROUGH FLOORS      */}
        {/* ============================================================== */}
        {phase === 2 && (
          <g className="pointer-events-none">
            <ellipse
              cx="300"
              cy="280"
              rx="200"
              ry="80"
              fill="url(#softFloorWave)"
              className="mix-blend-screen animate-pulse"
            />
          </g>
        )}

        {/* Ambient Subtle Sheen */}
        {phase >= 4 && !prefersReducedMotion && (
          <line
            x1="180"
            y1="400"
            x2="420"
            y2="160"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.28"
            className="pointer-events-none animate-pulse"
            style={{ animationDuration: "5s" }}
          />
        )}
      </svg>

      {/* ============================================================== */}
      {/* 4. RECOGNIZABLE MICRO-PREVIEWS (FRAMING TOWER WITHOUT HIDING IT)*/}
      {/* ============================================================== */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        
        {/* PREVIEW 1: "Website" */}
        <div
          className={`absolute -top-3 sm:top-[8%] lg:top-[12%] -left-3 sm:-left-6 lg:-left-12 w-[175px] sm:w-[200px] lg:w-[215px] p-2.5 sm:p-3 rounded-2xl bg-[#080E1C]/90 border border-cyan-400/45 backdrop-blur-xl shadow-[0_18px_40px_rgba(0,0,0,0.7)] space-y-2 transition-all duration-700 scale-[0.72] sm:scale-90 lg:scale-100 origin-top-left ${
            phase >= 3
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-3"
          }`}
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-white/10 text-[10px] font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-400/80" />
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex items-center gap-1 text-cyan-300 font-semibold">
              <Globe className="h-3 w-3 text-cyan-400" />
              <span>{isRtl ? "אתר" : "Website"}</span>
            </div>
          </div>

          <div className="space-y-1.5 select-none">
            <div className="flex items-center justify-between px-0.5">
              <span className="text-[10px] font-bold font-sans text-white">Studio</span>
              <span className="px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-[8px] font-mono font-bold">
                Live
              </span>
            </div>

            <div className="p-2 rounded-xl bg-gradient-to-r from-cyan-950/70 via-slate-900 to-indigo-950/60 border border-cyan-500/25 space-y-0.5">
              <span className="text-[10px] sm:text-[11px] font-bold text-white block leading-tight">
                {isRtl ? "עיצוב חדשני" : "High Performance"}
              </span>
              <span className="text-[8px] sm:text-[9px] text-slate-400 block">
                {isRtl ? "טעינה מהירה ורספונסיבית" : "60 FPS Edge Responsive"}
              </span>
            </div>
          </div>
        </div>

        {/* PREVIEW 2: "Portal" */}
        <div
          className={`absolute top-[42%] sm:top-[auto] sm:bottom-[12%] lg:bottom-[16%] -right-3 sm:-right-6 lg:-right-12 w-[180px] sm:w-[205px] lg:w-[220px] p-2.5 sm:p-3 rounded-2xl bg-[#080E1C]/90 border border-indigo-400/45 backdrop-blur-xl shadow-[0_18px_40px_rgba(0,0,0,0.7)] space-y-2 transition-all duration-700 delay-150 scale-[0.72] sm:scale-90 lg:scale-100 origin-top-right sm:origin-bottom-right ${
            phase >= 3
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3"
          }`}
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-white/10 text-[10px] font-mono">
            <div className="flex items-center gap-1.5 text-indigo-300 font-semibold">
              <LayoutDashboard className="h-3 w-3 text-indigo-400" />
              <span>{isRtl ? "פורטל" : "Portal"}</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[9px] font-bold border border-emerald-500/20">
              {isRtl ? "פעיל" : "Active"}
            </span>
          </div>

          <div className="space-y-1.5 select-none text-[10px]">
            <div className="p-1.5 sm:p-2 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[8px] sm:text-[9px] text-slate-400 block font-mono">
                  {isRtl ? "תקבולים" : "Ledger"}
                </span>
                <span className="text-[11px] sm:text-xs font-bold font-mono text-white">$94.2K</span>
              </div>
              <span className="text-[8px] sm:text-[9px] font-mono text-emerald-400 font-semibold flex items-center gap-0.5">
                <ArrowUpRight className="h-3 w-3" />
                100%
              </span>
            </div>

            <div className="p-1 sm:p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-between text-indigo-200">
              <div className="flex items-center gap-1.5">
                <FileText className="h-3 w-3 text-indigo-400 shrink-0" />
                <span className="text-[8px] sm:text-[9px] font-medium truncate">
                  {isRtl ? "דוחות ומסמכים" : "Reports & Docs"}
                </span>
              </div>
              <span className="text-[8px] sm:text-[9px] font-mono text-cyan-300 font-bold">PDF</span>
            </div>
          </div>
        </div>

        {/* PREVIEW 3: "Connected" */}
        <div
          className={`absolute -bottom-3 sm:bottom-[2%] left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-[4%] lg:left-[2%] px-3.5 py-2.5 rounded-2xl bg-[#080E1C]/90 border border-emerald-400/45 backdrop-blur-xl shadow-[0_18px_36px_rgba(0,0,0,0.7)] flex items-center gap-2.5 transition-all duration-700 delay-300 scale-[0.76] sm:scale-90 lg:scale-100 origin-bottom sm:origin-bottom-left whitespace-nowrap ${
            phase >= 3
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3"
          }`}
        >
          <div className="relative flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="absolute w-4 h-4 rounded-full bg-emerald-400/40 animate-ping" />
          </div>

          <div className="space-y-0.5 select-none">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white font-sans">
                {isRtl ? "מחובר ומסונכרן" : "Connected"}
              </span>
              <div className="flex items-center gap-0.5 h-3">
                <span className="w-0.5 h-1.5 bg-emerald-400 rounded-full" />
                <span className="w-0.5 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <span className="w-0.5 h-2 bg-emerald-400 rounded-full" />
                <span className="w-0.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
              </div>
            </div>
            <span className="text-[9px] font-mono text-slate-400 block">
              {isRtl ? "שיחות + מאגר נתונים" : "Telephony + Database"}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
