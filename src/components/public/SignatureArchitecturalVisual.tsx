"use client";

import * as React from "react";
import { PublicLanguage } from "@/lib/publicI18n";
import { Globe, LayoutDashboard, ArrowUpRight, FileText } from "lucide-react";

interface SignatureArchitecturalVisualProps {
  lang: PublicLanguage;
}

export function SignatureArchitecturalVisual({ lang }: SignatureArchitecturalVisualProps) {
  const isRtl = lang === "he";

  // Animation timeline phases:
  // 0: Draw -> 1: Rise -> 2: Illuminate -> 3: Floor Light Wave -> 4: Reveal Website -> 5: Reveal Portal -> 6: Reveal Connected -> 7: Settle Ambient
  const [phase, setPhase] = React.useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setPrefersReducedMotion(true);
      setPhase(7);
      return;
    }

    // Precise Choreographed Sequence (approx 4.8s total):
    // 0ms: Draw lines (ghosted structure visible immediately)
    // 900ms: Rise into 3D isometric glass volumes
    // 2000ms: Illuminate facets and apex light flare
    // 2900ms: Organic light wave sweeps through the floors
    // 3700ms: Reveal Preview 1 ("Website")
    // 4100ms: Reveal Preview 2 ("Portal")
    // 4500ms: Reveal Preview 3 ("Connected")
    // 4900ms+: Settle into quiet ambient motion
    const t1 = setTimeout(() => setPhase(1), 900);
    const t2 = setTimeout(() => setPhase(2), 2000);
    const t3 = setTimeout(() => setPhase(3), 2900);
    const t4 = setTimeout(() => setPhase(4), 3700);
    const t5 = setTimeout(() => setPhase(5), 4100);
    const t6 = setTimeout(() => setPhase(6), 4500);
    const t7 = setTimeout(() => setPhase(7), 4900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(t7);
    };
  }, []);

  return (
    <div className="relative w-full aspect-[1/1] sm:aspect-[4/3] lg:aspect-[5/4] max-w-[560px] sm:max-w-[620px] lg:max-w-[640px] mx-auto flex items-center justify-center select-none pointer-events-none">
      
      {/* ============================================================== */}
      {/* 1. SOLE FOCUSED OVERHEAD LIGHT BEAM (Aligned directly to tower)*/}
      {/* Clean vertical clearance ensures no overlap with buttons above */}
      {/* ============================================================== */}
      <div className="absolute -top-12 sm:-top-24 lg:-top-32 left-1/2 -translate-x-1/2 w-40 sm:w-56 lg:w-64 h-32 sm:h-44 lg:h-52 pointer-events-none z-20">
        {/* Core Laser Filament */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] lg:w-[2.5px] h-full bg-gradient-to-b from-cyan-400 via-sky-200 to-white shadow-[0_0_20px_#38bdf8]" />

        {/* Translucent Light Cone */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            phase >= 2 ? "opacity-75" : "opacity-30"
          }`}
          style={{
            background:
              "conic-gradient(from 180deg at 50% 0%, transparent 40%, rgba(56,189,248,0.28) 47%, rgba(255,255,255,0.85) 50%, rgba(56,189,248,0.28) 53%, transparent 60%)",
            filter: "blur(4px)",
          }}
        />

        {/* Apex Prism Flare with Concentric Halo */}
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-10 sm:h-12 -mb-5 sm:-mb-6 rounded-full bg-white blur-xs transition-all duration-700 ${
            phase >= 2 ? "scale-100 opacity-95 shadow-[0_0_28px_#38bdf8]" : "scale-40 opacity-30"
          }`}
        />
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-16 sm:h-20 -mb-8 sm:-mb-10 rounded-full bg-cyan-400/30 blur-lg transition-all duration-700 ${
            phase >= 2 ? "scale-100 opacity-90" : "scale-50 opacity-20"
          }`}
        />
      </div>

      {/* 2. Soft Ambient Tower Underglow */}
      <div
        className={`absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/10 via-indigo-600/12 to-sky-400/10 blur-3xl transition-opacity duration-1000 ${
          phase >= 2 ? "opacity-80" : "opacity-25"
        }`}
      />

      {/* ============================================================== */}
      {/* 3. MAIN SVG ARCHITECTURE (Refined Glass, Clear Depth & Edges)   */}
      {/* ============================================================== */}
      <svg
        viewBox="0 0 600 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 overflow-visible drop-shadow-[0_24px_50px_rgba(2,6,23,0.9)]"
      >
        <defs>
          {/* Front Glass Facet Left - Multi-stop gradient with luminous rim & rich depth */}
          <linearGradient id="frontGlassLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity={phase >= 2 ? "0.50" : "0.22"} />
            <stop offset="28%" stopColor="#0284C7" stopOpacity={phase >= 2 ? "0.26" : "0.12"} />
            <stop offset="70%" stopColor="#0F172A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0.95" />
          </linearGradient>

          {/* Front Glass Facet Right - Subtle violet-indigo tint for distinct angular lighting */}
          <linearGradient id="frontGlassRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818CF8" stopOpacity={phase >= 2 ? "0.40" : "0.18"} />
            <stop offset="35%" stopColor="#4F46E5" stopOpacity={phase >= 2 ? "0.22" : "0.08"} />
            <stop offset="75%" stopColor="#0F172A" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.96" />
          </linearGradient>

          {/* Rear Glass Facet - Deep dark indigo background plane for clear front-vs-back depth */}
          <linearGradient id="rearGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B132B" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.98" />
          </linearGradient>

          {/* Floor Plate Cantilever Rim - Bright illuminated horizontal bevel */}
          <linearGradient id="floorPlateBevel" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity={phase >= 2 ? "0.65" : "0.25"} />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity={phase >= 2 ? "0.40" : "0.15"} />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.75" />
          </linearGradient>

          {/* Specular Diagonal Reflection Sheen */}
          <linearGradient id="specularSheen" x1="0%" y1="0%" x2="100%" y2="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Soft Organic Floor Light Wave (Radial/Elliptical - Zero Sharp Box Edges) */}
          <radialGradient id="softFloorWave" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#67E8F9" stopOpacity="0.75" />
            <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>

          {/* Spire Apex Gradient */}
          <linearGradient id="spireGlow" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="40%" stopColor="#67E8F9" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.4" />
          </linearGradient>

          {/* Blueprint Grid Pattern */}
          <pattern id="archGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#38BDF8" strokeWidth="0.5" strokeOpacity="0.2" />
          </pattern>
        </defs>

        {/* ============================================================== */}
        {/* LEVEL 0: Ground Foundation Blueprint Grid                       */}
        {/* ============================================================== */}
        <g className="transition-opacity duration-1000" style={{ opacity: phase >= 0 ? 1 : 0.2 }}>
          {/* Isometric Base Ground Diamond */}
          <path
            d="M 120 420 L 300 320 L 480 420 L 300 520 Z"
            fill="url(#archGrid)"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeDasharray={phase >= 1 ? "none" : "6 4"}
            strokeDashoffset={phase === 0 ? "100" : "0"}
            className="transition-all duration-1000"
            strokeOpacity="0.6"
          />

          {/* Radial Geometric Rings */}
          <ellipse
            cx="300"
            cy="420"
            rx="210"
            ry="90"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeDasharray="4 8"
            strokeOpacity="0.3"
          />
          <ellipse
            cx="300"
            cy="420"
            rx="140"
            ry="60"
            fill="none"
            stroke="#818CF8"
            strokeWidth="0.8"
            strokeOpacity="0.22"
          />

          {/* Blueprint Datum Ticks */}
          <line x1="80" y1="420" x2="110" y2="420" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="490" y1="420" x2="520" y2="420" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.4" />
        </g>

        {/* ============================================================== */}
        {/* LEVEL 1: Lower Foundation Monolith Tier                         */}
        {/* ============================================================== */}
        <g
          className="transition-all duration-1000"
          style={{
            transform: phase >= 1 ? "translateY(0px)" : "translateY(30px)",
            opacity: phase >= 1 ? 1 : 0.3,
          }}
        >
          {/* Rear Glass Backing (Spatial depth behind front surfaces) */}
          <path
            d="M 160 370 L 300 290 L 440 370 L 300 450 Z"
            fill="url(#rearGlass)"
            stroke="#1E293B"
            strokeWidth="1"
            strokeOpacity="0.6"
          />

          {/* Front Left Glass Facet */}
          <path
            d="M 160 370 L 300 290 L 300 420 L 160 500 Z"
            fill="url(#frontGlassLeft)"
            stroke="#38BDF8"
            strokeWidth={phase >= 2 ? "1.5" : "1"}
            strokeOpacity={phase >= 2 ? "0.85" : "0.4"}
          />
          {/* Front Right Glass Facet */}
          <path
            d="M 300 290 L 440 370 L 440 500 L 300 420 Z"
            fill="url(#frontGlassRight)"
            stroke="#818CF8"
            strokeWidth={phase >= 2 ? "1.5" : "1"}
            strokeOpacity={phase >= 2 ? "0.75" : "0.35"}
          />
          {/* Diagonal Specular Reflection */}
          <polygon
            points="160,370 240,324 240,454 160,500"
            fill="url(#specularSheen)"
            className="pointer-events-none"
          />

          {/* Floor Plate Rim (Cantilevered Edge Lighting) */}
          <path
            d="M 160 370 L 300 290 L 440 370 L 300 445 Z"
            fill="url(#floorPlateBevel)"
            stroke="#E0F2FE"
            strokeWidth={phase === 3 ? "2.5" : "1.2"}
            strokeOpacity={phase === 3 ? "1" : "0.6"}
            className="transition-all duration-500"
          />

          {/* Illuminated Edge Vertices */}
          <circle cx="160" cy="370" r="2" fill="#67E8F9" />
          <circle cx="440" cy="370" r="2" fill="#818CF8" />
        </g>

        {/* ============================================================== */}
        {/* LEVEL 2: Mid Architectural Tier                                 */}
        {/* ============================================================== */}
        <g
          className="transition-all duration-1000"
          style={{
            transform: phase >= 1 ? "translateY(0px)" : "translateY(50px)",
            opacity: phase >= 1 ? 1 : 0.25,
          }}
        >
          {/* Rear Depth Plane */}
          <path
            d="M 190 260 L 300 195 L 410 260 L 300 325 Z"
            fill="url(#rearGlass)"
            stroke="#1E293B"
            strokeWidth="1"
            strokeOpacity="0.7"
          />

          {/* Front Left Glass Facet */}
          <path
            d="M 190 260 L 300 195 L 300 340 L 190 405 Z"
            fill="url(#frontGlassLeft)"
            stroke="#38BDF8"
            strokeWidth={phase >= 2 ? "1.8" : "1.2"}
            strokeOpacity="0.9"
          />
          {/* Front Right Glass Facet */}
          <path
            d="M 300 195 L 410 260 L 410 405 L 300 340 Z"
            fill="url(#frontGlassRight)"
            stroke="#818CF8"
            strokeWidth={phase >= 2 ? "1.8" : "1.2"}
            strokeOpacity="0.8"
          />

          {/* Central Illuminated Spine / Corner Ridge */}
          <line
            x1="300"
            y1="195"
            x2="300"
            y2="340"
            stroke="#67E8F9"
            strokeWidth="2"
            strokeOpacity={phase >= 2 ? "0.95" : "0.5"}
            className="transition-all duration-700"
          />

          {/* Specular Reflection Ribbon */}
          <polygon
            points="190,260 255,222 255,366 190,405"
            fill="url(#specularSheen)"
            className="pointer-events-none"
          />

          {/* Cantilever Mid-Floor Plate */}
          <path
            d="M 190 260 L 300 195 L 410 260 L 300 325 Z"
            fill="url(#floorPlateBevel)"
            stroke="#E0F2FE"
            strokeWidth={phase === 3 ? "2.5" : "1.4"}
            strokeOpacity={phase === 3 ? "1" : "0.75"}
            className="transition-all duration-500"
          />

          {/* Internal Structural Floor Lines */}
          <line x1="190" y1="310" x2="300" y2="245" stroke="#38BDF8" strokeWidth="0.8" strokeOpacity="0.4" />
          <line x1="300" y1="245" x2="410" y2="310" stroke="#818CF8" strokeWidth="0.8" strokeOpacity="0.4" />
          <line x1="190" y1="355" x2="300" y2="290" stroke="#38BDF8" strokeWidth="0.8" strokeOpacity="0.4" />
          <line x1="300" y1="290" x2="410" y2="355" stroke="#818CF8" strokeWidth="0.8" strokeOpacity="0.4" />
        </g>

        {/* ============================================================== */}
        {/* LEVEL 3: Upper Crown Tier & Summit Light Channel                */}
        {/* ============================================================== */}
        <g
          className="transition-all duration-1000"
          style={{
            transform: phase >= 1 ? "translateY(0px)" : "translateY(70px)",
            opacity: phase >= 1 ? 1 : 0.2,
          }}
        >
          {/* Upper Glass Facet Left */}
          <path
            d="M 225 155 L 300 110 L 300 230 L 225 275 Z"
            fill="url(#frontGlassLeft)"
            stroke="#67E8F9"
            strokeWidth="1.6"
            strokeOpacity="0.95"
          />
          {/* Upper Glass Facet Right */}
          <path
            d="M 300 110 L 375 155 L 375 275 L 300 230 Z"
            fill="url(#frontGlassRight)"
            stroke="#A5B4FC"
            strokeWidth="1.6"
            strokeOpacity="0.85"
          />

          {/* Upper Central Ridge */}
          <line
            x1="300"
            y1="110"
            x2="300"
            y2="230"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeOpacity={phase >= 2 ? "1" : "0.5"}
          />

          {/* Upper Roof Rim */}
          <path
            d="M 225 155 L 300 110 L 375 155 L 300 200 Z"
            fill="url(#floorPlateBevel)"
            stroke="#FFFFFF"
            strokeWidth={phase === 3 ? "2.5" : "1.5"}
            strokeOpacity={phase === 3 ? "1" : "0.85"}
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
            className="transition-all duration-700"
          />

          {/* Summit Optical Prism Node */}
          <circle
            cx="300"
            cy="50"
            r={phase >= 2 ? "7" : "4"}
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth="2"
            className="transition-all duration-700"
          />
          <circle
            cx="300"
            cy="50"
            r={phase >= 2 ? "18" : "8"}
            fill="none"
            stroke="#67E8F9"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            strokeOpacity={phase >= 2 ? "0.85" : "0.3"}
            className="transition-all duration-700"
          />
        </g>

        {/* ============================================================== */}
        {/* FINALE MOMENT: ORGANIC LIGHT WAVE SWEEPING UP THROUGH FLOORS   */}
        {/* Smooth elliptical pulse with zero sharp bounding box cutoffs   */}
        {/* ============================================================== */}
        {phase === 3 && (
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

        {/* Ambient Subtle Sheen (Quiet continuous ambient movement) */}
        {phase >= 7 && !prefersReducedMotion && (
          <line
            x1="180"
            y1="400"
            x2="420"
            y2="160"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            className="pointer-events-none animate-pulse"
            style={{ animationDuration: "6s" }}
          />
        )}
      </svg>

      {/* ============================================================== */}
      {/* 4. RECOGNIZABLE MICRO-PREVIEWS (FRAMING TOWER WITHOUT HIDING IT)*/}
      {/* Positioned outward to leave central tower silhouette 100% visible */}
      {/* On mobile: scaled and placed at outer corners to avoid collision */}
      {/* ============================================================== */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        
        {/* ============================================================ */}
        {/* PREVIEW 1: "Website" (Outward Top-Left, Revealed in Phase 4) */}
        {/* ============================================================ */}
        <div
          className={`absolute -top-3 sm:top-[8%] lg:top-[12%] -left-3 sm:-left-6 lg:-left-12 w-[175px] sm:w-[200px] lg:w-[215px] p-2.5 sm:p-3 rounded-2xl bg-[#080E1C]/92 border border-cyan-400/40 backdrop-blur-xl shadow-[0_16px_36px_rgba(0,0,0,0.65)] space-y-2 transition-all duration-700 scale-[0.72] sm:scale-90 lg:scale-100 origin-top-left ${
            phase >= 4
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4"
          }`}
        >
          {/* Browser Window Header with Traffic Lights */}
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

          {/* Recognizable Clean UI: Hero layout, button, and featured split card */}
          <div className="space-y-1.5 select-none">
            {/* Header / Brand Nav */}
            <div className="flex items-center justify-between px-0.5">
              <span className="text-[10px] font-bold font-sans text-white">Studio</span>
              <span className="px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-[8px] font-mono font-bold">
                Live
              </span>
            </div>

            {/* Recognizable Hero Banner */}
            <div className="p-2 rounded-xl bg-gradient-to-r from-cyan-950/70 via-slate-900 to-indigo-950/60 border border-cyan-500/20 space-y-0.5">
              <span className="text-[10px] sm:text-[11px] font-bold text-white block leading-tight">
                {isRtl ? "עיצוב חדשני" : "High Performance"}
              </span>
              <span className="text-[8px] sm:text-[9px] text-slate-400 block">
                {isRtl ? "טעינה מהירה ורספונסיבית" : "60 FPS Edge Responsive"}
              </span>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* PREVIEW 2: "Portal" (Outward Right, Revealed in Phase 5)      */}
        {/* ============================================================ */}
        <div
          className={`absolute top-[42%] sm:top-[auto] sm:bottom-[12%] lg:bottom-[16%] -right-3 sm:-right-6 lg:-right-12 w-[180px] sm:w-[205px] lg:w-[220px] p-2.5 sm:p-3 rounded-2xl bg-[#080E1C]/92 border border-indigo-400/40 backdrop-blur-xl shadow-[0_16px_36px_rgba(0,0,0,0.65)] space-y-2 transition-all duration-700 scale-[0.72] sm:scale-90 lg:scale-100 origin-top-right sm:origin-bottom-right ${
            phase >= 5
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-1.5 border-b border-white/10 text-[10px] font-mono">
            <div className="flex items-center gap-1.5 text-indigo-300 font-semibold">
              <LayoutDashboard className="h-3 w-3 text-indigo-400" />
              <span>{isRtl ? "פורטל" : "Portal"}</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[9px] font-bold border border-emerald-500/20">
              {isRtl ? "פעיל" : "Active"}
            </span>
          </div>

          {/* Recognizable Dashboard Items: KPI Metric & PDF Certificate Row */}
          <div className="space-y-1.5 select-none text-[10px]">
            {/* KPI Metric Box */}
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

            {/* Document Certificate Pill */}
            <div className="p-1 sm:p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-between text-indigo-200">
              <div className="flex items-center gap-1.5">
                <FileText className="h-3 w-3 text-indigo-400 shrink-0" />
                <span className="text-[8px] sm:text-[9px] font-medium truncate">
                  {isRtl ? "שטר שותפות" : "Covenant Shtar"}
                </span>
              </div>
              <span className="text-[8px] sm:text-[9px] font-mono text-cyan-300 font-bold">PDF</span>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* PREVIEW 3: "Connected" (Outward Bottom-Left, Revealed in Phase 6) */}
        {/* ============================================================ */}
        <div
          className={`absolute -bottom-3 sm:bottom-[2%] left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-[4%] lg:left-[2%] px-3 py-2 rounded-2xl bg-[#080E1C]/92 border border-emerald-400/40 backdrop-blur-xl shadow-[0_16px_30px_rgba(0,0,0,0.65)] flex items-center gap-2.5 transition-all duration-700 scale-[0.76] sm:scale-90 lg:scale-100 origin-bottom sm:origin-bottom-left whitespace-nowrap ${
            phase >= 6
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          {/* Live Ping Dot */}
          <div className="relative flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="absolute w-4 h-4 rounded-full bg-emerald-400/40 animate-ping" />
          </div>

          <div className="space-y-0.5 select-none">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white font-sans">
                {isRtl ? "מחובר ומסונכרן" : "Connected"}
              </span>
              {/* Recognizable Dynamic Signal Waveform */}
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
