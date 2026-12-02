"use client";

import * as React from "react";
import { Sparkles, Compass, Code, Rocket } from "lucide-react";
import { PublicLanguage, publicTranslations } from "@/lib/publicI18n";

interface ProcessSectionProps {
  lang: PublicLanguage;
}

export function ProcessSection({ lang }: ProcessSectionProps) {
  const t = publicTranslations[lang].process;
  const isRtl = lang === "he";

  const stepIcons = [
    <Compass key="0" className="h-5 w-5 text-blue-600 dark:text-cyan-400" />,
    <Code key="1" className="h-5 w-5 text-blue-600 dark:text-cyan-400" />,
    <Rocket key="2" className="h-5 w-5 text-blue-600 dark:text-cyan-400" />,
  ];

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#FAF8F5] dark:bg-[#0A0D16] text-[#121316] dark:text-[#F3F3F5] transition-colors border-t border-black/[0.08] dark:border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
        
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

        {/* 3 Compact Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.steps.map((step, idx) => (
            <div
              key={step.number}
              className={`rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#111625] p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-lg ${
                isRtl ? "text-right" : "text-left"
              }`}
            >
              <div className="space-y-4">
                {/* Visual Top Stage Header */}
                <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] dark:border-white/10">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-cyan-950/40 border border-blue-600/20 dark:border-cyan-400/20 flex items-center justify-center">
                    {stepIcons[idx]}
                  </div>
                  <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400">
                    STEP {step.number}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-sans text-slate-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                    {step.benefit}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
