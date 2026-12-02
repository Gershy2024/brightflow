"use client";

import * as React from "react";
import { Check, ChevronDown, ChevronUp, Globe, LayoutDashboard, PhoneCall, Sparkles } from "lucide-react";
import { PublicLanguage, publicTranslations } from "@/lib/publicI18n";

interface ServicesSectionProps {
  lang: PublicLanguage;
}

export function ServicesSection({ lang }: ServicesSectionProps) {
  const t = publicTranslations[lang].services;
  const isRtl = lang === "he";

  // State for expandable details per panel
  const [expandedPanels, setExpandedPanels] = React.useState<Record<string, boolean>>({});

  const togglePanel = (id: string) => {
    setExpandedPanels((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Demo 3 State: Telephony Signal Steps (Inbound -> Screened -> Connected)
  const [callPhase, setCallPhase] = React.useState(2);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCallPhase((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#FAF8F5] dark:bg-[#080B14] text-[#121316] dark:text-[#F3F3F5] transition-colors border-t border-black/[0.08] dark:border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16 sm:space-y-20">
        
        {/* Section Header */}
        <div className={`max-w-3xl space-y-4 ${isRtl ? "text-right" : "text-left"}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 dark:bg-white/10 text-xs font-mono uppercase tracking-widest text-slate-600 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-sans font-bold tracking-[-0.03em] leading-[1.1] text-slate-950 dark:text-white">
            {t.title}
          </h2>

          <p className="text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Visually Composed Service Panels */}
        <div className="space-y-10 sm:space-y-12">
          
          {/* ============================================================== */}
          {/* PANEL 1: Websites & Digital Presence                           */}
          {/* ============================================================== */}
          {t.panels[0] && (
            <div className="rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#101524] p-7 sm:p-11 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Left Copy: Ultra-concise (Title + 1 Benefit sentence + Expandable toggle) */}
              <div className={`lg:col-span-6 space-y-4 ${isRtl ? "text-right" : "text-left"}`}>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-blue-600/10 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-400 font-mono text-xs font-bold flex items-center justify-center border border-blue-600/20 dark:border-cyan-400/20">
                    {t.panels[0].number}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                    {t.panels[0].previewLabel}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-sans text-slate-950 dark:text-white">
                  {t.panels[0].title}
                </h3>

                <p className="text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                  {t.panels[0].benefit}
                </p>

                {/* Expandable Details Toggle */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => togglePanel(t.panels[0].id)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    <span>
                      {expandedPanels[t.panels[0].id] ? t.lessDetails : t.moreDetails}
                    </span>
                    {expandedPanels[t.panels[0].id] ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {expandedPanels[t.panels[0].id] && (
                    <div className="pt-3 space-y-2 animate-in fade-in duration-200">
                      {t.panels[0].details.map((item, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
                          <Check className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Visual Demonstration: Realistic Responsive Page Layout */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-black/[0.08] dark:border-white/10 bg-[#FAF8F5] dark:bg-slate-950 p-5 sm:p-6 space-y-3.5 shadow-inner">
                  <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-black/[0.06] dark:border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      <span className="text-slate-500 ml-1">app.brightflow.studio</span>
                    </div>
                    <span className="text-blue-600 dark:text-cyan-400 font-semibold">{t.panels[0].previewLabel}</span>
                  </div>

                  {/* Convincing Interface Details: Navbar, Hero, 3 Cards */}
                  <div className="space-y-3 select-none">
                    {/* Header Strip */}
                    <div className="h-8 rounded-lg bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 flex items-center justify-between px-3">
                      <span className="text-xs font-bold font-sans text-slate-800 dark:text-slate-200">Studio</span>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                        <span>Work</span>
                        <span>About</span>
                        <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-sans font-semibold">Start</span>
                      </div>
                    </div>

                    {/* Hero Strip */}
                    <div className="p-4 rounded-xl bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-600/20 dark:border-cyan-500/20 space-y-1.5">
                      <span className="text-xs font-bold font-sans text-slate-900 dark:text-white block">
                        Engineered for speed & clarity
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        Sub-second loading • Clean responsive typography
                      </span>
                    </div>

                    {/* 3 Grid Cards */}
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-0.5">
                      <div className="p-2 sm:p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 space-y-0.5 sm:space-y-1 min-w-0">
                        <span className="text-[9px] sm:text-[10px] font-bold text-slate-800 dark:text-slate-200 block truncate">Performance</span>
                        <span className="text-[8px] sm:text-[9px] font-mono text-emerald-600 dark:text-emerald-400 block truncate">100 / 100</span>
                      </div>
                      <div className="p-2 sm:p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 space-y-0.5 sm:space-y-1 min-w-0">
                        <span className="text-[9px] sm:text-[10px] font-bold text-slate-800 dark:text-slate-200 block truncate">Bilingual</span>
                        <span className="text-[8px] sm:text-[9px] font-mono text-blue-600 dark:text-cyan-400 block truncate">RTL / LTR</span>
                      </div>
                      <div className="p-2 sm:p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 space-y-0.5 sm:space-y-1 min-w-0">
                        <span className="text-[9px] sm:text-[10px] font-bold text-slate-800 dark:text-slate-200 block truncate">Responsive</span>
                        <span className="text-[8px] sm:text-[9px] font-mono text-indigo-600 dark:text-indigo-400 block truncate">Mobile 1st</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* PANEL 2: Custom Platforms & Portals                            */}
          {/* ============================================================== */}
          {t.panels[1] && (
            <div className="rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#101524] p-7 sm:p-11 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Left Copy */}
              <div className={`lg:col-span-6 space-y-4 ${isRtl ? "text-right" : "text-left"}`}>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-blue-600/10 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-400 font-mono text-xs font-bold flex items-center justify-center border border-blue-600/20 dark:border-cyan-400/20">
                    {t.panels[1].number}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                    {t.panels[1].previewLabel}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-sans text-slate-950 dark:text-white">
                  {t.panels[1].title}
                </h3>

                <p className="text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                  {t.panels[1].benefit}
                </p>

                {/* Expandable Details Toggle */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => togglePanel(t.panels[1].id)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    <span>
                      {expandedPanels[t.panels[1].id] ? t.lessDetails : t.moreDetails}
                    </span>
                    {expandedPanels[t.panels[1].id] ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {expandedPanels[t.panels[1].id] && (
                    <div className="pt-3 space-y-2 animate-in fade-in duration-200">
                      {t.panels[1].details.map((item, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
                          <Check className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Visual Demonstration: Realistic Dashboard & Action Menu */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-black/[0.08] dark:border-white/10 bg-[#FAF8F5] dark:bg-slate-950 p-5 sm:p-6 space-y-3.5 shadow-inner">
                  <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-black/[0.06] dark:border-white/5">
                    <span className="text-slate-500 font-bold">VIP Donor / Operations Portal</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                      {isRtl ? "פעיל" : "Active"}
                    </span>
                  </div>

                  {/* Dashboard Action Rows */}
                  <div className="space-y-2.5 select-none text-xs">
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-900 dark:text-white block">
                          {isRtl ? "שטר שותפות יששכר וזבולון" : "Donor Covenant Certificate"}
                        </span>
                        <span className="text-[10px] text-slate-500 block">
                          {isRtl ? "הופק אוטומטית • מאושר" : "Auto-generated • Confirmed"}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-md bg-blue-600/10 text-blue-700 dark:text-cyan-300 font-mono text-[10px] font-bold">
                        PDF
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-900 dark:text-white block">
                          {isRtl ? "ספר תקבולים חודשי" : "Monthly Rent & Pledges"}
                        </span>
                        <span className="text-[10px] text-slate-500 block">
                          {isRtl ? "סנכרון תשלומים אוטומטי" : "Direct database sync"}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-mono text-[10px] font-bold">
                        100%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* PANEL 3: Automation & Telephony                                */}
          {/* ============================================================== */}
          {t.panels[2] && (
            <div className="rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#101524] p-7 sm:p-11 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Left Copy */}
              <div className={`lg:col-span-6 space-y-4 ${isRtl ? "text-right" : "text-left"}`}>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-blue-600/10 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-400 font-mono text-xs font-bold flex items-center justify-center border border-blue-600/20 dark:border-cyan-400/20">
                    {t.panels[2].number}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                    {t.panels[2].previewLabel}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-sans text-slate-950 dark:text-white">
                  {t.panels[2].title}
                </h3>

                <p className="text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                  {t.panels[2].benefit}
                </p>

                {/* Expandable Details Toggle */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => togglePanel(t.panels[2].id)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    <span>
                      {expandedPanels[t.panels[2].id] ? t.lessDetails : t.moreDetails}
                    </span>
                    {expandedPanels[t.panels[2].id] ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {expandedPanels[t.panels[2].id] && (
                    <div className="pt-3 space-y-2 animate-in fade-in duration-200">
                      {t.panels[2].details.map((item, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
                          <Check className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Visual Demonstration: Realistic Telephony Call Screening */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-black/[0.08] dark:border-white/10 bg-[#FAF8F5] dark:bg-slate-950 p-5 sm:p-6 space-y-3.5 shadow-inner">
                  <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-black/[0.06] dark:border-white/5">
                    <span className="text-slate-500 font-bold">Cloud Telephony Screening</span>
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      {t.panels[2].previewLabel}
                    </span>
                  </div>

                  {/* Call Lifecycle Progression */}
                  <div className="space-y-3 select-none text-xs">
                    <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 space-y-2">
                      <div className="flex items-center justify-between font-mono">
                        <span className="text-slate-800 dark:text-slate-200 font-bold" dir="ltr">+1 (845) 555-0192</span>
                        <span className="text-slate-400 text-[11px]">02:45</span>
                      </div>
                      
                      {/* Interactive Phase Sequence */}
                      <div className="grid grid-cols-3 gap-2 text-[10px] text-center pt-1">
                        <div className={`p-1.5 rounded-lg border font-mono transition-colors ${
                          callPhase >= 0
                            ? "bg-blue-50 dark:bg-cyan-950/40 border-blue-600/30 dark:border-cyan-400/40 text-blue-700 dark:text-cyan-300"
                            : "bg-slate-100 dark:bg-slate-800 border-transparent text-slate-400"
                        }`}>
                          1. Inbound
                        </div>
                        <div className={`p-1.5 rounded-lg border font-mono transition-colors ${
                          callPhase >= 1
                            ? "bg-blue-50 dark:bg-cyan-950/40 border-blue-600/30 dark:border-cyan-400/40 text-blue-700 dark:text-cyan-300"
                            : "bg-slate-100 dark:bg-slate-800 border-transparent text-slate-400"
                        }`}>
                          2. Screen ("1")
                        </div>
                        <div className={`p-1.5 rounded-lg border font-mono transition-colors ${
                          callPhase >= 2
                            ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600/30 dark:border-emerald-400/40 text-emerald-700 dark:text-emerald-300 font-bold"
                            : "bg-slate-100 dark:bg-slate-800 border-transparent text-slate-400"
                        }`}>
                          3. Connected
                        </div>
                      </div>

                      {/* Waveform Player */}
                      <div className="pt-2 flex items-center gap-1.5 h-6">
                        {[35, 60, 45, 80, 95, 50, 70, 85, 40, 65, 90, 75, 40, 60, 80, 50, 30, 45].map((h, i) => (
                          <div
                            key={i}
                            style={{ height: `${h}%` }}
                            className="w-2 bg-blue-600 dark:bg-cyan-400 rounded-full"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
