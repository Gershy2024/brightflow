export type PublicLanguage = "en" | "he";

export interface CaseStudyData {
  id: string;
  badge: string;
  client: string;
  tagline: string;
  problem: string;
  built: string[];
  outcome: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
}

export interface PublicTranslations {
  nav: {
    work: string;
    services: string;
    process: string;
    about: string;
    faq: string;
    contact: string;
    startProject: string;
    langToggle: string;
    langToggleAria: string;
  };
  hero: {
    badge: string;
    headlineLine1: string;
    headlineLine2: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
  };
  work: {
    eyebrow: string;
    title: string;
    subtitle: string;
    flagshipLabel: string;
    viewDetails: string;
    closeDetails: string;
    theProblem: string;
    whatWeBuilt: string;
    practicalResult: string;
    technologies: string;
    projects: Record<string, CaseStudyData>;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    moreDetails: string;
    lessDetails: string;
    panels: {
      id: string;
      number: string;
      title: string;
      benefit: string;
      details: string[];
      previewLabel: string;
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      benefit: string;
    }[];
  };
  about: {
    eyebrow: string;
    headline: string;
    p1: string;
    p2: string;
    pillars: { title: string; desc: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  builder: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    modulePrompt: string;
    modules: { id: string; label: string }[];
    formNameLabel: string;
    formNamePlaceholder: string;
    formEmailLabel: string;
    formEmailPlaceholder: string;
    formPhoneLabel: string;
    formPhonePlaceholder: string;
    formNotesLabel: string;
    formNotesPlaceholder: string;
    submitButton: string;
    submitting: string;
    blueprintTitle: string;
    selectedCount: string;
    disclaimer: string;
    successTitle: string;
    successMessage: string;
    sendAnother: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    poweredBy: string;
  };
}

export const publicTranslations: Record<PublicLanguage, PublicTranslations> = {
  en: {
    nav: {
      work: "Work",
      services: "Services",
      process: "Process",
      about: "Studio",
      faq: "FAQ",
      contact: "Contact",
      startProject: "Start Your Project",
      langToggle: "עברית",
      langToggleAria: "Switch language to Hebrew",
    },
    hero: {
      badge: "Digital Studio",
      headlineLine1: "Your vision.",
      headlineLine2: "Built brilliantly.",
      supporting: "Websites, platforms, and automation built around your business.",
      primaryCta: "Start Your Project",
      secondaryCta: "View Our Work",
    },
    work: {
      eyebrow: "Selected Work",
      title: "Real software built for real operations.",
      subtitle: "Custom systems that replace spreadsheets and streamline daily work.",
      flagshipLabel: "Featured Project",
      viewDetails: "View Details",
      closeDetails: "Close",
      theProblem: "The Challenge",
      whatWeBuilt: "What We Built",
      practicalResult: "The Result",
      technologies: "Technology",
      projects: {
        amudei: {
          id: "amudei",
          badge: "Philanthropy & Portal",
          client: "Amudei HaOlam (עמודי העולם)",
          tagline: "VIP donor portal and dynamic covenant certificate generator for a Torah institution.",
          problem: "Certificates were made by hand in design apps, taking hours per donor. Donors had no dedicated portal to view their active pledges.",
          built: [
            "Dynamic illuminated covenant generator with authentic engraved gold seals",
            "Private VIP donor portal showing pledge statuses and automated receipts",
            "Curated scholar directory matched with donor dedications",
            "Bilingual interface with complete Hebrew RTL typography",
          ],
          outcome: "Certificate preparation dropped from hours to seconds, and donors received a private portal that increased recurring pledge retention.",
          stack: ["Next.js", "Postgres", "Tailwind CSS", "PDF Engine", "Hebrew RTL"],
          metrics: [
            { label: "Certificate", value: "Instant PDF" },
            { label: "Status", value: "Active" },
          ],
          accentColor: "#D4A348",
        },
        mb: {
          id: "mb",
          badge: "Property Operations",
          client: "MB Management",
          tagline: "Centralized property operations platform replacing spreadsheets with tenant rent tracking.",
          problem: "Managing dozens of rental units across spreadsheets caused delayed maintenance and confusing monthly ledgers.",
          built: [
            "Multi-unit property directory with live occupancy overview",
            "Tenant rent ledger with one-click rent receipt dispatch",
            "Maintenance ticket board with priority and contractor assignment",
            "Staff permissions with dependable offline backup",
          ],
          outcome: "Unified leasing, rent tracking, and maintenance into one clean dashboard for the whole team.",
          stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
          metrics: [
            { label: "Occupancy", value: "98% Active" },
            { label: "Receipts", value: "1-Click" },
          ],
          accentColor: "#38BDF8",
        },
        telephony: {
          id: "telephony",
          badge: "Cloud Telephony",
          client: "Campaign Telephony Engine",
          tagline: "Cloud telephony system that screens calls, routes inquiries, and eliminates missed connections.",
          problem: "High-value donor calls were lost when forwarded directly into personal voicemails, with no insight into caller navigation.",
          built: [
            "SignalWire call screening ('press 1 to accept') that blocks voicemail traps",
            "Live keypad tracking recording caller menu journeys",
            "In-browser waveform audio player for recordings and messages",
            "Instant database sync sending live call state to representatives",
          ],
          outcome: "Blocked voicemail misdials completely and gave representatives instant caller context before answering.",
          stack: ["SignalWire API", "Supabase", "Next.js", "Waveform Player"],
          metrics: [
            { label: "Voicemail Traps", value: "0" },
            { label: "Status", value: "Connected" },
          ],
          accentColor: "#6366F1",
        },
      },
    },
    services: {
      eyebrow: "Services",
      title: "Three areas of engineering.",
      subtitle: "Software built around how you actually work.",
      moreDetails: "Details +",
      lessDetails: "Less −",
      panels: [
        {
          id: "websites",
          number: "01",
          title: "Websites & Digital Presence",
          benefit: "Fast, clear websites designed to present your organization at its highest standard.",
          details: [
            "Tailored layout built specifically for your brand",
            "Sub-second edge loading with zero template bloat",
            "Flawless responsiveness across phones, tablets, and desktops",
            "Full bilingual Hebrew and English RTL/LTR support",
          ],
          previewLabel: "Website",
        },
        {
          id: "platforms",
          number: "02",
          title: "Custom Platforms & Portals",
          benefit: "Private member portals, donor accounts, and internal operating tools.",
          details: [
            "Role-based permissions and secure record access",
            "Automated PDF document and receipt generation",
            "Offline-first resilience and dependable data backups",
            "Replaces scattered spreadsheets with a single organized system",
          ],
          previewLabel: "Portal",
        },
        {
          id: "telephony",
          number: "03",
          title: "Automation & Telephony",
          benefit: "Cloud call routing, representative screening, and automated data sync.",
          details: [
            "Call screening that prevents personal voicemail traps",
            "Keypress journey tracking and caller context",
            "In-browser audio waveform player for recordings",
            "Direct two-way synchronization with your database",
          ],
          previewLabel: "Connected",
        },
      ],
    },
    process: {
      eyebrow: "Process",
      title: "How we work together.",
      subtitle: "A straightforward, three-step process with direct developer communication.",
      steps: [
        {
          number: "01",
          title: "Discovery & Blueprint",
          benefit: "We map your workflow and define the solution before writing code.",
        },
        {
          number: "02",
          title: "Build & Weekly Staging",
          benefit: "You receive private links to test real working screens each week.",
        },
        {
          number: "03",
          title: "Launch & Support",
          benefit: "Smooth domain rollout, full code ownership, and direct ongoing support.",
        },
      ],
    },
    about: {
      eyebrow: "Studio",
      headline: "Software built around how your business actually runs.",
      p1: "Hi, I’m Gershy. I run BrightFlow — an independent digital studio focused on custom web design, business applications, and workflow automation.",
      p2: "When you work with me, you communicate directly with the person architecting, designing, and coding your system. That means clear communication, weekly working previews, and a dependable partner after launch.",
      pillars: [
        { title: "Direct Contact", desc: "Speak directly with the developer, zero middle layers." },
        { title: "Weekly Previews", desc: "Test working screens each week during development." },
        { title: "Full Ownership", desc: "100% ownership of your code, database, and design." },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common questions.",
      subtitle: "Straightforward answers about working together.",
      items: [
        {
          q: "How long does a typical project take?",
          a: "Most custom websites and web applications are delivered in 2 to 4 weeks. We work in weekly milestones with working staging links.",
        },
        {
          q: "Do you use WordPress or templates?",
          a: "No. Everything is custom-coded using modern standards: Next.js, React, TypeScript, and Tailwind CSS for speed, security, and clean code.",
        },
        {
          q: "Will the site work on mobile phones?",
          a: "Yes. Every interface is built mobile-first and tested on phones, tablets, and desktop displays.",
        },
        {
          q: "Can you connect to our database or phone system?",
          a: "Yes. We frequently integrate custom Postgres databases, SignalWire cloud telephony, and document generation.",
        },
        {
          q: "How does ongoing support work?",
          a: "You communicate directly with the developer who built your project for maintenance, updates, and questions.",
        },
      ],
    },
    builder: {
      eyebrow: "Project Planner",
      headline: "What would you like to build?",
      subtitle: "Select the building blocks you need.",
      modulePrompt: "Select modules:",
      modules: [
        { id: "webapp", label: "Custom Web Application" },
        { id: "website", label: "Business Website" },
        { id: "portal", label: "Member / Donor Portal" },
        { id: "telephony", label: "Cloud Telephony & Routing" },
        { id: "crm", label: "Operations & CRM Tool" },
        { id: "help", label: "Help me figure it out" },
      ],
      formNameLabel: "Name or Organization *",
      formNamePlaceholder: "e.g. David Klein",
      formEmailLabel: "Email *",
      formEmailPlaceholder: "you@company.com",
      formPhoneLabel: "Phone (Optional)",
      formPhonePlaceholder: "+1 (845) 555-0192",
      formNotesLabel: "Notes (Optional)",
      formNotesPlaceholder: "Briefly tell us about your goals or requirements...",
      submitButton: "Send Project Details",
      submitting: "Sending...",
      blueprintTitle: "Selected Architecture",
      selectedCount: "Active Modules:",
      disclaimer: "Scope and timeline will be confirmed together after a brief review.",
      successTitle: "Details Received.",
      successMessage: "Thank you, {name}! We received your project details and will reach out to {email} within 24 hours.",
      sendAnother: "Send another inquiry",
    },
    footer: {
      tagline: "Custom websites and software platforms built around your business.",
      copyright: "BrightFlow Studio.",
      poweredBy: "Powered by BrightFlow",
    },
  },
  he: {
    nav: {
      work: "עבודות",
      services: "שירותים",
      process: "תהליך",
      about: "הסטודיו",
      faq: "שאלות",
      contact: "יצירת קשר",
      startProject: "בואו נתחיל",
      langToggle: "English",
      langToggleAria: "החלפת שפה לאנגלית",
    },
    hero: {
      badge: "סטודיו דיגיטלי",
      headlineLine1: "החזון שלכם.",
      headlineLine2: "הביצוע שלנו.",
      supporting: "אתרים, מערכות עסקיות ואוטומציות שנבנים סביב העסק שלכם.",
      primaryCta: "בואו נתחיל",
      secondaryCta: "העבודות שלנו",
    },
    work: {
      eyebrow: "עבודות נבחרות",
      title: "תוכנה אמיתית לפעילות עסקית שוטפת.",
      subtitle: "מערכות מותאמות אישית המחליפות אקסלים ומייעלות את העבודה היומיומית.",
      flagshipLabel: "פרויקט נבחר",
      viewDetails: "פירוט הפרויקט",
      closeDetails: "סגירה",
      theProblem: "האתגר המקורי",
      whatWeBuilt: "מה שבנינו",
      practicalResult: "התוצאה בשטח",
      technologies: "טכנולוגיה",
      projects: {
        amudei: {
          id: "amudei",
          badge: "פורטל תורמים ויוקרה",
          client: "עמודי העולם",
          tagline: "פורטל תורמי VIP ומחולל שטרי שותפות מהודרים עבור מוסד תורני בינלאומי.",
          problem: "תעודות שותפות הופקו באופן ידני בתוכנות גרפיות, עבודה שארכה שעות לכל תורם. לתורמים לא היה אזור אישי לצפייה בהתחייבויות.",
          built: [
            "מחולל שטרי שותפות והסכמי יששכר וזבולון עם הטבעות זהב וחתימות",
            "אזור תורם VIP אישי ומאובטח המציג התחייבויות, קבלות וקצב לימוד",
            "אינדקס לומדי כולל המשויכים לתורמים ייעודיים",
            "ממשק עברי מהודר עם טיפוגרפיית RTL מוקפדת",
          ],
          outcome: "זמן הפקת השטר קוצר משעות לשניות ספורות, והתורמים קיבלו פורטל אישי שהגדיל את שימור התרומות.",
          stack: ["Next.js", "Postgres", "Tailwind CSS", "PDF Engine", "Hebrew RTL"],
          metrics: [
            { label: "הפקת שטר", value: "PDF מיידי" },
            { label: "סטטוס", value: "פעיל" },
          ],
          accentColor: "#D4A348",
        },
        mb: {
          id: "mb",
          badge: "ניהול נדל״ן",
          client: "MB Management",
          tagline: "מערכת תפעול מרכזית המחליפה טבלאות אקסל בניהול שוכרים ואחזקה שוטף.",
          problem: "ניהול עשרות יחידות דיור בקובצי אקסל גרם לעיכובים בטיפול בתקלות וסרבול בהתחשבנות החודשית.",
          built: [
            "ספר נכסים ויחידות דיור מרכזי עם תמונת תפוסה חיה",
            "יומן תשלומים עם הפקת קבלות שכר דירה בלחיצה אחת",
            "לוח קריאות אחזקה לפי דחיפות ושיבוץ אנשי מקצוע",
            "הרשאות עובדים עם שמירה וגיבוי מקומי",
          ],
          outcome: "איחוד כלל חוזי השכירות, הגבייה והאחזקה ללוח ניהול אחיד וברור לכל הצוות.",
          stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
          metrics: [
            { label: "תפוסה", value: "98% פעיל" },
            { label: "קבלות", value: "לחיצה אחת" },
          ],
          accentColor: "#38BDF8",
        },
        telephony: {
          id: "telephony",
          badge: "טלפוניה חכמה",
          client: "Campaign Telephony Engine",
          tagline: "מערכת טלפוניה בענן לסינון שיחות, ניתוב חכם ומניעת שיחות אבודות.",
          problem: "שיחות יקרות של תורמים התפספסו עקב כניסה למשיבונים אישיים של נציגים, ללא מעקב אחר ניווט המטלפן.",
          built: [
            "סינון שיחות ב-SignalWire ('הקש 1 למענה') החוסם כניסה למשיבון פרטי",
            "מעקב הקשות מקשים לתיעוד מסלול הניווט של המטלפן",
            "נגן גלי קול מקורי בדפדפן להאזנה להקלטות",
            "סנכרון מיידי בזמן אמת המשדר שיחות נכנסות למסכי הנציגים",
          ],
          outcome: "חסימה מוחלטת של תאי קול פרטיים ואספקת הקשר מלא לנציג לפני המענה.",
          stack: ["SignalWire API", "Supabase", "Next.js", "Waveform Player"],
          metrics: [
            { label: "נפילה למשיבון", value: "0" },
            { label: "סטטוס", value: "מחובר" },
          ],
          accentColor: "#6366F1",
        },
      },
    },
    services: {
      eyebrow: "שירותים",
      title: "שלושה תחומי הנדסה.",
      subtitle: "תוכנה שנבנית סביב אופן העבודה האמיתי שלכם.",
      moreDetails: "פרטים +",
      lessDetails: "פחות −",
      panels: [
        {
          id: "websites",
          number: "01",
          title: "אתרי אינטרנט ונוכחות דיגיטלית",
          benefit: "אתרים ייצוגיים ומהירים המציגים את הארגון בסטנדרט הגבוה ביותר.",
          details: [
            "עיצוב פריסה מותאם אישית למותג שלכם",
            "טעינה בפחות משנייה משרתי קצה ללא תבניות כבדות",
            "תאימות מושלמת לסמארטפונים, טאבלטים ומחשבים",
            "תמיכה מלאה וטבעית בעברית ובאנגלית",
          ],
          previewLabel: "Website",
        },
        {
          id: "platforms",
          number: "02",
          title: "יישומי רשת ופורטלים מותאמים",
          benefit: "פורטלים פרטיים, אזורי תורמים ולוחות ניהול תפעוליים.",
          details: [
            "הרשאות גישה קפדניות ואבטחת נתונים מלאה",
            "הפקה אוטומטית של מסמכי PDF וקבלות",
            "עמידות בניתוקים ושמירת גיבויים שוטפת",
            "החלפת קובצי אקסל מפוזרים במערכת אחת מסודרת",
          ],
          previewLabel: "Portal",
        },
        {
          id: "telephony",
          number: "03",
          title: "אוטומציה וטלפוניה חכמה",
          benefit: "ניתוב שיחות ענן, סינון מענה נציגים וסנכרון נתונים אוטומטי.",
          details: [
            "סינון שיחות חכם המונע נפילה לתא קולי אישי",
            "תיעוד הקשות מקשים וזיהוי הקשר המטלפן",
            "נגן גלי קול מקורי בדפדפן להאזנה להקלטות",
            "סנכרון דו-כיווני מיידי ישירות למסד הנתונים",
          ],
          previewLabel: "Connected",
        },
      ],
    },
    process: {
      eyebrow: "תהליך",
      title: "איך אנחנו עובדים.",
      subtitle: "תהליך סדור וישיר, מול המפתח, ללא פערי תיווך.",
      steps: [
        {
          number: "01",
          title: "אפיון ותוכנית בנייה",
          benefit: "אנו ממפים את תהליך העבודה ומגדירים את הפתרון לפני כתיבת קוד.",
        },
        {
          number: "02",
          title: "פיתוח ובדיקה שבועית",
          benefit: "אתם מקבלים קישורים פרטיים כדי לנסות מסכים עובדים בכל שבוע.",
        },
        {
          number: "03",
          title: "השקה וליווי שוטף",
          benefit: "חיבור דומיינים, בעלות מלאה על הקוד וליווי טכני אישי מתמשך.",
        },
      ],
    },
    about: {
      eyebrow: "הסטודיו",
      headline: "תוכנה שנבנית סביב אופן העבודה האמיתי שלכם.",
      p1: "שלום, שמי גרשי. אני מנהל את BrightFlow — סטודיו דיגיטלי עצמאי המתמחה בפיתוח אתרים, מערכות ניהול ואוטומציות.",
      p2: "כשאתם עובדים איתי, אתם מדברים ישירות עם האדם שמאפיין, מעצב וכותב את הקוד. זה מבטיח תקשורת חלקה, בדיקה שבועית של מסכים עובדים, ושותף אמין גם אחרי ההשקה.",
      pillars: [
        { title: "קשר ישיר", desc: "דיבור ישיר עם המפתח, ללא מנהלי תיקים או מתווכים." },
        { title: "בדיקה שבועית", desc: "התנסות במסכים עובדים בכל שבוע במהלך הפיתוח." },
        { title: "בעלות מלאה", desc: "100% בעלות על הקוד, העיצוב ומסד הנתונים." },
      ],
    },
    faq: {
      eyebrow: "שאלות",
      title: "שאלות נפוצות.",
      subtitle: "תשובות ברורות על דרך העבודה המשותפת.",
      items: [
        {
          q: "כמה זמן אורך פרויקט טיפוסי?",
          a: "רוב האתרים והמערכות נמסרים בתוך 2 עד 4 שבועות באבני דרך שבועיות עם קישורי בדיקה.",
        },
        {
          q: "האם אתם משתמשים בוורדפרס או בתבניות?",
          a: "לא. הכל נבנה בקוד מודרני מותאם אישית: Next.js, React, TypeScript ו-Tailwind CSS למהירות ואבטחה מקסימלית.",
        },
        {
          q: "האם האתר יפעל בסמארטפונים?",
          a: "כן. כל ממשק נבנה מראש לסמארטפונים, טאבלטים ומחשבים ונבדק בקפידה.",
        },
        {
          q: "האם ניתן לחבר מסד נתונים או קו טלפון קיים?",
          a: "כן. אנו מבצעים חיבורים שוטפים עם מסדי נתונים ב-Postgres, קווי טלפוניה ב-SignalWire והפקת מסמכים.",
        },
        {
          q: "איך עובד הליווי לאחר ההשקה?",
          a: "אתם בקשר ישיר עם המפתח שבנה את המערכת לכל שאלה, תחזוקה או עדכון.",
        },
      ],
    },
    builder: {
      eyebrow: "מתכנן הפרויקט",
      headline: "מה תרצו לבנות?",
      subtitle: "בחרו את הרכיבים הדרושים לפרויקט שלכם.",
      modulePrompt: "בחירת רכיבים:",
      modules: [
        { id: "webapp", label: "אפליקציית רשת מותאמת" },
        { id: "website", label: "אתר עסקי ייצוגי" },
        { id: "portal", label: "פורטל לקוחות או תורמים" },
        { id: "telephony", label: "טלפוניה חכמה וניתוב" },
        { id: "crm", label: "מערכת ניהול ו-CRM" },
        { id: "help", label: "עזרו לי להגדיר את הצורך" },
      ],
      formNameLabel: "שם מלא או שם הארגון *",
      formNamePlaceholder: "לדוגמה: דוד קליין",
      formEmailLabel: "אימייל *",
      formEmailPlaceholder: "you@company.com",
      formPhoneLabel: "טלפון (אופציונלי)",
      formPhonePlaceholder: "050-1234567",
      formNotesLabel: "הערות (אופציונלי)",
      formNotesPlaceholder: "ספרו בקצרה על המטרה או הדרישות...",
      submitButton: "שליחת פרטי הפרויקט",
      submitting: "שולח...",
      blueprintTitle: "הרכיבים שנבחרו",
      selectedCount: "רכיבים פעילים:",
      disclaimer: "היקף סופי ולוחות זמנים יסוכמו יחד בשיחה קצרה.",
      successTitle: "הפרטים התקבלו.",
      successMessage: "תודה, {name}! הפרטים נקלטו במערכת ונחזור אליך לכתובת {email} בתוך 24 שעות.",
      sendAnother: "שליחת פנייה נוספת",
    },
    footer: {
      tagline: "אתרים ומערכות תוכנה שנבנים סביב אופן העבודה שלכם.",
      copyright: "BrightFlow Studio.",
      poweredBy: "מופעל ע״י BrightFlow",
    },
  },
};
