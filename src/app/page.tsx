"use client";

import * as React from "react";
import { PublicLanguage } from "@/lib/publicI18n";
import { PublicNavbar } from "@/components/public/PublicNavbar";
import { HeroSection } from "@/components/public/HeroSection";
import { WorkSection } from "@/components/public/WorkSection";
import { ServicesSection } from "@/components/public/ServicesSection";
import { ProcessSection } from "@/components/public/ProcessSection";
import { AboutSection } from "@/components/public/AboutSection";
import { FaqSection } from "@/components/public/FaqSection";
import { InquirySection } from "@/components/public/InquirySection";
import { PublicFooter } from "@/components/public/PublicFooter";

export default function BrightFlowStudioHome() {
  const [lang, setLang] = React.useState<PublicLanguage>("en");
  const [darkMode, setDarkMode] = React.useState(false);

  React.useEffect(() => {
    // Read stored language preference
    const savedLang = localStorage.getItem("bf_lang") as PublicLanguage | null;
    if (savedLang === "he" || savedLang === "en") {
      setLang(savedLang);
      document.documentElement.dir = savedLang === "he" ? "rtl" : "ltr";
      document.documentElement.lang = savedLang;
    } else {
      document.documentElement.dir = "ltr";
      document.documentElement.lang = "en";
    }

    // Read stored theme preference
    const savedTheme = localStorage.getItem("bf_theme");
    const isDark = savedTheme ? savedTheme === "dark" : false;
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const handleToggleLanguage = () => {
    const nextLang: PublicLanguage = lang === "en" ? "he" : "en";
    setLang(nextLang);
    localStorage.setItem("bf_lang", nextLang);
    document.documentElement.dir = nextLang === "he" ? "rtl" : "ltr";
    document.documentElement.lang = nextLang;
  };

  const handleToggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("bf_theme", next ? "dark" : "light");
    if (next) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div
      dir={lang === "he" ? "rtl" : "ltr"}
      className="min-h-screen bg-[#030712] text-white selection:bg-cyan-500/25 selection:text-cyan-300 font-sans transition-colors duration-300"
    >
      {/* 1. Spacious Floating Pill Navigation */}
      <PublicNavbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
      />

      <main className="flex flex-col">
        {/* 2. Act 1: Dark Cinematic Hero with Concentrated Light Beam & Luminous Monolith */}
        <HeroSection lang={lang} />

        {/* 3. Act 2: Transition into Light / Selected Work (Flagship Large Scale) */}
        <WorkSection lang={lang} />

        {/* 4. Act 3: 3 Visual Service Demonstrations */}
        <ServicesSection lang={lang} />

        {/* 5. Act 4: Compact 3-Step Process Flow */}
        <ProcessSection lang={lang} />

        {/* 6. Act 5: Studio Story */}
        <AboutSection lang={lang} />

        {/* 7. FAQ Accordion */}
        <FaqSection lang={lang} />

        {/* 8. Interactive "What would you like to build?" Blueprint Planner */}
        <InquirySection lang={lang} />
      </main>

      {/* 9. Studio Footer */}
      <PublicFooter lang={lang} />
    </div>
  );
}
