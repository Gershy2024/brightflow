"use client";

import * as React from "react";
import { PublicLanguage, publicTranslations } from "@/lib/publicI18n";
import { Sparkles, UserCheck, Eye, Key } from "lucide-react";

interface AboutSectionProps {
  lang: PublicLanguage;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = publicTranslations[lang].about;
  const isRtl = lang === "he";

  const pillarIcons = [
    <UserCheck key="0" className="h-5 w-5 text-blue-600 dark:text-cyan-400" />,
    <Eye key="1" className="h-5 w-5 text-blue-600 dark:text-cyan-400" />,
    <Key key="2" className="h-5 w-5 text-blue-600 dark:text-cyan-400" />,
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#FAF8F5] dark:bg-[#080B14] text-[#121316] dark:text-[#F3F3F5] transition-colors border-t border-black/[0.08] dark:border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
        
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start ${isRtl ? "text-right" : "text-left"}`}>
          
          {/* Eyebrow / Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 dark:bg-white/10 text-xs font-mono uppercase tracking-widest text-slate-600 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
              <span>{t.eyebrow}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-slate-950 dark:text-white leading-tight">
              {t.headline}
            </h2>
          </div>

          {/* Right Column: Personal & Honest Studio Story */}
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </div>

        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
          {t.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#111625] border border-black/[0.08] dark:border-white/[0.1] shadow-sm space-y-3 ${
                isRtl ? "text-right" : "text-left"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-cyan-950/40 border border-blue-600/20 dark:border-cyan-400/20 flex items-center justify-center">
                {pillarIcons[idx]}
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
