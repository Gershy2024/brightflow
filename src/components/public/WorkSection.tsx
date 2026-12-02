"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, Check, X, Download } from "lucide-react";
import { PublicLanguage, publicTranslations, CaseStudyData } from "@/lib/publicI18n";

interface WorkSectionProps {
  lang: PublicLanguage;
}

export function WorkSection({ lang }: WorkSectionProps) {
  const [activeProject, setActiveProject] = React.useState<CaseStudyData | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const modalRef = React.useRef<HTMLDivElement | null>(null);

  const t = publicTranslations[lang].work;
  const isRtl = lang === "he";

  // Escape key and focus management
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeProject) {
        setActiveProject(null);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  const openProjectModal = (proj: CaseStudyData, e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = e.currentTarget;
    setActiveProject(proj);
  };

  const closeProjectModal = () => {
    setActiveProject(null);
    triggerRef.current?.focus();
  };

  const amudei = t.projects.amudei;
  const mb = t.projects.mb;
  const telephony = t.projects.telephony;

  return (
    <section id="work" className="py-24 sm:py-32 bg-[#FAF8F5] dark:bg-[#0A0D16] text-[#121316] dark:text-[#F3F3F5] transition-colors border-t border-black/[0.08] dark:border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16 sm:space-y-20">
        
        {/* Section Header */}
        <div className={`max-w-3xl space-y-4 ${isRtl ? "text-right" : "text-left"}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 dark:bg-white/10 text-xs font-mono uppercase tracking-widest text-slate-600 dark:text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-sans font-bold tracking-[-0.03em] leading-[1.1] text-slate-950 dark:text-white">
            {t.title}
          </h2>

          <p className="text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* ============================================================== */}
        {/* 1. PROMINENT FLAGSHIP SHOWCASE: Amudei HaOlam (Large Scale)    */}
        {/* ============================================================== */}
        {amudei && (
          <div className="space-y-6">
            
            {/* Framing Card with softened borders and depth */}
            <div className="rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#111625] shadow-xl overflow-hidden">
              
              {/* Application Top Bar with Simple Labels */}
              <div className="px-6 py-4 bg-[#F5F2EB] dark:bg-slate-950/60 border-b border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-red-400/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-3 text-slate-700 dark:text-slate-300 font-semibold hidden sm:inline">
                    amudei-haolam.com/portal
                  </span>
                </div>

                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{isRtl ? "פעיל" : "Active"}</span>
                </div>
              </div>

              {/* Large-Scale Interface Preview: Shtar Parchment + VIP Donor Ledger */}
              <div className="p-6 sm:p-12 space-y-8 select-none" dir="rtl">
                
                {/* Header in App */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-900/15 dark:border-white/10 pb-6 text-right">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#C99B48] flex items-center justify-center text-slate-950 font-serif font-bold text-xl shadow-md">
                      ע
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl sm:text-2xl text-amber-950 dark:text-amber-200">
                        עמודי העולם — Amudei HaOlam
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-normal block mt-0.5">
                        פורטל תורמי VIP • מחולל שטרי שותפות יששכר וזבולון
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-3.5 py-1.5 rounded-lg bg-amber-500/10 text-amber-900 dark:text-amber-300 text-xs font-mono font-bold border border-amber-500/20">
                      שטר מס׳ SKV-5787
                    </span>
                    <span className="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-bold border border-emerald-500/20">
                      אישור דיגיטלי
                    </span>
                  </div>
                </div>

                {/* Two Large Splits */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-right">
                  
                  {/* Split A: Authentic Shtar Rabbinic Partnership Certificate Preview */}
                  <div className="lg:col-span-7 rounded-2xl bg-[#FFFDF9] dark:bg-[#161B29] p-7 sm:p-9 border border-[#C99B48]/35 shadow-sm flex flex-col justify-between space-y-6">
                    <div className="flex items-center justify-between border-b border-[#C99B48]/20 pb-4">
                      <span className="text-sm font-serif font-bold text-[#8C6514] dark:text-[#D4A348]">
                        שטר שותפות יששכר וזבולון • נוסח מהודר כדת וכהלכה
                      </span>
                      <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-bold">
                        מאושר וחתום
                      </span>
                    </div>

                    <div className="space-y-4 py-2">
                      <h4 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-relaxed">
                        הסכם שותפות קבע בהחזקת תלמיד חכם
                      </h4>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-normal leading-relaxed">
                        הרינו מאשרים כי נחתם הסכם יששכר וזבולון כדת וכהלכה, והתורם נוטל על עצמו החזקת אברך בכולל עיון, וזכות לימוד התורה עומדת לו ולזרעו.
                      </p>
                    </div>

                    {/* Engraved Seal & Verification Bar */}
                    <div className="pt-4 border-t border-[#C99B48]/25 flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 relative shrink-0">
                          <Image
                            src="/projects/amudei/engraved-gold-seal.svg"
                            alt="Seal"
                            width={32}
                            height={32}
                            className="object-contain"
                          />
                        </div>
                        <span className="text-xs font-serif font-semibold text-amber-950 dark:text-amber-200">
                          חתימת הנהלת הכולל מאושרת
                        </span>
                      </div>

                      <span className="text-xs font-mono text-slate-400">
                        PDF 1-Click
                      </span>
                    </div>
                  </div>

                  {/* Split B: VIP Donor Portal Account Ledger */}
                  <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#161B29] p-6 sm:p-8 border border-black/[0.08] dark:border-white/10 shadow-sm flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                        פרטי השותפות במערכת
                      </span>

                      <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 space-y-1.5">
                        <span className="text-xs text-slate-500 block">מסכת נלמדת בכולל</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">בבא בתרא • כולל עיון מעמיק</span>
                      </div>

                      <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 space-y-1.5">
                        <span className="text-xs text-slate-500 block">מחזור תרומה חודשי</span>
                        <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">$360.00 / חודש — אוטומטי</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <div className="w-full py-3 px-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900 border border-amber-900/20 text-[#8C6514] dark:text-[#D4A348] text-xs font-medium flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Download className="h-4 w-4" />
                          <span>הורדת שטר חתום (PDF)</span>
                        </span>
                        <span className="text-xs font-mono text-slate-400">Instant PDF</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* Showcase Caption & Trigger */}
            <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 ${isRtl ? "text-right" : "text-left"}`}>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 font-semibold block">
                  {t.flagshipLabel}
                </span>
                <h3 className="text-2xl font-bold font-sans text-slate-950 dark:text-white mt-1">
                  {amudei.client}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-normal max-w-2xl mt-1 leading-relaxed">
                  {amudei.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => openProjectModal(amudei, e)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold hover:bg-blue-700 dark:hover:bg-cyan-400 transition-colors cursor-pointer self-start sm:self-auto shadow-md"
              >
                <span>{t.viewDetails}</span>
                <ArrowUpRight className={`h-4 w-4 ${isRtl ? "rotate-[-90deg]" : ""}`} />
              </button>
            </div>

          </div>
        )}

        {/* ============================================================== */}
        {/* 2. COMPLEMENTARY PRESENTATIONS: MB Management & Telephony      */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 pt-4">
          
          {/* MB Management */}
          {mb && (
            <div className={`space-y-5 ${isRtl ? "text-right" : "text-left"}`}>
              <div className="rounded-3xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] bg-[#F5F7FA] dark:bg-[#111625] shadow-lg">
                <div className="px-5 py-3.5 bg-[#EAEFF5] dark:bg-slate-950/60 border-b border-black/[0.06] dark:border-white/5 flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-slate-800 dark:text-slate-200">MB Management Console</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-medium">{isRtl ? "פעיל" : "Active"}</span>
                </div>

                <div className="p-7 space-y-5 select-none">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 space-y-1.5">
                      <span className="text-xs text-slate-400 font-mono uppercase block">Occupancy</span>
                      <span className="text-2xl sm:text-3xl font-bold font-mono text-slate-900 dark:text-white">98%</span>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium block">48 / 49 Units</span>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 space-y-1.5">
                      <span className="text-xs text-slate-400 font-mono uppercase block">Monthly Ledger</span>
                      <span className="text-2xl sm:text-3xl font-bold font-mono text-slate-900 dark:text-white truncate block">$94,200</span>
                      <span className="text-xs text-slate-500 block">Automated Receipts</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 flex items-center justify-between text-xs gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-cyan-400 shrink-0" />
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">Unit 4B — Annual Renewal Dispatched</span>
                    </div>
                    <span className="text-slate-400 font-mono text-xs whitespace-nowrap shrink-0">1-Click</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-black/[0.06] dark:border-white/10">
                  <div>
                    <h4 className="text-xl font-bold font-sans text-slate-950 dark:text-white">
                      {mb.client}
                    </h4>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block mt-0.5">
                      {mb.badge}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => openProjectModal(mb, e)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    <span>{t.viewDetails}</span>
                    <ArrowUpRight className={`h-3.5 w-3.5 ${isRtl ? "rotate-[-90deg]" : ""}`} />
                  </button>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                  {mb.tagline}
                </p>
              </div>
            </div>
          )}

          {/* Campaign Telephony */}
          {telephony && (
            <div className={`space-y-5 ${isRtl ? "text-right" : "text-left"}`}>
              <div className="rounded-3xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] bg-[#F5F8F6] dark:bg-[#11181F] shadow-lg">
                <div className="px-5 py-3.5 bg-[#EAF2ED] dark:bg-slate-950/60 border-b border-black/[0.06] dark:border-white/5 flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-slate-800 dark:text-slate-200">Campaign Telephony Router</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Connected
                  </span>
                </div>

                <div className="p-7 space-y-5 select-none">
                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-bold text-slate-900 dark:text-white" dir="ltr">+1 (845) 555-0192</span>
                      <span className="text-slate-400">Duration: 04:12</span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 font-normal">
                      IVR Journey: Main Menu ➔ Pressed 1 ➔ Screened & Forwarded
                    </div>
                    <div className="pt-2 flex items-center gap-1.5 h-6">
                      {[40, 65, 30, 85, 95, 45, 60, 80, 50, 70, 90, 40, 65, 80, 55, 35, 75, 45].map((h, i) => (
                        <div
                          key={i}
                          style={{ height: `${h}%` }}
                          className="w-2 bg-blue-600 dark:bg-cyan-400 rounded-full"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-black/[0.06] dark:border-white/5 flex items-center justify-between text-xs">
                    <span className="text-slate-600 dark:text-slate-300">Call Screening: "Press 1 to Connect"</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono text-xs">
                      Connected
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-black/[0.06] dark:border-white/10">
                  <div>
                    <h4 className="text-xl font-bold font-sans text-slate-950 dark:text-white">
                      {telephony.client}
                    </h4>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block mt-0.5">
                      {telephony.badge}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => openProjectModal(telephony, e)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    <span>{t.viewDetails}</span>
                    <ArrowUpRight className={`h-3.5 w-3.5 ${isRtl ? "rotate-[-90deg]" : ""}`} />
                  </button>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                  {telephony.tagline}
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Accessible Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div
            ref={modalRef}
            className={`w-full max-w-xl rounded-3xl bg-[#FAF8F5] dark:bg-[#121520] border border-black/[0.1] dark:border-white/[0.15] shadow-2xl p-6 sm:p-9 space-y-6 relative max-h-[90vh] overflow-y-auto ${
              isRtl ? "text-right" : "text-left"
            }`}
          >
            <button
              type="button"
              onClick={closeProjectModal}
              className={`absolute top-5 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 ${
                isRtl ? "left-5" : "right-5"
              }`}
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400 font-bold">
                {activeProject.badge}
              </span>
              <h3 id="modal-title" className="text-2xl sm:text-3xl font-bold font-sans text-slate-950 dark:text-white">
                {activeProject.client}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 font-normal leading-relaxed pt-1">
                {activeProject.tagline}
              </p>
            </div>

            {/* Problem */}
            <div className="space-y-1.5 pt-3 border-t border-black/[0.08] dark:border-white/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 font-mono">
                {t.theProblem}:
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                {activeProject.problem}
              </p>
            </div>

            {/* Built */}
            <div className="space-y-2 pt-3 border-t border-black/[0.08] dark:border-white/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 font-mono">
                {t.whatWeBuilt}:
              </h4>
              <ul className="space-y-2.5">
                {activeProject.built.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 font-normal">
                    <Check className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Outcome */}
            <div className="space-y-1.5 pt-3 border-t border-black/[0.08] dark:border-white/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 font-mono">
                {t.practicalResult}:
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                {activeProject.outcome}
              </p>
            </div>

            {/* Tech Stack */}
            <div className="space-y-2 pt-3 border-t border-black/[0.08] dark:border-white/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 font-mono">
                {t.technologies}:
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1 rounded-md bg-black/5 dark:bg-white/10 text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 flex justify-end">
              <button
                type="button"
                onClick={closeProjectModal}
                className="px-6 py-2.5 rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950 text-xs font-semibold cursor-pointer shadow-md"
              >
                {t.closeDetails}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
