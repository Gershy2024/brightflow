"use client";

import * as React from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Globe,
  LayoutDashboard,
  PhoneCall,
  Database,
  CheckCircle2,
  FileText,
  Sparkles,
  Play,
  Pause,
  Zap,
  ShieldCheck,
  ArrowUpRight,
  Send,
  Activity,
  Volume2,
  Check,
  Radio,
} from "lucide-react";
import { PublicLanguage } from "@/lib/publicI18n";

type TabId = "website" | "portal" | "telephony";

interface SyncEvent {
  id: string;
  source: TabId | "database";
  title: string;
  detail: string;
  time: string;
  badge: string;
}

interface HeroCommandCenterProps {
  lang: PublicLanguage;
}

const WAVEFORM_BARS = [
  28, 45, 72, 54, 88, 62, 40, 95, 76, 48, 66, 84, 52, 36, 78, 92, 60, 44, 70, 50, 82, 58, 38, 64,
];

const AUTO_CYCLE_MS = 6500;

export function HeroCommandCenter({ lang }: HeroCommandCenterProps) {
  const isRtl = lang === "he";

  const [activeTab, setActiveTab] = React.useState<TabId>("telephony");
  const [userInteracted, setUserInteracted] = React.useState(false);
  const [pulseKey, setPulseKey] = React.useState(0);

  // Interactive states across tabs
  const [leadSent, setLeadSent] = React.useState(false);
  const [visitorCount, setVisitorCount] = React.useState(142);

  const [receiptIssued, setReceiptIssued] = React.useState(false);
  const [collectedTotal, setCollectedTotal] = React.useState(94200);
  const [receiptNumber, setReceiptNumber] = React.useState(4093);

  const [callAccepted, setCallAccepted] = React.useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = React.useState(false);
  const [audioSpeed, setAudioSpeed] = React.useState<1 | 1.5>(1);
  const [activeNode, setActiveNode] = React.useState<TabId | "database">("telephony");

  const [syncCount, setSyncCount] = React.useState(1284);
  const [events, setEvents] = React.useState<SyncEvent[]>(() =>
    isRtl
      ? [
          {
            id: "init-1",
            source: "telephony",
            title: "שיחה נכנסת סוננה בהצלחה",
            detail: "מקש 1 נלחץ • הועבר לנציג",
            time: "עכשיו",
            badge: "0 תא קולי",
          },
          {
            id: "init-2",
            source: "portal",
            title: "קבלה #4092 הופקה ונשלחה",
            detail: "PDF אוטומטי • עודכן במאזן",
            time: "לפני 18 שנ׳",
            badge: "סונכרן",
          },
          {
            id: "init-3",
            source: "website",
            title: "פנייה חדשה מהאתר",
            detail: "נוסף אוטומטית לפורטל + התראה",
            time: "לפני דקה",
            badge: "14ms",
          },
        ]
      : [
          {
            id: "init-1",
            source: "telephony",
            title: "Incoming call screened & routed",
            detail: "DTMF 1 verified • Live agent connected",
            time: "Just now",
            badge: "0 Voicemail",
          },
          {
            id: "init-2",
            source: "portal",
            title: "Receipt #4092 issued & emailed",
            detail: "Auto PDF ledger • Balance updated",
            time: "18s ago",
            badge: "Synced",
          },
          {
            id: "init-3",
            source: "website",
            title: "New client inquiry captured",
            detail: "Saved to portal + instant alert sent",
            time: "1m ago",
            badge: "14ms",
          },
        ]
  );

  // Keep initial events translated when language toggles
  React.useEffect(() => {
    setEvents(
      isRtl
        ? [
            {
              id: "init-1",
              source: "telephony",
              title: "שיחה נכנסת סוננה בהצלחה",
              detail: "מקש 1 נלחץ • הועבר לנציג",
              time: "עכשיו",
              badge: "0 תא קולי",
            },
            {
              id: "init-2",
              source: "portal",
              title: "קבלה #4092 הופקה ונשלחה",
              detail: "PDF אוטומטי • עודכן במאזן",
              time: "לפני 18 שנ׳",
              badge: "סונכרן",
            },
            {
              id: "init-3",
              source: "website",
              title: "פנייה חדשה מהאתר",
              detail: "נוסף אוטומטית לפורטל + התראה",
              time: "לפני דקה",
              badge: "14ms",
            },
          ]
        : [
            {
              id: "init-1",
              source: "telephony",
              title: "Incoming call screened & routed",
              detail: "DTMF 1 verified • Live agent connected",
              time: "Just now",
              badge: "0 Voicemail",
            },
            {
              id: "init-2",
              source: "portal",
              title: "Receipt #4092 issued & emailed",
              detail: "Auto PDF ledger • Balance updated",
              time: "18s ago",
              badge: "Synced",
            },
            {
              id: "init-3",
              source: "website",
              title: "New client inquiry captured",
              detail: "Saved to portal + instant alert sent",
              time: "1m ago",
              badge: "14ms",
            },
          ]
    );
  }, [isRtl]);

  const pushEvent = React.useCallback(
    (source: TabId | "database", title: string, detail: string, badge: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setActiveNode(source);
      setPulseKey((k) => k + 1);
      setSyncCount((c) => c + 1);
      setEvents((prev) => [
        {
          id,
          source,
          title,
          detail,
          time: isRtl ? "עכשיו" : "Just now",
          badge,
        },
        ...prev.slice(0, 3),
      ]);
    },
    [isRtl]
  );

  // Gentle, visibility-aware auto-cycle between tabs until the user interacts
  React.useEffect(() => {
    if (userInteracted) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const order: TabId[] = ["telephony", "portal", "website"];
    const interval = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setActiveTab((prev) => {
        const next = order[(order.indexOf(prev) + 1) % order.length];
        setActiveNode(next);
        setPulseKey((k) => k + 1);
        return next;
      });
    }, AUTO_CYCLE_MS);

    return () => clearInterval(interval);
  }, [userInteracted]);

  // Silky 3D mouse-tilt + spotlight sheen
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = React.useState({ x: 50, y: 0 });
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothRotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [2.4, -2.4]), {
    stiffness: 180,
    damping: 26,
  });
  const smoothRotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-2.8, 2.8]), {
    stiffness: 180,
    damping: 26,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    setMousePos({ x: normX * 100, y: normY * 100 });
    rawX.set(normX - 0.5);
    rawY.set(normY - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleTabSelect = (tab: TabId) => {
    setUserInteracted(true);
    setActiveTab(tab);
    setActiveNode(tab);
    setPulseKey((k) => k + 1);
  };

  const handleSimulateLead = () => {
    setUserInteracted(true);
    setLeadSent(true);
    setVisitorCount((v) => v + 1);
    pushEvent(
      "website",
      isRtl ? "ליד חדש נשלח מהאתר" : "New inquiry submitted on site",
      isRtl ? "נשמר ב-DB + נשלחה התראה למייל" : "Stored in DB + instant email dispatched",
      "12ms"
    );
    setTimeout(() => setLeadSent(false), 2600);
  };

  const handleIssueReceipt = () => {
    setUserInteracted(true);
    setReceiptIssued(true);
    const currentNum = receiptNumber;
    setReceiptNumber((n) => n + 1);
    setCollectedTotal((t) => t + 1450);
    pushEvent(
      "portal",
      isRtl ? `קבלה #${currentNum} הופקה ($1,450)` : `Receipt #${currentNum} issued ($1,450)`,
      isRtl ? "נשלח PDF ללקוח • מאזן עודכן" : "PDF emailed to tenant • Ledger updated",
      "PDF"
    );
    setTimeout(() => setReceiptIssued(false), 2600);
  };

  const handleAcceptCall = () => {
    setUserInteracted(true);
    setCallAccepted(true);
    pushEvent(
      "telephony",
      isRtl ? "נציג לחץ 1 — השיחה חוברה" : "Agent pressed 1 — Call bridged",
      isRtl ? "כרטיס לקוח נפתח בפורטל בזמן אמת" : "Caller profile opened in portal live",
      isRtl ? "מחובר" : "Live"
    );
    setTimeout(() => setCallAccepted(false), 3200);
  };

  const tabs: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    {
      id: "website",
      label: isRtl ? "אתר ועסק" : "Website",
      icon: Globe,
    },
    {
      id: "portal",
      label: isRtl ? "פורטל וניהול" : "Portal & CRM",
      icon: LayoutDashboard,
    },
    {
      id: "telephony",
      label: isRtl ? "טלפוניה חכמה" : "Telephony",
      icon: PhoneCall,
    },
  ];

  const sourceColor = (source: TabId | "database") => {
    switch (source) {
      case "website":
        return "text-sky-300 bg-sky-500/15 border-sky-400/30";
      case "portal":
        return "text-indigo-300 bg-indigo-500/15 border-indigo-400/30";
      case "telephony":
        return "text-emerald-300 bg-emerald-500/15 border-emerald-400/30";
      default:
        return "text-cyan-300 bg-cyan-500/15 border-cyan-400/30";
    }
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full max-w-5xl mx-auto"
    >
      {/* Subtle architectural outer glow behind the stage */}
      <div
        className="absolute -inset-5 rounded-[36px] opacity-65 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(56, 189, 248, 0.24) 0%, rgba(99, 102, 241, 0.14) 45%, transparent 80%)",
        }}
      />

      {/* Orbiting Luminous Border Beam Wrapper */}
      <div className="relative p-[1px] rounded-2xl sm:rounded-[25px] overflow-hidden shadow-[0_36px_100px_-18px_rgba(0,0,0,0.9)]">
        {/* Spinning conic light beam along the perimeter */}
        <div
          className="absolute -inset-[120%] animate-border-beam pointer-events-none opacity-65"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 255deg, rgba(56, 189, 248, 0.75) 295deg, rgba(224, 242, 254, 0.95) 315deg, rgba(129, 140, 248, 0.7) 335deg, transparent 360deg)",
          }}
        />
        {/* Static delicate inner rim */}
        <div className="absolute inset-0 rounded-2xl sm:rounded-[25px] border border-white/[0.09] pointer-events-none" />

        {/* Main Command Center Shell */}
        <div className="relative rounded-[15px] sm:rounded-[24px] bg-[#070C17]/95 backdrop-blur-2xl overflow-hidden">
          {/* Top luminous hairline reflection tracking cursor */}
          <div
            className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none z-20"
            style={{
              background: `radial-gradient(440px circle at ${mousePos.x}% 0%, rgba(125, 211, 252, 0.9), rgba(129, 140, 248, 0.25) 45%, transparent 80%)`,
            }}
          />

          {/* Subtle mouse-following glass sheen */}
          <div
            className="absolute inset-0 pointer-events-none opacity-45 transition-opacity duration-500"
            style={{
              background: `radial-gradient(540px circle at ${mousePos.x}% ${mousePos.y}%, rgba(56, 189, 248, 0.085), transparent 60%)`,
            }}
          />

          {/* ============================================================ */}
          {/* 1. WINDOW CHROME TOP BAR                                     */}
          {/* ============================================================ */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/[0.07] bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
              </div>
              <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300 tracking-tight">
                <span className="text-cyan-400 font-display font-semibold">BrightFlow OS</span>
                <span className="text-slate-600 hidden sm:inline">/</span>
                <span className="text-slate-400 hidden sm:inline">
                  {isRtl ? "מרכז שליטה חי" : "Unified Command Center"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-[11px] font-medium text-emerald-300 tabular-nums">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>{isRtl ? "סנכרון חי פעיל" : "Realtime Sync"}</span>
                <span className="text-emerald-400/70 hidden sm:inline">• 14ms</span>
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* 2. INTERACTIVE MODULE TABS BAR                               */}
          {/* ============================================================ */}
          <div className="relative z-10 px-4 sm:px-6 pt-4 pb-3 border-b border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="inline-grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-950/70 border border-white/[0.07] w-full sm:w-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabSelect(tab.id)}
                    className={`relative flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer overflow-hidden ${
                      isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="heroActiveTabPill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-b from-white/[0.13] to-white/[0.05] border border-cyan-400/40 shadow-[0_0_22px_rgba(56,189,248,0.18)]"
                      />
                    )}
                    {/* Gentle auto-cycle progress hairline under active tab */}
                    {isActive && !userInteracted && (
                      <motion.span
                        key={`prog-${activeTab}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTO_CYCLE_MS / 1000, ease: "linear" }}
                        style={{ transformOrigin: isRtl ? "right" : "left" }}
                        className="absolute bottom-0 left-1 right-1 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 opacity-85 z-10"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 ${
                        isActive ? "text-cyan-300" : "text-slate-400"
                      }`}
                    />
                    <span className="relative z-10 truncate font-display">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>
                {isRtl
                  ? "לחצו על הטאבים והכפתורים כדי לראות את הסנכרון בזמן אמת"
                  : "Click any module or action to test live cross-system sync"}
              </span>
            </div>
          </div>

          {/* ============================================================ */}
          {/* 3. MAIN SPLIT WORKSPACE: ACTIVE MODULE + LIVE SYNC STREAM    */}
          {/* ============================================================ */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-white/[0.07]">
            {/* LEFT / MAIN STAGE (7 cols) */}
            <div className="lg:col-span-7 p-5 sm:p-6 min-h-[348px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {/* -------------------- TAB 1: WEBSITE -------------------- */}
                {activeTab === "website" && (
                  <motion.div
                    key="website"
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center">
                          <Globe className="h-4 w-4 text-sky-300" />
                        </div>
                        <div className={isRtl ? "text-right" : "text-left"}>
                          <h3 className="text-sm font-display font-semibold text-white">
                            {isRtl ? "אתר מותאם אישית על Edge CDN" : "Custom Edge Website"}
                          </h3>
                          <p className="text-xs text-slate-400">
                            yourbusiness.com • Next.js 15
                          </p>
                        </div>
                      </div>
                      <motion.span
                        key={visitorCount}
                        initial={{ scale: 1.12 }}
                        animate={{ scale: 1 }}
                        className="px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/25 text-[11px] font-medium text-sky-300 tabular-nums"
                      >
                        {isRtl ? `${visitorCount} מבקרים היום` : `${visitorCount} visits today`}
                      </motion.span>
                    </div>

                    {/* Performance Metrics Strip */}
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { label: isRtl ? "ציון מהירות" : "Lighthouse", value: "100", accent: "text-emerald-300" },
                        { label: isRtl ? "זמן טעינה" : "First Load", value: "0.4s", accent: "text-sky-300" },
                        { label: isRtl ? "שפות" : "Bilingual", value: "HE / EN", accent: "text-indigo-300" },
                      ].map((stat, i) => (
                        <motion.div
                          key={stat.label}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.06 * i, duration: 0.35 }}
                          className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] text-center"
                        >
                          <div className={`text-xl sm:text-2xl font-display font-bold tracking-tight tabular-nums ${stat.accent}`}>
                            {stat.value}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{stat.label}</div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Interactive Lead Form Simulation */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-sky-950/40 via-slate-900/70 to-indigo-950/30 border border-sky-400/20 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-200">
                          {isRtl ? "טופס פנייה מחובר ישירות למסד הנתונים" : "Live Lead Capture → Database & Email"}
                        </span>
                        <span className="text-[11px] font-medium text-sky-300 bg-sky-500/10 px-2.5 py-0.5 rounded-full">
                          {isRtl ? "אוטומטי" : "Instant"}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                        <div className="flex-1 px-3 py-2 rounded-lg bg-slate-950/70 border border-white/10 text-xs text-slate-300 truncate">
                          {isRtl ? "דוד קליין • בקשה לפרויקט חדש" : "David Klein • New Project Request"}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          type="button"
                          onClick={handleSimulateLead}
                          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                            leadSent
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                              : "bg-sky-400 hover:bg-sky-300 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                          }`}
                        >
                          {leadSent ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>{isRtl ? "סונכרן!" : "Synced!"}</span>
                            </>
                          ) : (
                            <>
                              <Send className="h-3.5 w-3.5" />
                              <span>{isRtl ? "הדמה פנייה" : "Simulate Lead"}</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* -------------------- TAB 2: PORTAL --------------------- */}
                {activeTab === "portal" && (
                  <motion.div
                    key="portal"
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center">
                          <LayoutDashboard className="h-4 w-4 text-indigo-300" />
                        </div>
                        <div className={isRtl ? "text-right" : "text-left"}>
                          <h3 className="text-sm font-display font-semibold text-white">
                            {isRtl ? "פורטל תפעול ופיננסים" : "Operations & Ledger Portal"}
                          </h3>
                          <p className="text-xs text-slate-400">
                            {isRtl ? "מחליף אקסלים במערכת אחת" : "Replaces spreadsheets in one view"}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[11px] font-medium text-emerald-300 tabular-nums">
                        <ArrowUpRight className="h-3 w-3" />
                        98.4%
                      </span>
                    </div>

                    {/* Live KPI + Self-Drawing Animated Sparkline */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                        <span className="text-xs font-medium text-slate-400 block">
                          {isRtl ? "תקבולים החודש" : "Monthly Collected"}
                        </span>
                        <motion.div
                          key={collectedTotal}
                          initial={{ scale: 1.06, color: "#a5b4fc" }}
                          animate={{ scale: 1, color: "#ffffff" }}
                          transition={{ duration: 0.35 }}
                          className="text-2xl sm:text-[28px] font-display font-bold tracking-tight tabular-nums text-white mt-1"
                        >
                          ${(collectedTotal / 1000).toFixed(2)}K
                        </motion.div>
                        <svg viewBox="0 0 120 26" className="w-full h-6 mt-2 overflow-visible">
                          <defs>
                            <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.38" />
                              <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <motion.path
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            d="M0 22 C18 20, 26 14, 42 15 C58 16, 68 8, 86 9 C100 10, 110 3, 120 2 L120 26 L0 26 Z"
                            fill="url(#sparkFill)"
                          />
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.9, ease: "easeOut" }}
                            d="M0 22 C18 20, 26 14, 42 15 C58 16, 68 8, 86 9 C100 10, 110 3, 120 2"
                            fill="none"
                            stroke="#818CF8"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-medium text-slate-400 block">
                            {isRtl ? "מסמכים וקבלות" : "Auto Documents"}
                          </span>
                          <div className="text-2xl sm:text-[28px] font-display font-bold tracking-tight text-indigo-300 mt-1">
                            {isRtl ? "קליק אחד" : "1-Click"}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{isRtl ? "גיבוי ענן + הרשאות" : "RLS + Offline Safe"}</span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Receipt Action */}
                    <div className="p-3.5 rounded-xl bg-indigo-950/35 border border-indigo-400/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <FileText className="h-4 w-4 text-indigo-300 shrink-0" />
                        <div className={isRtl ? "text-right" : "text-left"}>
                          <div className="text-xs font-semibold text-white">
                            {isRtl ? "יחידה 4B • דמי שכירות חודשיים" : "Unit 4B • Monthly Rent Receipt"}
                          </div>
                          <div className="text-[11px] text-slate-400 tabular-nums">
                            $1,450.00 • PDF + Email
                          </div>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={handleIssueReceipt}
                        className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                          receiptIssued
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                            : "bg-indigo-400 hover:bg-indigo-300 text-slate-950 shadow-[0_0_20px_rgba(129,140,248,0.3)]"
                        }`}
                      >
                        {receiptIssued ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{isRtl ? "נשלח!" : "Issued!"}</span>
                          </>
                        ) : (
                          <>
                            <Zap className="h-3.5 w-3.5" />
                            <span>{isRtl ? "הפק קבלה" : "Issue Receipt"}</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* ------------------- TAB 3: TELEPHONY ------------------- */}
                {activeTab === "telephony" && (
                  <motion.div
                    key="telephony"
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    {/* Live Incoming Call Banner */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="relative w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center">
                          <PhoneCall className="h-4 w-4 text-emerald-300" />
                          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                          </span>
                        </div>
                        <div className={isRtl ? "text-right" : "text-left"}>
                          <h3 className="text-sm font-display font-semibold text-white">
                            {isRtl ? "מנוע טלפוניה חכם + סינון שיחות" : "Cloud Telephony & Call Screening"}
                          </h3>
                          <p className="text-xs text-slate-400 tabular-nums" dir="ltr">
                            +1 (845) 555-0192 • SignalWire Live
                          </p>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[11px] font-medium text-emerald-300 shrink-0">
                        {isRtl ? "0 תא קולי" : "0 Voicemail Traps"}
                      </span>
                    </div>

                    {/* Interactive Call Screening Box */}
                    <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/35 via-slate-900/70 to-cyan-950/30 border border-emerald-400/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white">
                            {callAccepted
                              ? isRtl
                                ? "השיחה חוברה לנציג בזמן אמת"
                                : "Call Connected to Representative"
                              : isRtl
                              ? "סינון שיחה: הקש 1 לקבלת השיחה"
                              : "Screening Active: Press 1 to Accept"}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
                          <span className="px-2 py-0.5 rounded bg-white/[0.06] text-slate-300 border border-white/10">
                            {isRtl ? "תפריט ראשי" : "IVR Menu"}
                          </span>
                          <span className="text-slate-500">→</span>
                          <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                            {isRtl ? "הקיש 2 (תרומות)" : "Pressed 2 (Support)"}
                          </span>
                          {callAccepted && (
                            <motion.span
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <span className="text-slate-500">→</span>
                              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">
                                {isRtl ? "נציג אישר (1)" : "Agent Verified (1)"}
                              </span>
                            </motion.span>
                          )}
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={handleAcceptCall}
                        className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                          callAccepted
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                            : "bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-[0_0_20px_rgba(52,211,153,0.32)]"
                        }`}
                      >
                        {callAccepted ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>{isRtl ? "מחובר" : "Connected"}</span>
                          </>
                        ) : (
                          <>
                            <PhoneCall className="h-3.5 w-3.5" />
                            <span>{isRtl ? "הקש 1 לחיבור" : "Press 1 to Connect"}</span>
                          </>
                        )}
                      </motion.button>
                    </div>

                    {/* In-Browser Audio Waveform Player */}
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-3">
                      <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        type="button"
                        onClick={() => {
                          setUserInteracted(true);
                          setIsPlayingAudio((p) => !p);
                        }}
                        aria-label={isPlayingAudio ? "Pause recording" : "Play recording"}
                        className="w-8 h-8 rounded-full bg-cyan-400/15 hover:bg-cyan-400/25 border border-cyan-400/35 flex items-center justify-center text-cyan-300 transition-colors cursor-pointer shrink-0"
                      >
                        {isPlayingAudio ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                      </motion.button>

                      <div className="flex-1 flex items-center gap-[3px] h-7">
                        {WAVEFORM_BARS.map((height, idx) => (
                          <motion.span
                            key={idx}
                            animate={
                              isPlayingAudio
                                ? {
                                    scaleY: [0.45, 1.2, 0.65, 1],
                                    opacity: [0.6, 1, 0.75, 0.95],
                                  }
                                : { scaleY: 1, opacity: idx < 10 ? 0.95 : 0.45 }
                            }
                            transition={
                              isPlayingAudio
                                ? {
                                    repeat: Infinity,
                                    duration: (0.68 + (idx % 4) * 0.14) / audioSpeed,
                                    ease: "easeInOut",
                                  }
                                : { duration: 0.3 }
                            }
                            style={{ height: `${Math.max(24, height)}%` }}
                            className={`flex-1 rounded-full ${
                              idx < 10 || isPlayingAudio ? "bg-cyan-400" : "bg-slate-600"
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Volume2 className="h-3.5 w-3.5 text-slate-400 hidden sm:block" />
                        <button
                          type="button"
                          onClick={() => {
                            setUserInteracted(true);
                            setAudioSpeed((s) => (s === 1 ? 1.5 : 1));
                          }}
                          className="px-2 py-0.5 rounded bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] font-medium tabular-nums text-slate-200 cursor-pointer"
                        >
                          {audioSpeed}x
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* RIGHT PANEL: UNIFIED REALTIME SYNC STREAM (5 cols) */}
            <div className="lg:col-span-5 p-5 sm:p-6 bg-slate-950/50 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-display font-semibold text-slate-200">
                    <Activity className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{isRtl ? "זרימת סנכרון חיה" : "Live Sync Bus"}</span>
                  </div>
                  <motion.span
                    key={syncCount}
                    initial={{ scale: 1.15, color: "#67e8f9" }}
                    animate={{ scale: 1, color: "#94a3b8" }}
                    transition={{ duration: 0.35 }}
                    className="text-xs font-medium tabular-nums text-slate-400"
                  >
                    {syncCount.toLocaleString()} {isRtl ? "אירועים" : "events"}
                  </motion.span>
                </div>

                {/* 4 Connected Nodes Mini-Topology + Animated Data-Pulse Rail */}
                <div className="relative mb-4">
                  {/* Horizontal luminous bus wire behind the nodes */}
                  <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-[1px] bg-white/[0.08] overflow-hidden pointer-events-none">
                    <motion.div
                      key={`pulse-${pulseKey}`}
                      initial={{ x: isRtl ? "100%" : "-100%" }}
                      animate={{ x: isRtl ? "-100%" : "100%" }}
                      transition={{ duration: 0.85, ease: "easeInOut" }}
                      className="w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
                    />
                  </div>

                  <div className="relative z-10 grid grid-cols-4 gap-1.5">
                    {(
                      [
                        { id: "website", icon: Globe, label: isRtl ? "אתר" : "Site" },
                        { id: "portal", icon: LayoutDashboard, label: isRtl ? "פורטל" : "Portal" },
                        { id: "telephony", icon: PhoneCall, label: isRtl ? "טלפון" : "Phone" },
                        { id: "database", icon: Database, label: isRtl ? "ענן DB" : "DB" },
                      ] as const
                    ).map((node) => {
                      const Icon = node.icon;
                      const highlighted = activeNode === node.id || node.id === "database";
                      return (
                        <motion.div
                          key={node.id}
                          animate={highlighted ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                          transition={{ duration: 0.35 }}
                          className={`px-2 py-2 rounded-lg border text-center transition-colors duration-300 backdrop-blur-sm ${
                            highlighted
                              ? "bg-[#0B172A]/95 border-cyan-400/40 text-cyan-200 shadow-[0_0_16px_rgba(56,189,248,0.18)]"
                              : "bg-[#090F1D]/90 border-white/[0.07] text-slate-400"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 mx-auto mb-1" />
                          <span className="text-[11px] font-medium block truncate">{node.label}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Live Event Feed */}
                <div className="space-y-2">
                  <AnimatePresence initial={false}>
                    {events.slice(0, 3).map((ev) => (
                      <motion.div
                        key={ev.id}
                        layout
                        initial={{ opacity: 0, y: -14, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-white/[0.14] transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className={`min-w-0 ${isRtl ? "text-right" : "text-left"}`}>
                            <p className="text-xs font-medium text-slate-100 truncate">{ev.title}</p>
                            <p className="text-[11px] text-slate-400 truncate mt-0.5">{ev.detail}</p>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full border text-[10px] font-medium tabular-nums shrink-0 ${sourceColor(
                              ev.source
                            )}`}
                          >
                            {ev.badge}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Footer Status Bar */}
              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Radio className="h-3 w-3 text-emerald-400" />
                  <span>{isRtl ? "מקור אמת אחד" : "Single Source of Truth"}</span>
                </div>
                <span className="text-cyan-300/80 font-medium tabular-nums">99.98% Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
