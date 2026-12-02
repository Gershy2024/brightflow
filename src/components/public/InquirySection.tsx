"use client";

import * as React from "react";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { submitClientInquiry } from "@/lib/supabaseService";
import { toast } from "sonner";
import { PublicLanguage, publicTranslations } from "@/lib/publicI18n";

interface InquirySectionProps {
  lang: PublicLanguage;
}

export function InquirySection({ lang }: InquirySectionProps) {
  const t = publicTranslations[lang].builder;
  const isRtl = lang === "he";

  const [selectedModules, setSelectedModules] = React.useState<string[]>([
    "webapp",
    "portal",
  ]);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  // Toggle selection
  const toggleModule = (id: string) => {
    if (id === "help") {
      if (selectedModules.includes("help")) {
        setSelectedModules(selectedModules.filter((m) => m !== "help"));
      } else {
        setSelectedModules([...selectedModules, "help"]);
      }
      return;
    }

    if (selectedModules.includes(id)) {
      setSelectedModules(selectedModules.filter((m) => m !== id));
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error(lang === "he" ? "נא למלא שם וכתובת אימייל." : "Please provide your name and email.");
      return;
    }

    setIsSubmitting(true);

    const chosenLabels = selectedModules.map((id) => {
      const m = t.modules.find((item) => item.id === id);
      return m ? m.label : id;
    });

    const fullMessage = `Selected Modules:\n${chosenLabels.map((l) => `• ${l}`).join("\n")}\n\nPhone: ${phone || "Not provided"}\n\nClient notes:\n${notes || "No additional notes provided."}`;

    try {
      const saveOk = await submitClientInquiry({
        title: `Project Inquiry: ${name} (${chosenLabels.slice(0, 2).join(", ") || "Custom"})`,
        message: fullMessage,
        type: "question",
        senderName: name,
        senderEmail: email,
        senderPhone: phone || undefined,
        status: "new",
      });

      if (saveOk) {
        setIsSuccess(true);
        toast.success(
          lang === "he"
            ? "פנייתכם נקלטה בהצלחה!"
            : "Thank you! Your project details have been safely received."
        );
      } else {
        setIsSuccess(true);
      }
    } catch (err: any) {
      console.error("Submission error:", err);
      toast.error(
        lang === "he"
          ? "אירעה שגיאה בעת השליחה. נא לנסות שוב או לפנות ישירות."
          : "There was an issue logging your inquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FAF8F5] dark:bg-[#080B14] text-[#121316] dark:text-[#F3F3F5] transition-colors border-t border-black/[0.08] dark:border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className={`max-w-3xl space-y-4 ${isRtl ? "text-right" : "text-left"}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 dark:bg-white/10 text-xs font-mono uppercase tracking-widest text-slate-600 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-sans font-bold tracking-tight text-slate-950 dark:text-white leading-tight">
            {t.headline}
          </h2>

          <p className="text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Studio Planner Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left/Start Form: Choices & Input */}
          <div className={`lg:col-span-7 rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#111625] p-7 sm:p-10 shadow-xl space-y-8 ${isRtl ? "text-right" : "text-left"}`}>
            {isSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-slate-950 dark:text-white">
                  {t.successTitle}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-normal max-w-md mx-auto">
                  {t.successMessage.replace("{name}", name).replace("{email}", email)}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSuccess(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setNotes("");
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950 text-xs font-semibold cursor-pointer shadow-md"
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* 1. Module Selection Badges */}
                <div className="space-y-3">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 block">
                    {t.modulePrompt}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {t.modules.map((mod) => {
                      const isSelected = selectedModules.includes(mod.id);
                      return (
                        <button
                          type="button"
                          key={mod.id}
                          onClick={() => toggleModule(mod.id)}
                          className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                            isRtl ? "text-right" : "text-left"
                          } ${
                            isSelected
                              ? "bg-blue-50/80 dark:bg-cyan-950/40 border-blue-600 dark:border-cyan-400 shadow-xs"
                              : "bg-[#FAF8F5] dark:bg-slate-900 border-black/[0.08] dark:border-white/10 hover:border-black/20"
                          }`}
                        >
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {mod.label}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                              isSelected
                                ? "bg-blue-600 dark:bg-cyan-400 text-white dark:text-slate-950 font-bold"
                                : "border border-slate-300 dark:border-slate-700"
                            }`}
                          >
                            {isSelected ? "✓" : ""}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Inputs: Name, Email, Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
                      {t.formNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.formNamePlaceholder}
                      className="w-full px-4 py-3 rounded-xl border border-black/[0.1] dark:border-white/10 bg-[#FAF8F5] dark:bg-slate-900 text-[#121316] dark:text-white text-sm focus:border-blue-600 dark:focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
                      {t.formEmailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.formEmailPlaceholder}
                      className="w-full px-4 py-3 rounded-xl border border-black/[0.1] dark:border-white/10 bg-[#FAF8F5] dark:bg-slate-900 text-[#121316] dark:text-white text-sm focus:border-blue-600 dark:focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
                    {t.formPhoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.formPhonePlaceholder}
                    dir="ltr"
                    className="w-full px-4 py-3 rounded-xl border border-black/[0.1] dark:border-white/10 bg-[#FAF8F5] dark:bg-slate-900 text-[#121316] dark:text-white text-sm focus:border-blue-600 dark:focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                {/* 3. Notes textarea */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
                    {t.formNotesLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.formNotesPlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-black/[0.1] dark:border-white/10 bg-[#FAF8F5] dark:bg-slate-900 text-[#121316] dark:text-white text-sm focus:border-blue-600 dark:focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-blue-700 hover:bg-blue-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>{t.submitting}</span>
                    ) : (
                      <>
                        <span>{t.submitButton}</span>
                        <ArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
                      </>
                    )}
                  </button>

                  <span className="text-xs text-slate-400 font-mono">
                    {lang === "he" ? "מענה ישיר בתוך 24 שעות" : "Direct reply within 24 hours"}
                  </span>
                </div>

              </form>
            )}
          </div>

          {/* Right/End: Interactive Mini-Blueprint Visualizer */}
          <div className="lg:col-span-5 rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-[#0A0E1A] text-white p-7 sm:p-9 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-blueprint-grid opacity-25 pointer-events-none" />

            {/* Header Telemetry */}
            <div className={`space-y-1 relative z-10 ${isRtl ? "text-right" : "text-left"}`}>
              <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
                <span>{t.blueprintTitle}</span>
              </div>
              <h3 className="text-xl font-bold font-sans text-white">
                {name ? name : (lang === "he" ? "המערכת שלכם" : "Your Custom Platform")}
              </h3>
            </div>

            {/* Visual Stacking Blocks */}
            <div className="py-4 space-y-2.5 relative z-10">
              {selectedModules.length === 0 ? (
                <div className="p-6 rounded-2xl border border-dashed border-white/20 text-center text-xs text-slate-400">
                  {lang === "he"
                    ? "בחרו רכיבים בצד כדי להרכיב את התוכנית."
                    : "Select building blocks on the left to assemble your blueprint."}
                </div>
              ) : (
                selectedModules.map((id, index) => {
                  const m = t.modules.find((item) => item.id === id);
                  if (!m) return null;

                  return (
                    <div
                      key={id}
                      className="p-3.5 rounded-2xl bg-slate-900/90 border border-cyan-500/30 flex items-center justify-between text-xs transition-all shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-300 font-mono text-[11px] flex items-center justify-center font-bold">
                          0{index + 1}
                        </span>
                        <span className="font-semibold text-white">{m.label}</span>
                      </div>
                      <span className="text-[10px] font-mono text-cyan-400 font-bold">
                        {lang === "he" ? "נבחר" : "SELECTED"}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Foundation Footer */}
            <div className={`pt-4 border-t border-white/10 relative z-10 space-y-2 text-xs font-mono text-slate-400 ${isRtl ? "text-right" : "text-left"}`}>
              <div className="flex items-center justify-between">
                <span>{t.selectedCount}</span>
                <span className="text-white font-bold">
                  {selectedModules.length} {lang === "he" ? "רכיבים" : "Modules"}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400 pt-1 font-sans">
                {t.disclaimer}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
