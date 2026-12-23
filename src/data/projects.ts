import { Project, WorkCategory } from "@/types";

// ============================================================
// All project / work data — source: personal portfolio markdown
// ============================================================

export const projectsData: Project[] = [
  // ── PT Infashion — Enterprise (Tier 1) ──
  {
    slug: "wholesale-ppic-dashboard",
    title: "Wholesale PPIC Dashboard & Email Reminder Engine",
    summary: "A 21-page planning dashboard for the wholesale team, with payment reminder emails that never send twice.",
    client: "PT Infashion",
    highlights: [
      { value: "21", label: "dashboard pages" },
      { value: "8", label: "payment notices automated" },
      { value: "222", label: "commits in about 10 weeks" },
      { value: "82", label: "test files" },
    ],
    description:
      "A production 21-page business dashboard for the wholesale planning (PPIC) team at PT Infashion, built on a read-only Salesforce warehouse, with an at-most-once email reminder subsystem running the full payment-notice cycle (#1–#8) for a US wholesale brand. AI-assisted date extraction (gpt-4.1-mini) proposes customer-requested dates in a human-in-the-loop design — AI proposes, PPIC approves — and a Factory Live view streams real-time production progress over SSE. Shipped across 222 commits and 22 dated design specs in roughly 10 weeks, backed by 82 test files.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "FastAPI", iconName: "SiFastapi" },
      { name: "React", iconName: "SiReact" },
      { name: "PostgreSQL", iconName: "SiPostgresql" },
      { name: "OpenAI", iconName: "SiOpenai" },
      { name: "Gmail API", iconName: "SiGmail" },
      { name: "Salesforce", iconName: "SiSalesforce" },
      { name: "Docker", iconName: "SiDocker" },
      { name: "Nginx", iconName: "SiNginx" },
    ],
    categories: [WorkCategory.FullStack, WorkCategory.WorkflowAutomation],
    isLive: true,
    author: "Dzawil Uqul",
    details: [
      {
        title: "At-most-once email delivery",
        description:
          "The sender claims each reminder (status 'sending') and commits before the Gmail call; 4xx responses release the claim and hold the item, while 5xx or no-response outcomes park it as send_unknown and resolve via a custom header or manual decision. Per-order commits keep a single failure from halting the whole run.",
        images: [],
      },
      {
        title: "Triple-layer read-only enforcement",
        description:
          "The salesforce schema is protected by a SELECT-only database role, default_transaction_read_only, and the complete absence of write routes — architectural safety rather than application-level validation.",
        images: [],
      },
      {
        title: "Factory Live",
        description:
          "A real-time production view streaming target-vs-actual progress and per-barcode status from the factory tracking API over SSE, with API keys kept server-side and worker identities hidden behind login.",
        images: [],
      },
    ],
    footerText:
      "A production system where email delivery correctness, data safety, and real-time visibility ship together.",
  },
  {
    slug: "infashion-data-platform",
    title: "PT Infashion Data Platform",
    summary: "One PostgreSQL warehouse for the company's data sources, feeding a dashboard for owner, marketing, CS and operations.",
    client: "PT Infashion",
    highlights: [
      { value: "76", label: "warehouse tables" },
      { value: "28", label: "scheduled connectors" },
      { value: "7+", label: "data sources" },
      { value: "15", label: "dashboard pages" },
    ],
    description:
      "A monorepo data platform consolidating 7+ company data sources — Shopify, GA4, Meta/Google/Pinterest Ads, Judge.me, Redo, and Salesforce — into a 76-table PostgreSQL warehouse with 28 scheduled connector modules, powering a 15-page role-gated React dashboard for owner, marketing, CS, and operations teams. A centralized net-sales definition shared across views keeps every report consistent, and a newer-wins watermark guard prevents batch jobs from overwriting fresher CDC rows.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "FastAPI", iconName: "SiFastapi" },
      { name: "React", iconName: "SiReact" },
      { name: "PostgreSQL", iconName: "SiPostgresql" },
      { name: "TypeScript", iconName: "SiTypescript" },
      { name: "Shopify", iconName: "SiShopify" },
      { name: "GA4", iconName: "SiGoogleanalytics" },
      { name: "Salesforce", iconName: "SiSalesforce" },
      { name: "pandas", iconName: "SiPandas" },
      { name: "Docker", iconName: "SiDocker" },
    ],
    categories: [WorkCategory.DataEngineering, WorkCategory.FullStack],
    isLive: true,
    author: "Dzawil Uqul",
    details: [
      {
        title: "One source of truth",
        description:
          "Net sales is defined once in warehouse views (v_net_sales_lines, v_daily_sales_by_channel, v_refund_reconciliation) and reused by every consumer, so reports can never drift apart.",
        images: [],
      },
      {
        title: "Race-condition guard",
        description:
          "Batch upserts carry a read_started watermark guard so scheduled jobs cannot overwrite newer real-time CDC rows — a fix born from a real parallel-upsert race, with regression tests.",
        images: [],
      },
      {
        title: "Single TS↔Python contract",
        description:
          "All services speak HTTP + JSON with camelCase contracts; the Slow Seller decision engine was ported from TypeScript to Python with byte-identical snapshots (JSON stored as TEXT, not JSONB).",
        images: [],
      },
    ],
    footerText:
      "One warehouse, one definition of truth, seven data sources — no more manual report assembly.",
  },
  {
    slug: "salesforce-cdc-sync",
    title: "Salesforce CDC Sync & Integration Health Monitor",
    summary: "Copies wholesale orders from Salesforce into PostgreSQL within seconds, with a monitor that shows when a stream goes quiet.",
    client: "PT Infashion",
    highlights: [
      { value: "74,000", label: "orders and order lines, approx." },
      { value: "10 min", label: "silence before the watchdog reconnects" },
      { value: "90 days", label: "of delay history" },
    ],
    description:
      "A near-real-time Salesforce Change Data Capture subscriber that replicates ~74,000 wholesale orders and order lines from the Kugamon org into PostgreSQL within seconds, via the Pub/Sub API (gRPC) and Platform Events. Layered reliability — replay IDs, catch-up, overflow re-sync, a 10-minute silence watchdog, and a weekly reconcile — keeps the stream honest, and a zero-dependency web monitor exposes live status, median/p95 delay, and 90-day history.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "PostgreSQL", iconName: "SiPostgresql" },
      { name: "Salesforce CDC", iconName: "SiSalesforce" },
      { name: "gRPC", iconName: "FaNetworkWired" },
      { name: "Docker", iconName: "SiDocker" },
      { name: "Nginx", iconName: "SiNginx" },
    ],
    categories: [WorkCategory.DataEngineering],
    isLive: true,
    author: "Dzawil Uqul",
    details: [
      {
        title: "Watchdog born from a real incident",
        description:
          "Two CDC streams silently died for 14 days without raising an error; the 10-minute STALL_AFTER watchdog now tears down and reconnects silent streams — a reliability feature born from production pain.",
        images: [],
      },
      {
        title: "Zero-dependency monitor",
        description:
          "The health monitor is built on Python stdlib HTTP and hand-rolled SVG charts: status pills, animated pipeline, delay buckets, per-source classification, and a 90-day keyset-paged history drawer.",
        images: [],
      },
      {
        title: "Demo simulator",
        description:
          "A demo mode seeds ~600 fake orders and simulates events every 1.5–6 seconds, giving stakeholders a living picture of the integration without touching production data.",
        images: [],
      },
    ],
    footerText:
      "CDC events are doorbells, not data — every event triggers a full re-read, and every failure mode has a recovery path.",
  },
  {
    slug: "wholesale-order-entry",
    title: "Wholesale Order Entry System",
    summary: "Replaces a PDF and Excel order form for a US knitwear brand with a live catalog, validation and generated order PDFs.",
    client: "PT Infashion",
    highlights: [
      { value: "2,640", label: "catalog entries per season" },
      { value: "0", label: "CVVs stored or logged" },
      { value: "20 min", label: "drive-time radius for buyer conflicts" },
    ],
    description:
      "A web-based wholesale order form that replaces a static PDF/Excel workflow for a US knitwear brand: a live 2,640-entry Salesforce product catalog, buyer auto-fill, server-side minimum-order validation, structured PostgreSQL storage, and WeasyPrint-generated order PDFs. A sales-rep portal, new-buyer conflict checking via a 20-minute drive-time radius, and strict zero-CVV-storage card security complete the system.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "FastAPI", iconName: "SiFastapi" },
      { name: "React", iconName: "SiReact" },
      { name: "PostgreSQL", iconName: "SiPostgresql" },
      { name: "Salesforce", iconName: "SiSalesforce" },
      { name: "WeasyPrint", iconName: "FaFilePdf" },
      { name: "SQLAlchemy", iconName: "FaCode" },
      { name: "Docker", iconName: "SiDocker" },
      { name: "Nginx", iconName: "SiNginx" },
    ],
    categories: [WorkCategory.FullStack],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Zero-CVV card security",
        description:
          "Card numbers are encrypted with AES-256-GCM and the key lives outside the database; CVV is never stored or logged. Cards are purged on approval/decline, every admin PDF view is access-logged, and customer-facing PDFs only ever show the last four digits.",
        images: [],
      },
      {
        title: "Live catalog parsing",
        description:
          "Salesforce Product2 names are parsed right-to-left into style-color-size, and season is encoded in ProductCode (odd = Fall, even = Spring), with field mapping isolated in one module — 2,640 catalog entries per season.",
        images: [],
      },
      {
        title: "Safe development stack",
        description:
          "A separate dev compose stack runs with SALESFORCE_READONLY=1 and MAIL_REDIRECT_TO, so features can be tested end-to-end without touching production Salesforce or sending real email.",
        images: [],
      },
    ],
    footerText:
      "From error-prone PDF forms to a validated, auditable order pipeline — with card data that never lingers.",
  },
  {
    slug: "hr-management-peopleos",
    title: "PTIF PeopleOS — HR Management System",
    summary: "One HR platform for attendance, leave, payroll and recruitment, in place of scattered spreadsheets.",
    client: "PT Infashion",
    highlights: [
      { value: "~300", label: "employees" },
      { value: "19", label: "modules" },
      { value: "6", label: "access roles" },
    ],
    description:
      "A unified HR platform for PT In Fashion (~300 employees) replacing scattered spreadsheets and a legacy attendance app: employee data, attendance, leave, payroll, THR, recruitment, performance, and asset inventory across 19 modules with 6-role RBAC and an append-only audit trail. Employee self-service (check-in, leave requests, payslips) is live in production on Cloud Run + Cloud SQL, deployed through a non-destructive release process with data-protection safeguards.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Next.js", iconName: "SiNextdotjs" },
      { name: "Prisma", iconName: "SiPrisma" },
      { name: "PostgreSQL", iconName: "SiPostgresql" },
      { name: "TypeScript", iconName: "SiTypescript" },
      { name: "Cloud SQL", iconName: "SiGooglecloud" },
      { name: "Tailwind CSS", iconName: "SiTailwindcss" },
      { name: "Zod", iconName: "FaShieldAlt" },
    ],
    categories: [WorkCategory.FullStack],
    isLive: true,
    author: "Dzawil Uqul",
    details: [
      {
        title: "Self-service for the first time",
        description:
          "Employees check in, request leave, and download payslips themselves for the first time; onboarding runs from a first-run setup through Excel master-data import to auto-generated employee logins.",
        images: [],
      },
      {
        title: "Safe production deployment",
        description:
          "Releases follow a non-destructive process with documented production-deployment safeguards — the system runs on real employee data, so every migration is designed to be reversible and audited.",
        images: [],
      },
    ],
    footerText:
      "19 modules, 6 roles, ~300 employees — one source of HR truth, live in production.",
  },
  {
    slug: "production-tracker",
    title: "Factory-Floor Production Tracker",
    summary: "Barcode stations on eight factory lines report production as it happens, replacing fragile Excel scan macros.",
    client: "PT Infashion",
    highlights: [
      { value: "8", label: "factory lines" },
    ],
    description:
      "A centralized production-tracking system for 8 factory lines (Asia/Makassar timezone) that replaces fragile Excel scan macros. Barcode scan stations feed the system from the factory floor, and it now serves as the data source for the real-time Factory Live view of the wholesale dashboard over SSE — closing the loop between floor scanning and office visibility.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Barcode scanning", iconName: "FaQrcode" },
      { name: "Factory floor", iconName: "FaIndustry" },
      { name: "Google Sheets", iconName: "SiGooglesheets" },
      { name: "Server-Sent Events", iconName: "FaSync" },
    ],
    categories: [WorkCategory.FullStack],
    author: "Dzawil Uqul",
    details: [
      {
        title: "From macros to a system",
        description:
          "Excel scan macros that silently dropped rows were replaced by a centralized tracker; a kanban-target variant adds target-vs-actual planning on top of the same data.",
        images: [],
      },
      {
        title: "Ecosystem role",
        description:
          "By ecosystem decision (2026-10-29), the tracker is the single source for Factory Live: the wholesale dashboard streams its API over SSE instead of talking to the factory directly.",
        images: [],
      },
    ],
    footerText:
      "Eight lines, one source of truth — the factory floor finally speaks to the dashboard in real time.",
  },
  {
    slug: "scrapping-bot",
    title: "Ethical Store Scraper & LLM Classification",
    summary: "Collects evidence from store websites while respecting robots.txt, then classifies each store with an LLM and human review.",
    client: "PT Infashion",
    highlights: [
      { value: "7", label: "output tables per run" },
      { value: "8", label: "output formats" },
    ],
    description:
      "An ethical bulk store-website scraper (Playwright/Camoufox + LiteLLM) that collects evidence-only data, respects robots.txt, records challenge pages as blocked without ever bypassing them, and classifies stores against company stockist/account lists. The most documented project in the ecosystem: PRD, architecture overview, roadmap, and numbered ADRs — with a human-in-the-loop AI stage that flags rows needs_review and a deterministic --no-llm fallback.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Playwright", iconName: "FaGlobe" },
      { name: "Camoufox", iconName: "FaShieldAlt" },
      { name: "LiteLLM", iconName: "FaBrain" },
      { name: "gpt-4o-mini", iconName: "SiOpenai" },
      { name: "Node.js", iconName: "SiNodedotjs" },
    ],
    categories: [WorkCategory.Scraping, WorkCategory.WorkflowAutomation],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Polite by design",
        description:
          "robots.txt is respected and challenge pages are recorded as 'blocked' rather than bypassed — scraping ethics treated as an engineering decision, with a --no-render option for lighter runs.",
        images: [],
      },
      {
        title: "Human-in-the-loop classification",
        description:
          "The LLM stage flags uncertain rows needs_review for human approval, and a --no-llm path keeps the pipeline fully functional without AI. An analyze command scores stores 0–100 into partner/competitor/customer buckets from Salesforce account exports.",
        images: [],
      },
      {
        title: "Structured outputs",
        description:
          "Every run produces 7 tidy tables and 8 output formats with a reconciled run report, plus a test mode — decisions captured in numbered ADRs.",
        images: [],
      },
    ],
    footerText:
      "Ethics as an engineering decision — evidence-only scraping that never bypasses a challenge page.",
  },
  {
    slug: "sticker-generator",
    title: "Warehouse Sticker & Barcode Generator",
    summary: "Turns PPIC Excel exports into printable warehouse stickers and barcode labels.",
    client: "PT Infashion",
    description:
      "A full-stack generator that turns PPIC Excel exports into printable warehouse stickers and barcode labels, serving the factory floor. Production version v4.3.0 — the bridge between planning spreadsheets and physical label printing.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "PPIC Excel input", iconName: "FaFileExcel" },
      { name: "Barcode labels", iconName: "FaQrcode" },
      { name: "Print-ready output", iconName: "FaTags" },
      { name: "Warehouse ops", iconName: "FaIndustry" },
    ],
    categories: [WorkCategory.FullStack],
    isLive: true,
    author: "Dzawil Uqul",
    details: [
      {
        title: "From spreadsheet to label",
        description:
          "PPIC Excel exports in, printable sticker and barcode labels out — replacing manual label preparation for warehouse and factory-floor operations. Live in production at v4.3.0.",
        images: [],
      },
    ],
    footerText: "PPIC spreadsheets in, printable warehouse labels out — live in production.",
  },
  {
    slug: "parttime-scheduling",
    title: "Part-Time Staff Scheduling System",
    summary: "Shift scheduling for part-time staff on Google Sheets, with real sign-in and an audit trail.",
    client: "PT Infashion",
    description:
      "A part-time staff scheduling system built on Google Sheets + Apps Script with salted SHA-256 authentication and an audit trail, replacing manual shift coordination for part-time staff. Real access control and accountability without a custom backend.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Google Apps Script", iconName: "FaCode" },
      { name: "Google Sheets", iconName: "SiGooglesheets" },
      { name: "Salted SHA-256 auth", iconName: "FaLock" },
      { name: "Audit trail", iconName: "FaClipboardCheck" },
    ],
    categories: [WorkCategory.WorkflowAutomation],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Security on a spreadsheet",
        description:
          "Salted SHA-256 authentication and audit logging on top of Google Sheets — access control and accountability without standing up a custom backend.",
        images: [],
      },
    ],
    footerText: "Shift coordination without the spreadsheet chaos — auth and audit built into Apps Script.",
  },
  {
    slug: "swatch-card-generator",
    title: "Hanging Swatch Card Generator",
    summary: "Turns product data into print-ready hanging swatch cards for showroom and sales.",
    client: "PT Infashion",
    highlights: [
      { value: "2,700+", label: "cards produced" },
    ],
    description:
      "A print-ready hanging-swatch-card generator built on PyMuPDF that has produced 2,700+ cards for showroom and sales use — turning product data into print collateral through a config-driven Python pipeline.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "PyMuPDF", iconName: "FaFilePdf" },
      { name: "Print-ready output", iconName: "FaTags" },
    ],
    categories: [WorkCategory.WorkflowAutomation],
    author: "Dzawil Uqul",
    details: [
      {
        title: "2,700+ cards produced",
        description:
          "Config-driven PDF generation (config.toml + start.command) producing print-ready hanging swatch cards for showroom and sales teams.",
        images: [],
      },
    ],
    footerText: "2,700+ print-ready swatch cards — PyMuPDF turning product data into showroom collateral.",
  },
  // ── PT Infashion — Enterprise (Tier 2) ──
  {
    slug: "shipment-control",
    title: "ST5 Shipment Control Room",
    summary: "Barcode receiving for factory dock ST5: duplicate scans never count twice, and each day's books close at 15:00.",
    client: "PT Infashion",
    description:
      "A cloud receiving & shipment-closure system for factory dock ST5: barcode scan stations, catalog verification, idempotent cloud confirmations, an append-only D1 ledger, and a daily 15:00 closure gate — with two-way Google Sheets sync via an outbox pattern. Built on an exotic stack: Next.js running on Cloudflare Workers via vinext, with Drizzle ORM over D1/SQLite.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Next.js", iconName: "SiNextdotjs" },
      { name: "Cloudflare Workers", iconName: "FaServer" },
      { name: "D1 / SQLite", iconName: "FaLayerGroup" },
      { name: "Drizzle ORM", iconName: "FaCode" },
      { name: "Barcode scanning", iconName: "FaQrcode" },
      { name: "Outbox sync", iconName: "FaSync" },
    ],
    categories: [WorkCategory.FullStack],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Idempotent receiving",
        description:
          "Duplicate barcode scans never double-count a receipt; every movement lands in an append-only ledger, and a daily 15:00 closure gate freezes the day's books.",
        images: [],
      },
      {
        title: "Exotic stack, proven in production",
        description:
          "Next.js 16 served through vinext (a Vite runtime) on Cloudflare Workers, with Drizzle ORM over D1/SQLite — evidence of adapting to platform constraints rather than fighting them.",
        images: [],
      },
      {
        title: "Outbox two-way sync",
        description:
          "An outbox pattern keeps the cloud ledger authoritative while the legacy Google Sheets 'General Monitoring' workbook stays backed up — no double-entry, no drift.",
        images: [],
      },
    ],
    footerText:
      "Barcode-driven dock receiving with an idempotent ledger — the cloud is authoritative, Sheets stays in sync.",
  },
  {
    slug: "infashion-v2",
    title: "ST5 Monitoring Dashboard — Modernization",
    summary: "Replaces the legacy ST5 monitoring dashboard, with features and figures compared one by one before cutover.",
    client: "PT Infashion",
    description:
      "The modern ST5 monitoring dashboard (FastAPI + React on Cloud Run) replacing the legacy Cloudflare Worker version, delivered with measured feature parity: legacy and modern were compared feature-by-feature and number-by-number before cutover. A maintain-and-modernize story, not just a rewrite.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "FastAPI", iconName: "SiFastapi" },
      { name: "React", iconName: "SiReact" },
      { name: "Cloud Run", iconName: "SiGooglecloud" },
      { name: "Parity validation", iconName: "FaClipboardCheck" },
    ],
    categories: [WorkCategory.FullStack],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Measured parity before cutover",
        description:
          "Feature and figure comparisons between the legacy Worker dashboard and the modern replacement validated parity before switching over — modernization with evidence.",
        images: [],
      },
    ],
    footerText: "A legacy dashboard maintained while its replacement is built — parity measured before cutover.",
  },
  {
    slug: "im-matrix-master",
    title: "IM Matrix Master — Seasonal Master Data App",
    summary: "Keeps seasonal product master data consistent between planning workbooks and Salesforce.",
    client: "PT Infashion",
    description:
      "The IM Matrix Master application for seasonal product master data (F25–F27 / S25–S27 seasons), including Salesforce upload and BOM backfill tooling. Developed across multiple worktrees and branches, it keeps seasonal master data consistent between planning workbooks and Salesforce.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Seasonal master data", iconName: "FaLayerGroup" },
      { name: "Salesforce", iconName: "SiSalesforce" },
      { name: "Backfill scripts", iconName: "FaSync" },
    ],
    categories: [WorkCategory.FullStack],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Master data with a pipeline",
        description:
          "Seasonal master data managed through one app, with Salesforce upload and BOM backfill scripts bridging planning workbooks and the CRM.",
        images: [],
      },
    ],
    footerText: "Seasonal product master data, one app — bridging workbooks and Salesforce.",
  },
  {
    slug: "infashion-cloudflare-worker",
    title: "Legacy ST5 Factory Dashboard (Cloudflare Worker)",
    summary: "The original ST5 monitoring dashboard, kept running in production while its replacement was built.",
    client: "PT Infashion",
    description:
      "The legacy ST5 factory monitoring dashboard: a static frontend plus a Cloudflare Worker reading Google Sheets, deployed to infashion.pages.dev. Maintained in production throughout the modernization effort — evidence that legacy systems get kept alive, not just rewritten.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Cloudflare Workers", iconName: "FaServer" },
      { name: "Vanilla JS", iconName: "SiJavascript" },
      { name: "Google Sheets", iconName: "SiGooglesheets" },
      { name: "Cloudflare Pages", iconName: "FaGlobe" },
    ],
    categories: [WorkCategory.FullStack],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Maintaining what exists",
        description:
          "Kept the legacy Worker + vanilla JS dashboard over Google Sheets running in production while building its replacement — legacy maintenance treated as a first-class skill.",
        images: [],
      },
    ],
    footerText: "Legacy systems deserve maintenance too — kept alive through its own modernization.",
  },
  {
    slug: "payment-reminder-automation",
    title: "PPIC Payment Reminder Engine (Legacy Apps Script)",
    summary: "The original Apps Script that automated payment reminders, later ported into the wholesale dashboard.",
    client: "PT Infashion",
    highlights: [
      { value: "8", label: "reminder stages" },
    ],
    description:
      "The legacy Google Apps Script system that automated an 8-stage payment reminder sequence (emails #1–#8) plus per-rep problem lists for a US wholesale account, with hand-rolled classifier, parser, and date extractor over the Gmail API. Fully documented (architecture, system design, PRD, rules) — the source system later modernized into the wholesale dashboard's Python worker.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Google Apps Script", iconName: "FaCode" },
      { name: "Gmail API", iconName: "SiGmail" },
      { name: "Notice #1–#8", iconName: "FaEnvelope" },
      { name: "Design docs", iconName: "FaClipboardCheck" },
    ],
    categories: [WorkCategory.WorkflowAutomation],
    author: "Dzawil Uqul",
    details: [
      {
        title: "The system that earned a port",
        description:
          "Automated the full #1–#8 reminder cycle and Monday/Thursday problem lists from Google Workspace, replacing manual follow-ups — later ported to a Python worker with AI date extraction, verified scenario-by-scenario against the original.",
        images: [],
      },
    ],
    footerText: "An 8-stage reminder sequence, fully documented — the legacy system that earned a modern port.",
  },
  {
    slug: "store-finder",
    title: "Knitwear Store Finder Pipeline",
    summary: "Finds knitwear retailers and B2B stores using fixed rules first, with an LLM only as a second opinion.",
    client: "PT Infashion",
    description:
      "A rules-first store discovery pipeline (discover → classify → scrape) for knitwear retail and B2B stores, using an LLM only as a second opinion over deterministic rules. Paired with the ethical store scraper as the company's market-research strategy.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Rules-first classification", iconName: "FaSearch" },
      { name: "LLM second opinion", iconName: "FaBrain" },
      { name: "Store discovery", iconName: "FaGlobe" },
    ],
    categories: [WorkCategory.Scraping],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Rules first, LLM second",
        description:
          "Deterministic rules decide classification and the LLM is consulted only as a second opinion — the same polite, evidence-only stance as the store scraper.",
        images: [],
      },
    ],
    footerText: "Discover → classify → scrape, with rules deciding and AI only second-guessing.",
  },
  {
    slug: "color-grouping",
    title: "Sweater Color Grouping Tool",
    summary: "Extracts dominant colors from sweater photos and groups them, so every sweater gets one standard color name.",
    client: "PT Infashion",
    description:
      "A Python tool that extracts dominant colors from sweater product photos and clusters them hierarchically, standardizing color naming across F27 production workbooks (v2–v6). Includes a hand-rolled OOXML parser that reads the Excel workbooks directly, without heavy spreadsheet dependencies.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Dominant color extraction", iconName: "FaCubes" },
      { name: "Hierarchical clustering", iconName: "FaLayerGroup" },
      { name: "OOXML parser", iconName: "FaFileExcel" },
    ],
    categories: [WorkCategory.DataScience, WorkCategory.DataEngineering],
    author: "Dzawil Uqul",
    details: [
      {
        title: "One canonical color name",
        description:
          "Dominant colors extracted from product photos and clustered hierarchically give every sweater a single canonical color name across production workbooks.",
        images: [],
      },
      {
        title: "No heavy dependencies",
        description:
          "A manual OOXML parser reads the Excel workbooks directly — the tool stays light enough to run anywhere the production team works.",
        images: [],
      },
    ],
    footerText: "Dominant colors out of product photos — clustering that ends color-name chaos.",
  },
  {
    slug: "knitwear-scraper",
    title: "Knitwear Multi-Store Scraper",
    summary: "Collects market data from many knitwear stores, with one small plugin per store.",
    client: "PT Infashion",
    description:
      "A multi-store scraper with a plugin extractor architecture for knitwear market research — each target store gets its own extractor plugin, so new sites are added without touching the core pipeline.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Plugin extractors", iconName: "FaCubes" },
      { name: "Multi-store", iconName: "FaGlobe" },
    ],
    categories: [WorkCategory.Scraping],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Plugin architecture",
        description:
          "Per-store extractor plugins keep the core pipeline untouched when new targets are added — the third leg of the market-research trio with the store finder and the ethical scraper.",
        images: [],
      },
    ],
    footerText: "One scraper core, per-store plugins — market research without code rewrites.",
  },
  {
    slug: "you-may-also-like",
    title: "You May Also Like — Recommendation Engine",
    summary: "A recommendation engine for the wholesale catalog, designed before it is coded.",
    client: "PT Infashion",
    highlights: [
      { value: "1 of 8", label: "phases finished" },
    ],
    description:
      "A 'You May Also Like' recommendation engine for the wholesale catalog, designed architecture-first: data contracts and the scoring approach were defined and documented before implementation (phase 1 of 8).",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Recommendation engine", iconName: "FaCubes" },
      { name: "Scoring", iconName: "FaChartLine" },
      { name: "Data contracts", iconName: "FaClipboardCheck" },
    ],
    categories: [WorkCategory.DataScience],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Architecture before implementation",
        description:
          "Phase 1 of 8: the data contracts and scoring approach were specified and documented before any recommendation code was written.",
        images: [],
      },
    ],
    footerText: "Architecture first — data contracts and scoring designed before implementation.",
  },
  {
    slug: "slow-seller-automation",
    title: "Slow Seller Decision Engine",
    summary: "Flags slow-moving stock for action. Ported from TypeScript to Python with byte-identical output.",
    client: "PT Infashion",
    description:
      "A standalone decision engine that flags slow-moving inventory for action, later ported from TypeScript to Python into the data platform with byte-identical JSON snapshots (JSON stored as TEXT, not JSONB). The port proves the platform's single TS↔Python contract — same decisions, same bytes, new home.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "TypeScript", iconName: "SiTypescript" },
      { name: "Python", iconName: "SiPython" },
      { name: "Decision engine", iconName: "FaCubes" },
    ],
    categories: [WorkCategory.WorkflowAutomation],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Byte-identical port",
        description:
          "Ported from TypeScript to Python with byte-identical JSON snapshots — JSON stored as TEXT rather than JSONB to preserve exact serialization — and now lives inside the data platform.",
        images: [],
      },
    ],
    footerText: "Same decisions, same bytes — a decision engine that moved house without changing a thing.",
  },
  {
    slug: "spec-driven-todo",
    title: "Spec-Driven To-Do List App",
    summary: "A small to-do app that demonstrates writing acceptance tests before any code.",
    description:
      "A to-do list application (React 18 + FastAPI + PostgreSQL 16) built as a showcase of spec-driven development: test-based acceptance criteria in ACCEPTANCE.md define 'done' before implementation starts. A deliberately simple domain used to demonstrate a repeatable engineering process.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "React", iconName: "SiReact" },
      { name: "FastAPI", iconName: "SiFastapi" },
      { name: "PostgreSQL", iconName: "SiPostgresql" },
      { name: "Docker", iconName: "SiDocker" },
      { name: "TypeScript", iconName: "SiTypescript" },
    ],
    categories: [WorkCategory.FullStack],
    isLive: true,
    author: "Dzawil Uqul",
    details: [
      {
        title: "Specs before code",
        description:
          "ACCEPTANCE.md holds test-based acceptance criteria written before implementation — a small app that proves a repeatable spec-driven workflow.",
        images: [],
      },
    ],
    footerText: "A simple app with a serious process — specs first, tests as the definition of done.",
  },
  // ── Computer Vision ──
  {
    slug: "facial-recognition-attendance",
    title: "Facial Recognition Attendance & Duration Tracking System",
    summary: "Recognizes employees on a Jetson Nano, logs their attendance and tracks presence through the working day.",
    client: "Universitas Dian Nuswantoro",
    description:
      "A computer vision-based attendance system deployed on a Jetson Nano platform. The facial recognition model automates employee check-in and attendance logging, while a duration tracking feature continuously monitors employee presence throughout working hours. I developed the frontend web application, consuming REST APIs to display live attendance status and work duration data.",
    // facial_recognition1.png is left out: it shows two people with their full names.
    primaryImage: "/assets/work/comvis/facial_recognition3.jpg",
    galleryImages: [
      "/assets/work/comvis/facial_recognition3.jpg",
      "/assets/work/comvis/facial_recognition2.png",
    ],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "OpenCV", iconName: "SiOpencv" },
      { name: "ONNX", iconName: "SiOnnx" },
      { name: "CUDA", iconName: "SiNvidia" },
      { name: "React", iconName: "SiReact" },
      { name: "Next.js", iconName: "SiNextdotjs" },
      { name: "FastAPI", iconName: "SiFastapi" },
    ],
    categories: [WorkCategory.ComputerVision],
    link: "https://histori-indoor-duration.natagw.my.id",
    github: "https://github.com/DzawilUqul/person_detection",
    author: "Dzawil Uqul",
    details: [
      {
        title: "Live deployment",
        description:
          "Deployed end-to-end on a Jetson Nano edge device, with a React/Next.js frontend consuming REST APIs for live presence and duration reporting.",
        images: [],
      },
    ],
    footerText:
      "A real production system — from ONNX model inference on edge hardware to a live web dashboard.",
  },
  {
    slug: "elderly-fall-detection",
    title: "Elderly Fall Detection System",
    summary: "Detects when an elderly person falls by watching for sudden changes in body position on video.",
    description:
      "A computer vision system that detects falls in elderly individuals. A Kalman Filter enhances the stability and accuracy of object tracking, while background subtraction isolates moving figures and rapid changes in the tracked bounding box's position and aspect ratio identify a fall event.",
    primaryImage: "/assets/journey/education/ugm/fallDetection1.png",
    galleryImages: [
      "/assets/journey/education/ugm/fallDetection1.png",
      "/assets/journey/education/ugm/fallDetection2.png",
      "/assets/journey/education/ugm/fallDetection3.png",
    ],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "OpenCV", iconName: "SiOpencv" },
    ],
    categories: [WorkCategory.ComputerVision],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Approach",
        description:
          "Background subtraction isolates moving figures; a Kalman Filter smooths tracking noise and rapid bounding-box changes flag fall events — a more stable detection for safety monitoring.",
        images: [],
      },
    ],
  },
  {
    slug: "human-head-detection-hog-svm",
    title: "Human Head Detection using HOG & SVM",
    summary: "Finds and locates human heads in images using HOG features and an SVM classifier.",
    description:
      "A computer vision model that accurately detects and localizes human heads within digital images. Implements Histogram of Oriented Gradients (HOG) for feature extraction with an SVM classifier, a sliding window for image scanning, and Non-Maximum Suppression (NMS) to eliminate redundant bounding boxes.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "OpenCV", iconName: "SiOpencv" },
    ],
    categories: [WorkCategory.ComputerVision],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Pipeline",
        description:
          "HOG feature extraction → SVM classification → sliding window scanning → Non-Maximum Suppression for clean, optimized detections.",
        images: [],
      },
    ],
  },

  // ── NLP ──
  {
    slug: "dewakipas-sentiment-analysis",
    title: "Dewakipas Sentiment Analysis via Hybrid Ensemble Model",
    summary: "Measures Indonesian public sentiment around a viral chess match with an ensemble of three models.",
    highlights: [
      { value: "92.02%", label: "highest accuracy" },
      { value: "3", label: "models in the ensemble" },
    ],
    description:
      "An Indonesian NLP system that evaluates public sentiment around a trending chess match video. The pipeline covers data scraping, text cleaning, slang normalization, stopword removal, and Sastrawi stemming; sentiment labels are auto-generated with a lexicon-based approach, followed by data balancing. The final architecture uses a Soft Voting Hybrid Ensemble combining Random Forest, Bidirectional LSTM, and Bidirectional GRU, reaching a maximum accuracy of 92.02%.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Sastrawi", iconName: "FaCode" },
      { name: "NLTK", iconName: "FaCode" },
      { name: "scikit-learn", iconName: "SiScikitlearn" },
      { name: "TensorFlow", iconName: "SiTensorflow" },
      { name: "Keras", iconName: "SiKeras" },
      { name: "Pandas", iconName: "SiPandas" },
      { name: "NumPy", iconName: "SiNumpy" },
    ],
    categories: [WorkCategory.NLP],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Architecture",
        description:
          "Soft Voting ensemble across Random Forest, Bi-LSTM, and Bi-GRU delivers a maximum accuracy of 92.02% on Indonesian sentiment data.",
        images: [],
      },
    ],
  },
  {
    slug: "nlp-faq-chatbot",
    title: "NLP-Powered FAQ Chatbot",
    summary: "Matches questions to the closest FAQ answer by meaning, and hands unclear ones to human support.",
    description:
      "A lightweight semantic-search CLI bot built with Python and HuggingFace Sentence Transformers. Uses the paraphrase-multilingual-MiniLM-L12-v2 model to convert text into robust 384-dimensional dense vectors and cosine similarity to map queries to the closest predefined FAQ, gracefully routing unconfident or out-of-scope queries to human support.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Hugging Face", iconName: "SiHuggingface" },
    ],
    categories: [WorkCategory.NLP],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Semantic search",
        description:
          "MiniLM multilingual embeddings + cosine similarity route questions to the best FAQ; low-confidence queries are escalated to human support.",
        images: [],
      },
    ],
  },

  // ── Data Science ──
  {
    slug: "co2-emissions-forecasting-china",
    title: "Predictive Modeling of CO2 Emissions in China's Provinces",
    summary: "Explains what drives CO2 emissions in China's provinces and forecasts where they are heading.",
    description:
      "Analyzed historical socio-economic data across China's provinces to identify key drivers of carbon dioxide emissions such as GDP and industrial structure. A dual-model approach leverages a Gradient Boosting Regressor for factor impact analysis and an ARIMA time series model to forecast provincial emission trends.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "scikit-learn", iconName: "SiScikitlearn" },
      { name: "Pandas", iconName: "SiPandas" },
      { name: "Google Colab", iconName: "SiGooglecolab" },
      { name: "Streamlit", iconName: "SiStreamlit" },
    ],
    categories: [WorkCategory.DataScience],
    github: "https://github.com/DzawilUqul/CO2-Emissions-Estimation",
    author: "Dzawil Uqul",
    details: [
      {
        title: "Dual-model approach",
        description:
          "Gradient Boosting regression explains emission drivers, while ARIMA forecasts provincial trends over time.",
        images: [],
      },
    ],
  },
  {
    slug: "ai-data-optimization-business-analytics",
    title: "AI Data Optimization & Business Analytics",
    summary: "Adds generated genres, descriptions and player modes to raw game data, then finds growth levers with SQL.",
    description:
      "Designed an AI Data Enhancement Pipeline that enriches game data via the Google AI Studio API — processing raw CSV datasets through a Python script to automatically generate game genres, concise descriptions, and player modes. Also extracted actionable product performance and revenue-growth levers from operational datasets using advanced SQL analytics: weekly active streamers, premium churn rates, and high-intent user niches.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "SQL", iconName: "SiPostgresql" },
      { name: "Python", iconName: "SiPython" },
      { name: "Pandas", iconName: "SiPandas" },
      { name: "Google AI Studio", iconName: "SiGoogle" },
    ],
    categories: [WorkCategory.DataScience],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Pipeline",
        description:
          "Raw CSVs → Google AI Studio enrichment → auto-generated genres, descriptions, and player modes; SQL analytics surface growth levers.",
        images: [],
      },
    ],
  },
  {
    slug: "heart-failure-mortality-prediction",
    title: "Heart Failure Mortality Prediction",
    summary: "Predicts heart failure mortality from 12 clinical features, from raw data to tuned classifier.",
    highlights: [
      { value: "12", label: "clinical features" },
    ],
    description:
      "A machine learning classification model for early detection and prediction of heart failure mortality using a dataset of 12 clinical features. Executed the full pipeline — data gathering, exploratory data analysis, cleaning, and feature engineering — applied SMOTE to balance the target class, and optimized classification models for reliable predictive performance.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Pandas", iconName: "SiPandas" },
    ],
    categories: [WorkCategory.DataScience],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Pipeline",
        description:
          "EDA → cleaning → feature engineering → SMOTE balancing → tuned classifiers for reliable mortality prediction.",
        images: [],
      },
    ],
  },
  {
    slug: "market-basket-analysis",
    title: "Product Layout Analysis Using Market Basket Analysis",
    summary: "Recommends a better store layout from past sales, using the Apriori algorithm.",
    highlights: [
      { value: "4,768", label: "transactions analyzed" },
    ],
    description:
      "Analyzed customer purchasing patterns at a retail store to determine an effective product layout using Market Basket Analysis with the Apriori algorithm over 4,768 sales transactions. Generated association rules that formed a new product placement strategy, and deployed a GUI application (Tkinter) to visualize the results and the recommended layout.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "Pandas", iconName: "SiPandas" },
      { name: "Google Colab", iconName: "SiGooglecolab" },
    ],
    categories: [WorkCategory.DataScience],
    author: "Dzawil Uqul",
    details: [
      {
        title: "Apriori at work",
        description:
          "Association rules mined from 4,768 transactions drive a new product placement strategy, visualized in a Tkinter GUI.",
        images: [],
      },
    ],
  },

  // ── AI & Automation ──
  {
    slug: "n8n-instagram-post-automation",
    title: "n8n Instagram Post Automation",
    summary: "Researches news, writes captions, makes graphics and publishes to Instagram without manual steps.",
    highlights: [
      { value: "3", label: "agents: research, writing, QA" },
    ],
    description:
      "An end-to-end AI social media manager orchestrating agents, REST APIs, and automated scheduling to independently research news, generate graphics, and publish 100% autonomously. A multi-agent architecture combines a Research Agent for factual data extraction via Gemini, a Content Writer Agent for captions and prompts, and a QA Editor Agent that evaluates options and eliminates AI hallucinations.",
    primaryImage: "",
    galleryImages: [],
    technologies: [
      { name: "n8n", iconName: "SiN8N" },
      { name: "Google Gemini", iconName: "SiGoogle" },
      { name: "JavaScript", iconName: "SiJavascript" },
    ],
    categories: [WorkCategory.AIDev],
    github: "https://github.com/DzawilUqul/n8n-ig-post-generator",
    author: "Dzawil Uqul",
    details: [
      {
        title: "Multi-agent architecture",
        description:
          "Research → content writing → QA editing agents; native HTTP REST nodes trigger Cloudflare Flux for graphics, and webhooks send instant Gmail alerts.",
        images: [],
      },
    ],
  },
];
