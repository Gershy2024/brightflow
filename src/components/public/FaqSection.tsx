"use client";

import * as React from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { PublicLanguage, publicTranslations } from "@/lib/publicI18n";

interface FaqSectionProps {
  lang: PublicLanguage;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const t = publicTranslations[lang].faq;
  const isRtl = lang === "he";

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 bg-[#FAF8F5] dark:bg-[#0A0D16] text-[#121316] dark:text-[#F3F3F5] transition-colors border-t border-black/[0.08] dark:border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start ${isRtl ? "text-right" : "text-left"}`}>
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 dark:bg-white/10 text-xs font-mono uppercase tracking-widest text-slate-600 dark:text-cyan-300">
              <HelpCircle className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
              <span>{t.eyebrow}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-slate-950 dark:text-white leading-tight">
              {t.title}
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Right Column: Clean Hairline Accordion (Fantom style) */}
          <div className="lg:col-span-7 divide-y divide-black/[0.08] dark:divide-white/[0.1] rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#111625] p-6 sm:p-8 shadow-sm">
            {t.items.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.q} className="py-5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full text-left flex items-center justify-between gap-4 cursor-pointer hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-sans">
                      {faq.q}
                    </span>
                    <span className="text-slate-400 shrink-0">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      className={`pt-3 text-sm text-slate-600 dark:text-slate-400 font-normal leading-relaxed animate-in fade-in duration-150 ${
                        isRtl ? "pl-6" : "pr-6"
                      }`}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
