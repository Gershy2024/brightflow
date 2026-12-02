"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sun, Moon, ArrowUpRight, Menu, X, Globe } from "lucide-react";
import { PublicLanguage, publicTranslations } from "@/lib/publicI18n";

interface PublicNavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  lang: PublicLanguage;
  onToggleLanguage: () => void;
}

export function PublicNavbar({
  darkMode,
  onToggleDarkMode,
  lang,
  onToggleLanguage,
}: PublicNavbarProps) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [logoClicks, setLogoClicks] = React.useState(0);

  const t = publicTranslations[lang].nav;
  const isRtl = lang === "he";

  // Secret admin access: Ctrl+Shift+A
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        router.push("/admin");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  // Secret admin access: Triple-click logo
  const handleLogoClick = (e: React.MouseEvent) => {
    const next = logoClicks + 1;
    if (next >= 3) {
      e.preventDefault();
      setLogoClicks(0);
      router.push("/admin");
    } else {
      setLogoClicks(next);
      setTimeout(() => setLogoClicks(0), 1200);
    }
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.work, href: "#work" },
    { label: t.services, href: "#services" },
    { label: t.process, href: "#process" },
    { label: t.about, href: "#about" },
    { label: t.faq, href: "#faq" },
    { label: t.contact, href: "#contact" },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div
        className={`max-w-6xl mx-auto h-16 sm:h-18 px-5 sm:px-7 rounded-full flex items-center justify-between pointer-events-auto transition-all duration-300 border ${
          scrolled
            ? "bg-[#080B14]/85 backdrop-blur-xl border-white/[0.12] shadow-2xl"
            : "bg-[#080B14]/70 backdrop-blur-md border-white/[0.08]"
        }`}
      >
        {/* Brand Wordmark with secret triple-click to /admin */}
        <Link
          href="/"
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 group cursor-pointer select-none"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-[0_0_12px_rgba(56,189,248,0.4)]">
            B
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-sans text-xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              BrightFlow
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400/80 hidden sm:inline">
              Studio
            </span>
          </div>
        </Link>

        {/* Desktop Links (lg:flex to avoid intermediate width crowding!) */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions (Language Toggle, Dark Mode, CTA) */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language Switcher Pill */}
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-mono text-cyan-300 border border-white/10 transition-colors cursor-pointer"
            aria-label={t.langToggleAria}
          >
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            <span>{t.langToggle}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Primary CTA Pill */}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold transition-all shadow-[0_0_16px_rgba(56,189,248,0.3)] cursor-pointer"
          >
            <span>{t.startProject}</span>
            <ArrowUpRight className={`h-3.5 w-3.5 ${isRtl ? "rotate-[-90deg]" : ""}`} />
          </a>
        </div>

        {/* Mobile & Tablet Controls (visible below lg) */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="px-2.5 py-1 rounded-full bg-white/5 text-xs font-mono text-cyan-300 border border-white/10"
          >
            {t.langToggle}
          </button>
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-1.5 text-slate-300"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white rounded-full bg-white/5 border border-white/10"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-6xl mx-auto mt-2 rounded-3xl bg-[#080B14]/95 backdrop-blur-2xl border border-white/10 p-6 space-y-4 pointer-events-auto shadow-2xl">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-white/10">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-cyan-500 text-slate-950 text-sm font-semibold"
            >
              <span>{t.startProject}</span>
              <ArrowUpRight className={`h-4 w-4 ${isRtl ? "rotate-[-90deg]" : ""}`} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
