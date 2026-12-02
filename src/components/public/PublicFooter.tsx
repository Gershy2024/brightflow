"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PublicLanguage, publicTranslations } from "@/lib/publicI18n";

interface PublicFooterProps {
  lang: PublicLanguage;
}

export function PublicFooter({ lang }: PublicFooterProps) {
  const router = useRouter();
  const [logoClicks, setLogoClicks] = React.useState(0);
  const t = publicTranslations[lang].footer;
  const nav = publicTranslations[lang].nav;
  const isRtl = lang === "he";

  // Hidden admin shortcut via footer logo: triple click
  const handleLogoClick = () => {
    const next = logoClicks + 1;
    if (next >= 3) {
      setLogoClicks(0);
      router.push("/admin");
    } else {
      setLogoClicks(next);
      setTimeout(() => setLogoClicks(0), 1200);
    }
  };

  return (
    <footer className="border-t border-black/[0.08] dark:border-white/[0.08] py-16 text-xs text-slate-500 bg-[#FAF8F5] dark:bg-[#060913] transition-colors">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-10">
        
        <div className={`flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-6 ${isRtl ? "text-right" : "text-left"}`}>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={handleLogoClick}
              className="flex items-center gap-2 text-xl font-bold font-sans tracking-tight text-[#121316] dark:text-[#F3F3F5] cursor-pointer"
            >
              <span className="w-6 h-6 rounded-md bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                B
              </span>
              <span>BrightFlow Studio</span>
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-normal">
              {t.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#work" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              {nav.work}
            </a>
            <a href="#services" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              {nav.services}
            </a>
            <a href="#process" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              {nav.process}
            </a>
            <a href="#about" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              {nav.about}
            </a>
            <a href="#faq" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              {nav.faq}
            </a>
            <a href="#contact" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              {nav.contact}
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-black/[0.04] dark:border-white/[0.04] text-[11px] text-slate-400">
          <div>
            © {new Date().getFullYear()} {t.copyright}
          </div>
          <div>
            {t.poweredBy}
          </div>
        </div>

      </div>
    </footer>
  );
}
