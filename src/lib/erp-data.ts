import { Banknote, BriefcaseBusiness, Building2, Factory, FileSpreadsheet, Globe, Hammer, Headset, Home, Layers3, Package2, ReceiptText, Settings2, ShieldCheck, ShoppingCart, Store, Truck, UserRoundCog, Users, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { toSlug } from "@/lib/utils";

export type ModuleDefinition = {
  title: string;
  module: string;
  icon: LucideIcon;
  accent: string;
  summary: string;
  description: string;
  metrics: { label: string; value: string; delta: string }[];
  features: string[];
  actions: string[];
  queue: { name: string; count: string; tone: string }[];
  records: { id: string; name: string; stage: string; owner: string; amount: string }[];
  reports: { title: string; cadence: string; status: string }[];
  documents: { title: string; subtitle: string; updatedAt: string }[];
  notice?: string;
  blocks: WorkspaceBlock[];
};

export type WorkspaceBlock = {
  type: "notice" | "header" | "shortcut" | "chart" | "number_card" | "card" | "onboarding" | "paragraph";
  label: string;
  meta?: string;
};

export type ModuleEntity = {
  slug: string;
  label: string;
  kind: "shortcut" | "card";
};

export type ModuleReport = {
  slug: string;
  title: string;
  source: string;
  cadence: string;
  status: string;
};

export type ModuleFormField = {
  name: string;
  label: string;
  type: "text" | "select" | "date" | "textarea" | "number";
  placeholder: string;
};

export type EntityColumn = {
  key: string;
  label: string;
};

export type EntityRecord = {
  id: string;
  title: string;
  status: string;
  owner: string;
  stage: string;
  amount: string;
  reference: string;
  fields?: { label: string; value: string }[];
  timeline?: string[];
  collaborators?: string[];
};

export type ModuleEntityDefinition = ModuleEntity & {
  description: string;
  columns: EntityColumn[];
  fields: ModuleFormField[];
  rows: EntityRecord[];
};

export const companyProfile = {
  name: "SRV Electricals",
  environment: "ERP Workspace Replica",
  user: "SRV Admin",
  role: "System Manager",
};

const baseModules: Omit<ModuleDefinition, "queue" | "records" | "reports" | "documents" | "notice" | "blocks">[] = [
  {
    title: "Home",
    module: "Setup",
    icon: Home,
    accent: "from-amber-400 via-orange-500 to-rose-500",
    summary: "Central activity hub for daily ERP operations.",
    description: "Home combines shortcuts, activity, approvals, KPIs, reminders, and smart entry points across the ERP workflow.",
    metrics: [
      { label: "Open Tasks", value: "24", delta: "+6 today" },
      { label: "Pending Approvals", value: "08", delta: "2 urgent" },
      { label: "Collections", value: "3.2L", delta: "+12.4%" },
    ],
    features: ["Quick access", "Activity timeline", "Approval inbox", "Saved reports"],
    actions: ["Create record", "Review approvals", "Open reports", "Resume drafts"],
  },
  {
    title: "Assets",
    module: "Assets",
    icon: Building2,
    accent: "from-cyan-400 via-sky-500 to-blue-600",
    summary: "Lifecycle and depreciation visibility for business assets.",
    description: "Track asset categories, capitalization, depreciation schedules, maintenance history, movement logs, and repair actions.",
    metrics: [
      { label: "Active Assets", value: "312", delta: "+14 this month" },
      { label: "Repairs Due", value: "19", delta: "5 overdue" },
      { label: "Book Value", value: "48.6L", delta: "-2.1%" },
    ],
    features: ["Asset register", "Depreciation", "Repairs", "Movement tracking"],
    actions: ["Add asset", "Schedule repair", "View depreciation", "Transfer asset"],
  },
  {
    title: "Build",
    module: "Core",
    icon: Hammer,
    accent: "from-fuchsia-500 via-pink-500 to-rose-500",
    summary: "Customization center for extending ERP behavior.",
    description: "Manage custom fields, workflows, client scripts, server scripts, print formats, page builders, and automation rules.",
    metrics: [
      { label: "Custom Forms", value: "43", delta: "+4 updated" },
      { label: "Active Scripts", value: "18", delta: "3 drafts" },
      { label: "Workflows", value: "12", delta: "all synced" },
    ],
    features: ["Workflow builder", "Script manager", "Print formats", "DocType tools"],
    actions: ["Edit workflow", "Create script", "Manage formats", "Inspect permissions"],
  },
  {
    title: "Buying",
    module: "Buying",
    icon: ShoppingCart,
    accent: "from-emerald-400 via-green-500 to-lime-500",
    summary: "Supplier and procurement workflows from RFQ to invoice.",
    description: "Handle supplier setup, requests for quotation, purchase orders, receipts, invoices, landed cost, and price controls.",
    metrics: [
      { label: "Open POs", value: "57", delta: "+11 this week" },
      { label: "Suppliers", value: "146", delta: "9 preferred" },
      { label: "Spend", value: "8.4L", delta: "+7.6%" },
    ],
    features: ["RFQs", "Purchase orders", "Receipts", "Supplier management"],
    actions: ["Create PO", "Compare supplier quotes", "Book receipt", "Approve invoice"],
  },
  {
    title: "CRM",
    module: "CRM",
    icon: BriefcaseBusiness,
    accent: "from-violet-500 via-purple-500 to-indigo-500",
    summary: "Lead, opportunity, and pipeline management workspace.",
    description: "Capture leads, score prospects, manage follow-ups, track opportunities, and monitor sales stages from one workspace.",
    metrics: [
      { label: "Leads", value: "128", delta: "+15 new" },
      { label: "Qualified", value: "41", delta: "+8.3%" },
      { label: "Pipeline", value: "12.7L", delta: "strong" },
    ],
    features: ["Lead inbox", "Opportunities", "Activities", "Campaign attribution"],
    actions: ["Add lead", "Log follow-up", "Advance deal", "View campaign impact"],
  },
  {
    title: "ERPNext Settings",
    module: "Setup",
    icon: Settings2,
    accent: "from-slate-500 via-zinc-600 to-neutral-700",
    summary: "Master configuration for finance, stock, users, and policies.",
    description: "Configure company defaults, numbering, currencies, tax settings, document controls, notifications, and ERP-wide preferences.",
    metrics: [
      { label: "Policies", value: "36", delta: "stable" },
      { label: "Defaults", value: "58", delta: "audited" },
      { label: "Alerts", value: "07", delta: "needs review" },
    ],
    features: ["System defaults", "Numbering", "Policies", "Notification controls"],
    actions: ["Edit defaults", "Manage series", "Update company", "Review settings"],
  },
  {
    title: "Financial Reports",
    module: "Accounts",
    icon: FileSpreadsheet,
    accent: "from-blue-500 via-indigo-500 to-purple-500",
    summary: "High-level finance reporting and decision support.",
    description: "Surface balance sheet, profit and loss, cash flow, receivable summaries, payable summaries, and custom board views.",
    metrics: [
      { label: "P&L", value: "5.8L", delta: "+10.2%" },
      { label: "Receivables", value: "2.1L", delta: "aging watch" },
      { label: "Payables", value: "1.4L", delta: "within range" },
    ],
    features: ["Balance Sheet", "P&L", "Cash Flow", "Aging reports"],
    actions: ["Run P&L", "Compare periods", "Export workbook", "Pin chart"],
  },
  {
    title: "GST India",
    module: "GST India",
    icon: ReceiptText,
    accent: "from-orange-400 via-amber-500 to-yellow-500",
    summary: "Localization workspace for Indian GST compliance tasks.",
    description: "Organize GST returns, inward supply checks, reconciliation, tax ledgers, e-invoice support, and regional reporting tasks.",
    metrics: [
      { label: "GST Entries", value: "684", delta: "current period" },
      { label: "Mismatches", value: "13", delta: "2 critical" },
      { label: "Filings", value: "04", delta: "1 due soon" },
    ],
    features: ["GSTR views", "Reconciliation", "Tax summaries", "Compliance alerts"],
    actions: ["Open GSTR-1", "Review mismatches", "Check inward supply", "Export filing pack"],
  },
  {
    title: "Integrations",
    module: "Integrations",
    icon: Layers3,
    accent: "from-sky-400 via-cyan-500 to-teal-500",
    summary: "Connections between ERP and external channels or services.",
    description: "Configure payment gateways, webhooks, OAuth clients, email providers, marketplace apps, and communication bridges.",
    metrics: [
      { label: "Connected Apps", value: "11", delta: "2 pending" },
      { label: "Webhooks", value: "22", delta: "+3 synced" },
      { label: "API Logs", value: "941", delta: "healthy" },
    ],
    features: ["Webhooks", "OAuth", "Payment gateways", "External apps"],
    actions: ["Add integration", "Inspect logs", "Rotate keys", "Manage webhooks"],
  },
  {
    title: "Invoicing",
    module: "Accounts",
    icon: Banknote,
    accent: "from-rose-500 via-pink-500 to-orange-500",
    summary: "Customer billing, taxes, and collections workspace.",
    description: "Create sales invoices, payment entries, POS sessions, discount rules, and receivable follow-up workflows with rich summaries.",
    metrics: [
      { label: "Draft Invoices", value: "29", delta: "+5 awaiting approval" },
      { label: "Collected", value: "6.7L", delta: "+18.1%" },
      { label: "Overdue", value: "74K", delta: "-9.4%" },
    ],
    features: ["Sales invoices", "Payment entry", "POS", "Discount rules"],
    actions: ["Create invoice", "Record payment", "Open POS", "Track overdue"],
  },
  {
    title: "Manufacturing",
    module: "Manufacturing",
    icon: Factory,
    accent: "from-blue-400 via-cyan-500 to-emerald-500",
    summary: "Production planning and shop-floor execution workspace.",
    description: "Manage BOMs, work orders, routing, job cards, production plans, plant floor status, and capacity-driven manufacturing flows.",
    metrics: [
      { label: "Work Orders", value: "63", delta: "17 active" },
      { label: "BOMs", value: "94", delta: "+6 revised" },
      { label: "Output", value: "81%", delta: "+4.8%" },
    ],
    features: ["BOMs", "Work orders", "Job cards", "Plant floor"],
    actions: ["Create work order", "Update BOM", "Open plant floor", "View capacity"],
  },
  {
    title: "Projects",
    module: "Projects",
    icon: Wrench,
    accent: "from-indigo-500 via-blue-600 to-cyan-500",
    summary: "Project tracking with tasks, milestones, and timesheets.",
    description: "Coordinate project templates, execution plans, task boards, milestone check-ins, timesheets, and status reporting.",
    metrics: [
      { label: "Projects", value: "16", delta: "5 active" },
      { label: "Tasks", value: "186", delta: "31 due soon" },
      { label: "Hours", value: "412", delta: "+22 logged" },
    ],
    features: ["Tasks", "Milestones", "Timesheets", "Progress boards"],
    actions: ["Create project", "Assign task", "Log time", "Review milestone"],
  },
  {
    title: "Quality",
    module: "Quality Management",
    icon: ShieldCheck,
    accent: "from-lime-400 via-green-500 to-emerald-600",
    summary: "Inspections, reviews, and continuous improvement tracking.",
    description: "Monitor inspection templates, feedback loops, non-conformance, corrective actions, and review cycles across operations.",
    metrics: [
      { label: "Inspections", value: "72", delta: "11 open" },
      { label: "Non-Conformance", value: "09", delta: "3 escalated" },
      { label: "Pass Rate", value: "96%", delta: "+1.9%" },
    ],
    features: ["Inspection templates", "Quality reviews", "Actions", "Feedback"],
    actions: ["Start inspection", "Review NC", "Launch action", "Track pass rate"],
  },
  {
    title: "Selling",
    module: "Selling",
    icon: Store,
    accent: "from-red-400 via-rose-500 to-pink-600",
    summary: "Customer-facing sales execution from quotation to delivery.",
    description: "Cover quotations, sales orders, pricing rules, territory controls, packing slips, delivery scheduling, and customer records.",
    metrics: [
      { label: "Quotes", value: "51", delta: "+7 this week" },
      { label: "Orders", value: "88", delta: "23 processing" },
      { label: "Revenue", value: "9.9L", delta: "+14.6%" },
    ],
    features: ["Quotations", "Sales orders", "Pricing", "Delivery planning"],
    actions: ["New quote", "Convert order", "Check pricing", "Open customer"],
  },
  {
    title: "Stock",
    module: "Stock",
    icon: Package2,
    accent: "from-teal-400 via-emerald-500 to-green-600",
    summary: "Inventory movement, valuation, and warehouse operations.",
    description: "Track item masters, warehouses, stock entries, serial numbers, reconciliation, batch handling, and pick-list workflows.",
    metrics: [
      { label: "Items", value: "1,284", delta: "98 low stock" },
      { label: "Warehouses", value: "09", delta: "all active" },
      { label: "Movements", value: "233", delta: "+17 today" },
    ],
    features: ["Item master", "Warehouses", "Serials & batch", "Reconciliation"],
    actions: ["Create stock entry", "Reconcile stock", "View warehouse", "Track serials"],
  },
  {
    title: "Subcontracting",
    module: "Subcontracting",
    icon: Truck,
    accent: "from-sky-500 via-blue-500 to-indigo-600",
    summary: "External production and material handoff workflows.",
    description: "Coordinate subcontracting orders, BOM mapping, inward receipts, supplier-linked production, and material movement visibility.",
    metrics: [
      { label: "Orders", value: "22", delta: "7 active" },
      { label: "Material Sent", value: "1.8L", delta: "in progress" },
      { label: "Receipts", value: "13", delta: "4 awaiting QC" },
    ],
    features: ["Subcontracting orders", "Inward receipts", "BOM mapping", "Material issue"],
    actions: ["Issue materials", "Create order", "Book receipt", "Review supplier output"],
  },
  {
    title: "Support",
    module: "Support",
    icon: Headset,
    accent: "from-violet-400 via-indigo-500 to-blue-600",
    summary: "Customer service and issue resolution center.",
    description: "Manage issues, priorities, SLAs, support team workload, incoming requests, and service analytics in one interface.",
    metrics: [
      { label: "Open Tickets", value: "37", delta: "6 high priority" },
      { label: "SLA Breach Risk", value: "04", delta: "watch list" },
      { label: "Resolved", value: "118", delta: "+13 this week" },
    ],
    features: ["Issue desk", "Priority queues", "SLAs", "Support analytics"],
    actions: ["Create issue", "Assign owner", "Review SLA", "Close resolved"],
  },
  {
    title: "Users",
    module: "Core",
    icon: Users,
    accent: "from-zinc-400 via-slate-500 to-gray-700",
    summary: "Users, roles, access, and collaboration controls.",
    description: "Oversee users, roles, permission profiles, teams, invitations, assignments, and visibility policies across the ERP.",
    metrics: [
      { label: "Users", value: "42", delta: "+3 invited" },
      { label: "Roles", value: "17", delta: "stable" },
      { label: "Pending Access", value: "05", delta: "needs approval" },
    ],
    features: ["User directory", "Roles", "Permissions", "Invitations"],
    actions: ["Invite user", "Edit role", "Review access", "Assign workspace"],
  },
  {
    title: "Website",
    module: "Website",
    icon: Globe,
    accent: "from-emerald-400 via-teal-500 to-cyan-600",
    summary: "Public-facing content and web experience management.",
    description: "Maintain pages, themes, routes, forms, blog/web content, and website-side engagement settings within the ERP ecosystem.",
    metrics: [
      { label: "Pages", value: "26", delta: "+2 drafts" },
      { label: "Forms", value: "07", delta: "3 active" },
      { label: "Themes", value: "04", delta: "1 primary" },
    ],
    features: ["Web pages", "Routes", "Themes", "Web forms"],
    actions: ["Create page", "Edit theme", "Manage routes", "Publish form"],
  },
  {
    title: "Welcome Workspace",
    module: "Core",
    icon: UserRoundCog,
    accent: "from-amber-300 via-yellow-500 to-orange-600",
    summary: "Onboarding and guided discovery area for the ERP.",
    description: "Use welcome workspace patterns for setup walkthroughs, starter actions, guided tours, and role-based first-use experiences.",
    metrics: [
      { label: "Checkpoints", value: "12", delta: "8 done" },
      { label: "Guides", value: "05", delta: "all available" },
      { label: "Tips", value: "18", delta: "fresh content" },
    ],
    features: ["Onboarding", "Checklists", "Guides", "Starter actions"],
    actions: ["Resume onboarding", "Open guide", "Complete setup", "Share workspace"],
  },
];

function createQueue(title: string) {
  return [
    { name: `${title} Queue`, count: "12", tone: "bg-sky-50 text-sky-700" },
    { name: "Awaiting Approval", count: "07", tone: "bg-amber-50 text-amber-700" },
    { name: "Needs Review", count: "03", tone: "bg-rose-50 text-rose-700" },
  ];
}

function createRecords(title: string, actions: string[]) {
  return actions.slice(0, 4).map((action, index) => ({
    id: `${title.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(3, "0")}`,
    name: action,
    stage: index % 2 === 0 ? "In Progress" : "Queued",
    owner: index % 2 === 0 ? "SRV Admin" : "Ops Team",
    amount: index % 2 === 0 ? "1.2L" : "84K",
  }));
}

function createReports(title: string, features: string[]) {
  return features.slice(0, 3).map((feature, index) => ({
    title: `${title} ${feature}`,
    cadence: index === 0 ? "Daily" : index === 1 ? "Weekly" : "Monthly",
    status: index === 2 ? "Pinned" : "Live",
  }));
}

function createDocuments(title: string, features: string[]) {
  return features.slice(0, 3).map((feature, index) => ({
    title: `${feature} Template`,
    subtitle: `${title} workspace document`,
    updatedAt: index === 0 ? "10m ago" : index === 1 ? "Today" : "Yesterday",
  }));
}

const workspaceBlocks: Record<string, WorkspaceBlock[]> = {
  home: [
    { type: "onboarding", label: "Home onboarding" },
    { type: "header", label: "Your Shortcuts" },
    { type: "shortcut", label: "Item" },
    { type: "shortcut", label: "Customer" },
    { type: "shortcut", label: "Supplier" },
    { type: "shortcut", label: "Sales Invoice" },
    { type: "shortcut", label: "Leaderboard" },
    { type: "header", label: "Reports & Masters" },
    { type: "card", label: "Accounting" },
    { type: "card", label: "Stock" },
    { type: "card", label: "CRM" },
    { type: "card", label: "Data Import and Settings" },
  ],
  assets: [
    { type: "chart", label: "Asset Value Analytics", meta: "Fixed Asset Register" },
    { type: "header", label: "Reports & Masters" },
    { type: "card", label: "Assets" },
    { type: "card", label: "Maintenance" },
    { type: "card", label: "Reports" },
  ],
  build: [
    { type: "shortcut", label: "DocType" },
    { type: "shortcut", label: "Module Def" },
    { type: "card", label: "Views" },
    { type: "card", label: "Customization" },
    { type: "card", label: "Scripting" },
    { type: "card", label: "Modules" },
    { type: "card", label: "Packages" },
    { type: "card", label: "System Logs" },
  ],
  buying: [
    { type: "chart", label: "Purchase Order Trends", meta: "Purchase Order Trends" },
    { type: "number_card", label: "Purchase Orders Count" },
    { type: "number_card", label: "Total Purchase Amount" },
    { type: "number_card", label: "Average Order Values" },
    { type: "header", label: "Reports & Masters" },
    { type: "card", label: "Buying" },
    { type: "card", label: "Items & Pricing" },
    { type: "card", label: "Settings" },
    { type: "card", label: "Supplier" },
    { type: "card", label: "Supplier Scorecard" },
    { type: "card", label: "Key Reports" },
    { type: "card", label: "Other Reports" },
    { type: "card", label: "Regional" },
  ],
  crm: [
    { type: "notice", label: "This module is marked for deprecation in the target ERP and points users toward Frappe CRM." },
    { type: "chart", label: "Won Opportunities", meta: "Opportunity count" },
    { type: "number_card", label: "New Lead (Last 1 Month)" },
    { type: "number_card", label: "New Opportunity (Last 1 Month)" },
    { type: "number_card", label: "Won Opportunity (Last 1 Month)" },
  ],
  "erpnext-settings": [
    { type: "header", label: "Your Shortcuts" },
    { type: "shortcut", label: "System Settings" },
    { type: "shortcut", label: "Accounts Settings" },
    { type: "shortcut", label: "Stock Settings" },
    { type: "shortcut", label: "Selling Settings" },
    { type: "shortcut", label: "Buying Settings" },
    { type: "shortcut", label: "Global Defaults" },
    { type: "shortcut", label: "Print Settings" },
  ],
  "financial-reports": [
    { type: "chart", label: "Profit and Loss", meta: "Profit and Loss Statement" },
    { type: "card", label: "Financial Statements" },
    { type: "card", label: "Ledgers" },
    { type: "card", label: "Profitability" },
    { type: "card", label: "Other Reports" },
  ],
  "gst-india": [
    { type: "number_card", label: "Pending e-Waybills" },
    { type: "number_card", label: "Pending e-Invoices" },
    { type: "number_card", label: "Invoice Cancelled, e-Invoice Active" },
    { type: "header", label: "Reports and Masters" },
    { type: "card", label: "Sales and Purchase Reports" },
    { type: "card", label: "Logs" },
    { type: "card", label: "Other GST Reports" },
    { type: "card", label: "New Reports" },
    { type: "card", label: "Masters" },
  ],
  integrations: [
    { type: "shortcut", label: "Google Settings" },
    { type: "shortcut", label: "Webhook" },
    { type: "card", label: "Google Services" },
    { type: "card", label: "Authentication" },
    { type: "card", label: "Settings" },
    { type: "card", label: "Push Notifications" },
  ],
  invoicing: [
    { type: "chart", label: "Profit and Loss", meta: "Profit and Loss Statement" },
    { type: "number_card", label: "Outgoing Bills" },
    { type: "number_card", label: "Incoming Bills" },
    { type: "number_card", label: "Incoming Payment" },
    { type: "number_card", label: "Outgoing Payment" },
    { type: "header", label: "Reports & Masters" },
    { type: "card", label: "Accounting Masters" },
    { type: "card", label: "Payments" },
    { type: "card", label: "Tax Masters" },
    { type: "card", label: "Cost Center and Budgeting" },
    { type: "card", label: "Multi Currency" },
    { type: "card", label: "Banking" },
    { type: "card", label: "Opening and Closing" },
    { type: "card", label: "Subscription Management" },
    { type: "card", label: "Share Management" },
  ],
  manufacturing: [
    { type: "chart", label: "Produced Quantity", meta: "Work Order produced_qty" },
    { type: "number_card", label: "Open Work Orders" },
    { type: "number_card", label: "WIP Work Orders" },
    { type: "number_card", label: "Manufactured Items Value" },
    { type: "header", label: "Reports & Masters" },
    { type: "card", label: "Production" },
    { type: "card", label: "Bill of Materials" },
    { type: "card", label: "Subcontracting" },
    { type: "card", label: "Reports" },
    { type: "card", label: "Tools" },
    { type: "card", label: "Settings" },
  ],
  projects: [
    { type: "chart", label: "Completed Projects", meta: "Project status completed" },
    { type: "number_card", label: "Open Projects" },
    { type: "number_card", label: "Non Completed Tasks" },
    { type: "number_card", label: "Working Hours" },
    { type: "header", label: "Reports & Masters" },
    { type: "card", label: "Projects" },
    { type: "card", label: "Time Tracking" },
    { type: "card", label: "Reports" },
    { type: "card", label: "Settings" },
  ],
  quality: [
    { type: "chart", label: "Quality Inspections", meta: "Quality Inspection count" },
    { type: "header", label: "Reports & Masters" },
    { type: "card", label: "Goal and Procedure" },
    { type: "card", label: "Feedback" },
    { type: "card", label: "Meeting" },
    { type: "card", label: "Review and Action" },
  ],
  selling: [
    { type: "chart", label: "Sales Order Trends", meta: "Sales Order Trends" },
    { type: "number_card", label: "Sales Orders" },
    { type: "number_card", label: "Total Sales Amount" },
    { type: "number_card", label: "Average Order Value" },
    { type: "header", label: "Reports & Masters" },
    { type: "card", label: "Selling" },
    { type: "card", label: "Point of Sale" },
    { type: "card", label: "Items and Pricing" },
    { type: "card", label: "Settings" },
    { type: "card", label: "Key Reports" },
    { type: "card", label: "Other Reports" },
  ],
  stock: [
    { type: "chart", label: "Stock Value by Item Group", meta: "Inventory distribution" },
    { type: "number_card", label: "Total Stock Value" },
    { type: "number_card", label: "Total Warehouses" },
    { type: "number_card", label: "Total Active Items" },
    { type: "header", label: "Masters & Reports" },
    { type: "card", label: "Items Catalogue" },
    { type: "card", label: "Stock Transactions" },
    { type: "card", label: "Stock Reports" },
    { type: "card", label: "Settings" },
    { type: "card", label: "Serial No and Batch" },
    { type: "card", label: "Tools" },
    { type: "card", label: "Key Reports" },
    { type: "card", label: "Other Reports" },
  ],
  subcontracting: [
    { type: "chart", label: "Subcontracting Outward Order", meta: "Subcontracting order flow" },
    { type: "number_card", label: "Subcontracting Outward Order Count" },
    { type: "number_card", label: "Subcontracting Inward Order Count" },
    { type: "number_card", label: "Active Subcontracted Items" },
    { type: "header", label: "Subcontracting Inward and Outward" },
    { type: "card", label: "Subcontracting Inward Order" },
    { type: "card", label: "Subcontracting Outward Order" },
    { type: "card", label: "Reports" },
  ],
  support: [
    { type: "notice", label: "This module is marked for deprecation in the target ERP and points users toward Frappe Helpdesk." },
    { type: "header", label: "Reports & Masters" },
    { type: "card", label: "Issues" },
    { type: "card", label: "Maintenance" },
    { type: "card", label: "Service Level Agreement" },
    { type: "card", label: "Warranty" },
    { type: "card", label: "Settings" },
    { type: "card", label: "Reports" },
  ],
  users: [
    { type: "chart", label: "Login Activity", meta: "User access activity" },
    { type: "number_card", label: "System Users" },
    { type: "number_card", label: "Website Users" },
    { type: "number_card", label: "Failed Login Attempts" },
  ],
  website: [
    { type: "chart", label: "Website Visits", meta: "Website traffic" },
    { type: "number_card", label: "Published Web Pages" },
    { type: "number_card", label: "Published Web Forms" },
    { type: "number_card", label: "Website Themes Available" },
  ],
  "welcome-workspace": [
    { type: "header", label: "Hi," },
    { type: "paragraph", label: "This workspace appears when the user has no assigned workspace access yet and invites them to create one." },
  ],
};

export const modules: ModuleDefinition[] = baseModules.map((item) => ({
  ...item,
  queue: createQueue(item.title),
  records: createRecords(item.title, item.actions),
  reports: createReports(item.title, item.features),
  documents: createDocuments(item.title, item.features),
  notice: workspaceBlocks[toSlug(item.title)]?.find((block) => block.type === "notice")?.label,
  blocks: workspaceBlocks[toSlug(item.title)] ?? [],
}));

export const moduleMap = new Map(modules.map((module) => [toSlug(module.title), module]));

export const quickLinks = [
  "Create Sales Invoice",
  "Generate Purchase Order",
  "Review Stock Ledger",
  "Run Financial Report",
  "Manage Users",
  "Open Quality Review",
];

export const activityFeed = [
  "Sales Invoice draft synced with payment queue.",
  "Three warehouse movements are awaiting confirmation.",
  "GST mismatch alert was generated for current filing cycle.",
  "A manufacturing work order crossed the output threshold.",
  "New user invitation is pending role approval.",
];

function genericFields(entityLabel: string): ModuleFormField[] {
  return [
    {
      name: "title",
      label: `${entityLabel} Name`,
      type: "text",
      placeholder: `Enter ${entityLabel.toLowerCase()} name`,
    },
    {
      name: "owner",
      label: "Owner",
      type: "select",
      placeholder: "Select owner",
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      placeholder: "Select status",
    },
    {
      name: "schedule",
      label: "Schedule Date",
      type: "date",
      placeholder: "Pick a date",
    },
    {
      name: "value",
      label: "Amount / Quantity",
      type: "number",
      placeholder: "0",
    },
    {
      name: "notes",
      label: "Notes",
      type: "textarea",
      placeholder: `Add operational notes for ${entityLabel.toLowerCase()}`,
    },
  ];
}

function genericColumns(): EntityColumn[] {
  return [
    { key: "title", label: "Title" },
    { key: "status", label: "Status" },
    { key: "owner", label: "Owner" },
    { key: "stage", label: "Stage" },
    { key: "amount", label: "Amount" },
  ];
}

function genericRows(entityLabel: string, moduleTitle: string, records: ModuleDefinition["records"]): EntityRecord[] {
  return records.map((record, index) => ({
    id: `${toSlug(entityLabel).slice(0, 3).toUpperCase()}-${String(index + 1).padStart(4, "0")}`,
    title: `${entityLabel} ${index + 1}`,
    status: index % 2 === 0 ? "Submitted" : "Draft",
    owner: record.owner,
    stage: record.stage,
    amount: record.amount,
    reference: record.id,
    fields: [
      { label: "Module", value: moduleTitle },
      { label: "Reference", value: record.id },
      { label: "Owner", value: record.owner },
      { label: "Stage", value: record.stage },
      { label: "Amount", value: record.amount },
      { label: "Status", value: index % 2 === 0 ? "Submitted" : "Draft" },
    ],
    timeline: ["Draft created", "Assigned to operations", "Reviewed by owner", "Waiting for approval"],
    collaborators: [record.owner, "Finance Lead", "Operations Desk"],
  }));
}

const moduleEntityConfigs: Record<string, Omit<ModuleEntityDefinition, "kind">[]> = {
  selling: [
    {
      slug: "quotations",
      label: "Quotations",
      description: "Track customer quotations from draft to order conversion.",
      columns: [
        { key: "title", label: "Quotation" },
        { key: "status", label: "Status" },
        { key: "owner", label: "Sales Owner" },
        { key: "stage", label: "Customer" },
        { key: "amount", label: "Grand Total" },
      ],
      fields: [
        { name: "customer", label: "Customer", type: "text", placeholder: "Select customer" },
        { name: "quotation_to", label: "Quotation To", type: "select", placeholder: "Lead / Customer" },
        { name: "valid_till", label: "Valid Till", type: "date", placeholder: "Select validity" },
        { name: "territory", label: "Territory", type: "text", placeholder: "Enter territory" },
        { name: "grand_total", label: "Grand Total", type: "number", placeholder: "0.00" },
        { name: "terms", label: "Terms", type: "textarea", placeholder: "Enter quotation terms" },
      ],
      rows: [
        {
          id: "QUO-0001",
          title: "QUO-2026-001",
          status: "Submitted",
          owner: "SRV Admin",
          stage: "Aarav Retail",
          amount: "1.48L",
          reference: "Customer-led quote",
          fields: [
            { label: "Customer", value: "Aarav Retail" },
            { label: "Currency", value: "INR" },
            { label: "Valid Till", value: "2026-05-09" },
            { label: "Territory", value: "North India" },
            { label: "Grand Total", value: "1.48L" },
            { label: "Status", value: "Submitted" },
          ],
          timeline: ["Quotation drafted", "Discount approved", "Shared with customer", "Awaiting response"],
          collaborators: ["SRV Admin", "Sales Manager", "Pricing Team"],
        },
        {
          id: "QUO-0002",
          title: "QUO-2026-002",
          status: "Draft",
          owner: "Sales Team",
          stage: "Metro Distributors",
          amount: "82K",
          reference: "Follow-up quotation",
          fields: [
            { label: "Customer", value: "Metro Distributors" },
            { label: "Currency", value: "INR" },
            { label: "Valid Till", value: "2026-05-12" },
            { label: "Territory", value: "Punjab" },
            { label: "Grand Total", value: "82K" },
            { label: "Status", value: "Draft" },
          ],
          timeline: ["Customer requested revision", "Items repriced", "Pending final review"],
          collaborators: ["Sales Team", "SRV Admin", "Accounts Desk"],
        },
      ],
    },
    {
      slug: "sales-orders",
      label: "Sales Orders",
      description: "Operational sales order list with dispatch and fulfillment focus.",
      columns: [
        { key: "title", label: "Sales Order" },
        { key: "status", label: "Status" },
        { key: "owner", label: "Order Owner" },
        { key: "stage", label: "Customer" },
        { key: "amount", label: "Order Value" },
      ],
      fields: [
        { name: "customer", label: "Customer", type: "text", placeholder: "Select customer" },
        { name: "delivery_date", label: "Delivery Date", type: "date", placeholder: "Select delivery date" },
        { name: "po_no", label: "PO Number", type: "text", placeholder: "Enter PO number" },
        { name: "set_warehouse", label: "Set Warehouse", type: "text", placeholder: "Select warehouse" },
        { name: "rounded_total", label: "Rounded Total", type: "number", placeholder: "0.00" },
        { name: "remarks", label: "Remarks", type: "textarea", placeholder: "Internal order notes" },
      ],
      rows: [
        {
          id: "SAL-0001",
          title: "SO-2026-104",
          status: "To Deliver",
          owner: "SRV Admin",
          stage: "Om Traders",
          amount: "2.34L",
          reference: "Warehouse dispatch pending",
          fields: [
            { label: "Customer", value: "Om Traders" },
            { label: "PO Number", value: "PO-8821" },
            { label: "Delivery Date", value: "2026-05-03" },
            { label: "Warehouse", value: "Stores - PBM" },
            { label: "Rounded Total", value: "2.34L" },
            { label: "Status", value: "To Deliver" },
          ],
          timeline: ["Order confirmed", "Material reserved", "Packing in progress", "Dispatch pending"],
          collaborators: ["SRV Admin", "Warehouse Lead", "Accounts Team"],
        },
        {
          id: "SAL-0002",
          title: "SO-2026-108",
          status: "To Bill",
          owner: "Ops Team",
          stage: "Shiv Sales",
          amount: "96K",
          reference: "Delivery complete",
          fields: [
            { label: "Customer", value: "Shiv Sales" },
            { label: "PO Number", value: "PO-8890" },
            { label: "Delivery Date", value: "2026-04-29" },
            { label: "Warehouse", value: "Finished Goods" },
            { label: "Rounded Total", value: "96K" },
            { label: "Status", value: "To Bill" },
          ],
          timeline: ["Order picked", "Delivered", "Billing pending"],
          collaborators: ["Ops Team", "SRV Admin", "Finance Lead"],
        },
      ],
    },
  ],
  buying: [
    {
      slug: "purchase-orders",
      label: "Purchase Orders",
      description: "Supplier purchase orders with receipt and invoicing progression.",
      columns: [
        { key: "title", label: "Purchase Order" },
        { key: "status", label: "Status" },
        { key: "owner", label: "Buyer" },
        { key: "stage", label: "Supplier" },
        { key: "amount", label: "Order Value" },
      ],
      fields: [
        { name: "supplier", label: "Supplier", type: "text", placeholder: "Select supplier" },
        { name: "schedule_date", label: "Schedule Date", type: "date", placeholder: "Select date" },
        { name: "set_warehouse", label: "Target Warehouse", type: "text", placeholder: "Select warehouse" },
        { name: "payment_terms", label: "Payment Terms", type: "text", placeholder: "Enter payment terms" },
        { name: "base_grand_total", label: "Base Grand Total", type: "number", placeholder: "0.00" },
        { name: "remarks", label: "Remarks", type: "textarea", placeholder: "Enter supplier notes" },
      ],
      rows: [
        {
          id: "PUR-0001",
          title: "PO-2026-067",
          status: "To Receive and Bill",
          owner: "SRV Admin",
          stage: "SteelCore Supplies",
          amount: "3.12L",
          reference: "Urgent material lot",
          fields: [
            { label: "Supplier", value: "SteelCore Supplies" },
            { label: "Schedule Date", value: "2026-05-04" },
            { label: "Warehouse", value: "Raw Material - PBM" },
            { label: "Payment Terms", value: "30 Days" },
            { label: "Base Grand Total", value: "3.12L" },
            { label: "Status", value: "To Receive and Bill" },
          ],
          timeline: ["PO approved", "Supplier acknowledged", "Material in transit"],
          collaborators: ["SRV Admin", "Purchase Manager", "Stores Team"],
        },
        {
          id: "PUR-0002",
          title: "PO-2026-071",
          status: "To Bill",
          owner: "Buying Team",
          stage: "NorthFab Components",
          amount: "1.08L",
          reference: "Receipt booked",
          fields: [
            { label: "Supplier", value: "NorthFab Components" },
            { label: "Schedule Date", value: "2026-04-28" },
            { label: "Warehouse", value: "Stores - PBM" },
            { label: "Payment Terms", value: "Immediate" },
            { label: "Base Grand Total", value: "1.08L" },
            { label: "Status", value: "To Bill" },
          ],
          timeline: ["PO submitted", "Goods received", "Invoice awaited"],
          collaborators: ["Buying Team", "SRV Admin", "Accounts Payable"],
        },
      ],
    },
  ],
  stock: [
    {
      slug: "items-catalogue",
      label: "Items Catalogue",
      description: "Item master overview with stock visibility and categorization.",
      columns: [
        { key: "title", label: "Item Code" },
        { key: "status", label: "Disabled" },
        { key: "owner", label: "Item Group" },
        { key: "stage", label: "Stock UOM" },
        { key: "amount", label: "Valuation Rate" },
      ],
      fields: [
        { name: "item_code", label: "Item Code", type: "text", placeholder: "Enter item code" },
        { name: "item_name", label: "Item Name", type: "text", placeholder: "Enter item name" },
        { name: "item_group", label: "Item Group", type: "text", placeholder: "Select item group" },
        { name: "stock_uom", label: "Stock UOM", type: "text", placeholder: "Enter stock UOM" },
        { name: "valuation_rate", label: "Valuation Rate", type: "number", placeholder: "0.00" },
        { name: "description", label: "Description", type: "textarea", placeholder: "Enter item description" },
      ],
      rows: [
        {
          id: "ITE-0001",
          title: "RM-STEEL-01",
          status: "No",
          owner: "Raw Material",
          stage: "Kg",
          amount: "68.50",
          reference: "Primary sheet material",
          fields: [
            { label: "Item Name", value: "Steel Sheet 4mm" },
            { label: "Item Group", value: "Raw Material" },
            { label: "Stock UOM", value: "Kg" },
            { label: "Default Warehouse", value: "Raw Material - PBM" },
            { label: "Valuation Rate", value: "68.50" },
            { label: "Disabled", value: "No" },
          ],
          timeline: ["Item created", "Linked to BOM", "Stock replenished recently"],
          collaborators: ["Stock Team", "SRV Admin", "Manufacturing Lead"],
        },
        {
          id: "ITE-0002",
          title: "FG-CAB-11",
          status: "No",
          owner: "Finished Goods",
          stage: "Nos",
          amount: "980.00",
          reference: "Fast moving finished item",
          fields: [
            { label: "Item Name", value: "Control Cabinet Assembly" },
            { label: "Item Group", value: "Finished Goods" },
            { label: "Stock UOM", value: "Nos" },
            { label: "Default Warehouse", value: "Finished Goods" },
            { label: "Valuation Rate", value: "980.00" },
            { label: "Disabled", value: "No" },
          ],
          timeline: ["Item published", "BOM revised", "Stock transfer completed"],
          collaborators: ["Stock Team", "Warehouse Lead", "SRV Admin"],
        },
      ],
    },
  ],
  invoicing: [
    {
      slug: "sales-invoice",
      label: "Sales Invoice",
      description: "Customer billing records with posting, due dates, and collection status.",
      columns: [
        { key: "title", label: "Invoice" },
        { key: "status", label: "Status" },
        { key: "owner", label: "Customer" },
        { key: "stage", label: "Due Date" },
        { key: "amount", label: "Outstanding" },
      ],
      fields: [
        { name: "customer", label: "Customer", type: "text", placeholder: "Select customer" },
        { name: "posting_date", label: "Posting Date", type: "date", placeholder: "Select posting date" },
        { name: "due_date", label: "Due Date", type: "date", placeholder: "Select due date" },
        { name: "company", label: "Company", type: "text", placeholder: "Select company" },
        { name: "outstanding_amount", label: "Outstanding Amount", type: "number", placeholder: "0.00" },
        { name: "remarks", label: "Remarks", type: "textarea", placeholder: "Internal billing note" },
      ],
      rows: [
        {
          id: "SAL-INV-0001",
          title: "SINV-2026-201",
          status: "Overdue",
          owner: "Mansa Retail Hub",
          stage: "2026-04-25",
          amount: "44K",
          reference: "Collection follow-up open",
          fields: [
            { label: "Customer", value: "Mansa Retail Hub" },
            { label: "Posting Date", value: "2026-04-10" },
            { label: "Due Date", value: "2026-04-25" },
            { label: "Company", value: "SRV Electricals" },
            { label: "Outstanding Amount", value: "44K" },
            { label: "Status", value: "Overdue" },
          ],
          timeline: ["Invoice posted", "Delivery linked", "Payment reminder sent"],
          collaborators: ["SRV Admin", "Receivables Desk", "Accounts Manager"],
        },
        {
          id: "SAL-INV-0002",
          title: "SINV-2026-208",
          status: "Paid",
          owner: "Urban Electrics",
          stage: "2026-05-06",
          amount: "0",
          reference: "Payment entry reconciled",
          fields: [
            { label: "Customer", value: "Urban Electrics" },
            { label: "Posting Date", value: "2026-04-21" },
            { label: "Due Date", value: "2026-05-06" },
            { label: "Company", value: "SRV Electricals" },
            { label: "Outstanding Amount", value: "0" },
            { label: "Status", value: "Paid" },
          ],
          timeline: ["Invoice posted", "Payment received", "Ledger updated"],
          collaborators: ["Accounts Team", "SRV Admin", "Customer Support"],
        },
      ],
    },
  ],
  crm: [
    {
      slug: "leads",
      label: "Leads",
      description: "Lead pipeline with qualification and source tracking.",
      columns: [
        { key: "title", label: "Lead" },
        { key: "status", label: "Status" },
        { key: "owner", label: "Lead Owner" },
        { key: "stage", label: "Source" },
        { key: "amount", label: "Potential" },
      ],
      fields: [
        { name: "lead_name", label: "Lead Name", type: "text", placeholder: "Enter lead name" },
        { name: "email_id", label: "Email", type: "text", placeholder: "Enter email" },
        { name: "source", label: "Source", type: "text", placeholder: "Enter source" },
        { name: "status", label: "Status", type: "select", placeholder: "Select lead status" },
        { name: "potential_value", label: "Potential Value", type: "number", placeholder: "0.00" },
        { name: "notes", label: "Notes", type: "textarea", placeholder: "Qualification notes" },
      ],
      rows: [
        {
          id: "LEA-0001",
          title: "Lead - Avni Infra",
          status: "Open",
          owner: "SRV Admin",
          stage: "Website",
          amount: "3.8L",
          reference: "Inbound enquiry",
          fields: [
            { label: "Lead Name", value: "Avni Infra" },
            { label: "Email", value: "procurement@avniinfra.com" },
            { label: "Source", value: "Website" },
            { label: "Status", value: "Open" },
            { label: "Potential Value", value: "3.8L" },
            { label: "Territory", value: "North" },
          ],
          timeline: ["Lead captured", "Initial call done", "Demo pending"],
          collaborators: ["SRV Admin", "Sales Manager", "CRM Desk"],
        },
        {
          id: "LEA-0002",
          title: "Lead - KSN Electricals",
          status: "Qualified",
          owner: "CRM Team",
          stage: "Referral",
          amount: "1.6L",
          reference: "Warm lead",
          fields: [
            { label: "Lead Name", value: "KSN Electricals" },
            { label: "Email", value: "sales@ksnelectricals.in" },
            { label: "Source", value: "Referral" },
            { label: "Status", value: "Qualified" },
            { label: "Potential Value", value: "1.6L" },
            { label: "Territory", value: "Punjab" },
          ],
          timeline: ["Lead qualified", "Opportunity under creation"],
          collaborators: ["CRM Team", "SRV Admin", "Sales Head"],
        },
      ],
    },
  ],
  manufacturing: [
    {
      slug: "work-orders",
      label: "Work Orders",
      description: "Manufacturing execution records with production status and output.",
      columns: [
        { key: "title", label: "Work Order" },
        { key: "status", label: "Status" },
        { key: "owner", label: "Production Owner" },
        { key: "stage", label: "Item" },
        { key: "amount", label: "Produced Qty" },
      ],
      fields: [
        { name: "production_item", label: "Production Item", type: "text", placeholder: "Select production item" },
        { name: "qty", label: "Qty", type: "number", placeholder: "0" },
        { name: "bom_no", label: "BOM No", type: "text", placeholder: "Select BOM" },
        { name: "planned_start_date", label: "Planned Start", type: "date", placeholder: "Select start date" },
        { name: "wip_warehouse", label: "WIP Warehouse", type: "text", placeholder: "Select WIP warehouse" },
        { name: "notes", label: "Notes", type: "textarea", placeholder: "Production note" },
      ],
      rows: [
        {
          id: "WOR-0001",
          title: "WO-2026-031",
          status: "In Process",
          owner: "Plant Lead",
          stage: "Control Cabinet Assembly",
          amount: "120 Nos",
          reference: "Shift B order",
          fields: [
            { label: "Production Item", value: "Control Cabinet Assembly" },
            { label: "Qty", value: "120" },
            { label: "BOM No", value: "BOM-CAB-11" },
            { label: "Planned Start", value: "2026-04-29" },
            { label: "WIP Warehouse", value: "WIP - PBM" },
            { label: "Status", value: "In Process" },
          ],
          timeline: ["WO created", "Material transferred", "Production started"],
          collaborators: ["Plant Lead", "SRV Admin", "Quality Inspector"],
        },
      ],
    },
  ],
};

export function getModuleBySlug(slug: string) {
  return moduleMap.get(slug);
}

export function getModuleEntities(module: ModuleDefinition): ModuleEntity[] {
  return getModuleEntityDefinitions(module).map(({ slug, label, kind }) => ({
    slug,
    label,
    kind,
  }));
}

export function getModuleEntityDefinitions(module: ModuleDefinition): ModuleEntityDefinition[] {
  const configured = moduleEntityConfigs[toSlug(module.title)];

  if (configured?.length) {
    return configured.map((entity) => ({
      ...entity,
      kind: "card",
    }));
  }

  return module.blocks
    .filter((block) => block.type === "shortcut" || block.type === "card")
    .map((block) => ({
      slug: toSlug(block.label),
      label: block.label,
      kind: block.type as "shortcut" | "card",
      description: `${block.label} workflow for ${module.title}.`,
      columns: genericColumns(),
      fields: genericFields(block.label),
      rows: genericRows(block.label, module.title, module.records),
    }));
}

export function getModuleReports(module: ModuleDefinition): ModuleReport[] {
  return module.blocks
    .filter((block) => block.type === "chart" || block.type === "number_card")
    .map((block, index) => ({
      slug: toSlug(block.label),
      title: block.label,
      source: block.meta ?? `${module.title} analytics`,
      cadence: index % 2 === 0 ? "Live refresh" : "Daily digest",
      status: index % 3 === 0 ? "Pinned" : "Published",
    }));
}

export function getFormFields(entityLabel: string): ModuleFormField[] {
  return genericFields(entityLabel);
}

export function getEntityRows(module: ModuleDefinition, entityLabel: string) {
  const definition = getModuleEntityDefinitions(module).find((entity) => entity.label === entityLabel);
  return definition?.rows ?? genericRows(entityLabel, module.title, module.records);
}
