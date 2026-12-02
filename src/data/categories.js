// 25 categories in 8 groups. A product can sit in several categories.
export const CATEGORY_GROUPS = [
  { id: "sales-marketing", name: "Sales & marketing", blurb: "Win, nurture and keep customers." },
  { id: "work", name: "Work & collaboration", blurb: "Plan, communicate and automate." },
  { id: "finance-ops", name: "Finance & operations", blurb: "Books, stock and the systems behind them." },
  { id: "people", name: "People & HR", blurb: "Hire, pay and support your team." },
  { id: "service", name: "Customer service", blurb: "Answer customers on every channel." },
  { id: "data", name: "Data & analytics", blurb: "Measure, report and store data." },
  { id: "commerce-web", name: "Commerce & web", blurb: "Sell online and build your site." },
  { id: "security-it", name: "Security & IT", blurb: "Protect and run your infrastructure." },
];

export const CATEGORIES = [
  { slug: "crm-software", name: "CRM", group: "sales-marketing", icon: "Handshake", summary: "Track leads, deals and every customer conversation in one place." },
  { slug: "sales-software", name: "Sales software", group: "sales-marketing", icon: "TrendingUp", summary: "Prospecting, outreach and pipeline tools for sales teams." },
  { slug: "marketing-automation", name: "Marketing automation", group: "sales-marketing", icon: "Workflow", summary: "Run multi-step campaigns that react to what each prospect does." },
  { slug: "email-marketing", name: "Email marketing", group: "sales-marketing", icon: "Mail", summary: "Design, send and measure newsletters and campaigns." },
  { slug: "project-management", name: "Project management", group: "work", icon: "KanbanSquare", summary: "Plan work, assign tasks and keep deadlines visible." },
  { slug: "collaboration-software", name: "Collaboration", group: "work", icon: "MessagesSquare", summary: "Chat, docs and shared spaces that keep teams aligned." },
  { slug: "video-conferencing", name: "Video conferencing", group: "work", icon: "Video", summary: "Meetings, webinars and calls from any device." },
  { slug: "document-management", name: "Document management", group: "work", icon: "FolderOpen", summary: "Store, share and control access to company files." },
  { slug: "workflow-automation", name: "Workflow automation", group: "work", icon: "Zap", summary: "Connect apps and automate repetitive work." },
  { slug: "accounting-software", name: "Accounting", group: "finance-ops", icon: "Calculator", summary: "Invoices, bank feeds and reports for your books." },
  { slug: "erp-software", name: "ERP", group: "finance-ops", icon: "Boxes", summary: "Finance, inventory and operations in one system." },
  { slug: "inventory-management", name: "Inventory management", group: "finance-ops", icon: "Package", summary: "Know what you have, where it is and when to reorder." },
  { slug: "hr-software", name: "HR software", group: "people", icon: "Users", summary: "Employee records, time off and onboarding." },
  { slug: "payroll-software", name: "Payroll", group: "people", icon: "Wallet", summary: "Pay people correctly and on time, with filings handled." },
  { slug: "recruiting-software", name: "Recruiting", group: "people", icon: "UserSearch", summary: "Post jobs, screen candidates and hire as a team." },
  { slug: "customer-support", name: "Customer support", group: "service", icon: "Headphones", summary: "Platforms for supporting customers at scale." },
  { slug: "help-desk", name: "Help desk", group: "service", icon: "LifeBuoy", summary: "Turn requests into tracked, assigned tickets." },
  { slug: "ai-chatbots", name: "AI chatbots", group: "service", icon: "Bot", summary: "Answer common questions automatically, around the clock." },
  { slug: "analytics", name: "Analytics", group: "data", icon: "LineChart", summary: "Understand how people use your website and product." },
  { slug: "business-intelligence", name: "Business intelligence", group: "data", icon: "BarChart3", summary: "Dashboards and reports across your business data." },
  { slug: "database-software", name: "Databases", group: "data", icon: "Database", summary: "Managed databases and backends for your apps." },
  { slug: "ecommerce", name: "E-commerce", group: "commerce-web", icon: "ShoppingBag", summary: "Build a store, take payments and ship orders." },
  { slug: "website-builders", name: "Website builders", group: "commerce-web", icon: "LayoutTemplate", summary: "Launch a professional website without code." },
  { slug: "cybersecurity", name: "Cybersecurity", group: "security-it", icon: "ShieldCheck", summary: "Protect devices, identities and passwords." },
  { slug: "cloud-management", name: "Cloud management", group: "security-it", icon: "Cloud", summary: "Monitor and manage cloud infrastructure." },
];

export const categoryBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug);
