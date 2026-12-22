// All copy for the showcase, kept apart from layout so it can be edited in one place.
// Every claim matches a module or formula that exists in the Buildora app today, except `roadmap`.

export const navPages = [
  { href: '/why', label: 'Why' },
  { href: '/product', label: 'Product' },
  { href: '/in-action', label: 'In action' },
  { href: '/roadmap', label: 'Roadmap' },
];

export const heroFacts = [
  { value: '26', label: 'modules' },
  { value: '6', label: 'departments' },
  { value: '1', label: 'source of truth' },
];

/* ---------- Why ---------- */

export const problems = [
  {
    pain: 'Overruns are found at',
    hot: 'month-end',
    today: 'Costs live in bills and Excel, so nobody sees steel running over until the month closes and the money is spent.',
    fix: 'Every PO and bill is tied to a 3-level cost code. Budget, committed and actual sit side by side, so the overrun shows the day it starts.',
    modules: ['Cost vs budget', 'Procurement', 'BOQ'],
  },
  {
    pain: 'Cash is stuck in',
    hot: 'RA bills',
    today: 'Client bills wait on measurement disputes and manual retention maths, and nobody can say which invoices are 90 days old.',
    fix: 'RA and milestone invoices, retention receivable and receivables aging live in one place, with the GST and TDS split worked out.',
    modules: ['Client billing', 'Clients'],
  },
  {
    pain: 'Subcontractor payments',
    hot: 'drift',
    today: 'Retention, GST and TDS are worked out by hand on every certificate, and each QS does it slightly differently.',
    fix: 'The IPC calculator holds back retention, adds GST on the net amount and shows the payable figure, the same way every time.',
    modules: ['Subcontracts', 'Contractors'],
  },
  {
    pain: 'The BOQ and the budget',
    hot: 'disagree',
    today: 'Tender BOQs are retyped into spreadsheets and revised in five versions, and the budget drifts away from all of them.',
    fix: 'BOQ versions per project, CSV import, and a budget derived in one click from the approved version.',
    modules: ['BOQ', 'Cost vs budget'],
  },
  {
    pain: 'People data is',
    hot: 'scattered',
    today: 'Attendance, leave, shifts and payroll sit in different files, and approvals happen over phone calls.',
    fix: 'Attendance, leave, shifts and payroll run together with PF, ESI and tax deductions, routed through an approval hierarchy.',
    modules: ['Attendance', 'Leave', 'Payroll'],
  },
];

export const audiences = [
  { role: 'Owner / MD', gets: 'Every project’s budget, committed cost and margin on one dashboard, without waiting for month-end.' },
  { role: 'Project manager', gets: 'Tasks on a kanban board, milestones, NCRs and daily site reports for each project.' },
  { role: 'QS & billing engineer', gets: 'BOQ versions, subcontract certificates and client RA bills with retention and GST done for them.' },
  { role: 'Accounts', gets: 'CGST/SGST or IGST split, TDS, receivables aging and a Tally export instead of retyping.' },
  { role: 'Purchase & stores', gets: 'Purchase orders with sequential numbers, stock on hand and reorder levels per material.' },
  { role: 'HR & admin', gets: 'Employees, attendance, leave balances, shifts and payroll with PF and ESI in one place.' },
];

/* ---------- Product ---------- */

export const chain = [
  { step: 'BOQ', note: 'Quantities and rates, versioned' },
  { step: 'Budget', note: 'Derived from the approved BOQ' },
  { step: 'Purchase order', note: 'Committed against a cost code' },
  { step: 'Bills & actuals', note: 'Booked to the same code' },
  { step: 'Variance', note: 'Budget minus actual, per code' },
  { step: 'Subcontract IPC', note: 'Retention and GST applied' },
  { step: 'Client RA bill', note: 'Invoice with retention held' },
  { step: 'Receivable', note: 'Aged until it is paid' },
];

export type ModuleIcon = 'boq' | 'cost' | 'ipc' | 'bill' | 'buy' | 'site' | 'hr' | 'ai';

export const modules: { icon: ModuleIcon; title: string; points: string[]; dept: string }[] = [
  { icon: 'boq', title: 'BOQ preparation', dept: 'Cost & commercial', points: ['Versions per project: tender, revised, final', 'Import an existing BOQ from CSV', 'Unit, quantity, rate and GST % per line', 'Derive the project budget in one click'] },
  { icon: 'cost', title: 'Cost vs budget', dept: 'Cost & commercial', points: ['Budget, committed POs and actuals', 'Variance per 3-level cost code', 'Every bill and PO lands on a cost head', 'Spot the overrun while it is small'] },
  { icon: 'ipc', title: 'Subcontracts & IPC', dept: 'Cost & commercial', points: ['Subcontract agreements and values', 'Measurement sheets and certificates', 'Retention and GST worked out in ₹', 'Net payable in Indian number format'] },
  { icon: 'bill', title: 'Client billing', dept: 'Cost & commercial', points: ['RA and milestone invoices', 'Retention receivable tracked', 'Receivables aging by days overdue', 'GST and TDS split, Tally export'] },
  { icon: 'buy', title: 'Procurement & materials', dept: 'Supply chain', points: ['Purchase orders with line items', 'Sequential PO numbers and preview', 'Stock on hand and reorder levels', 'Vendors, contractors and clients in one place'] },
  { icon: 'site', title: 'Site & execution', dept: 'Site & execution', points: ['Tasks as a list or a kanban board', 'Milestones and quality NCR reports', 'Daily site reports', 'Safety incidents and severity'] },
  { icon: 'hr', title: 'People & payroll', dept: 'Core HR · Finance', points: ['Employees, attendance and timesheets', 'Leave with balances and approvals', 'Shifts and weekly schedules', 'Payroll with PF, ESI and tax'] },
  { icon: 'ai', title: 'AI assistant', dept: 'Everywhere', points: ['Ask in plain language, anywhere: Ctrl + K', 'Jump to any page or record', 'Create a task step by step', 'Answers from your live project data'] },
];

// The 26 modules exactly as they are grouped in the app's sidebar.
export const departments: { name: string; summary: string; items: { name: string; what: string }[] }[] = [
  {
    name: 'Overview',
    summary: 'Where every day starts.',
    items: [
      { name: 'Dashboard', what: 'Projects, costs and tasks at a glance.' },
      { name: 'Projects', what: 'Create projects and open each one’s details, budget and team.' },
    ],
  },
  {
    name: 'Cost & commercial',
    summary: 'The money side of every project.',
    items: [
      { name: 'BOQ', what: 'Versioned bills of quantities with CSV import and GST per line.' },
      { name: 'Cost vs budget', what: 'Budget, committed and actual per 3-level cost code.' },
      { name: 'Subcontracts', what: 'Agreements, measurements and interim payment certificates.' },
      { name: 'Client billing', what: 'RA and milestone invoices, retention receivable, aging.' },
    ],
  },
  {
    name: 'Site & execution',
    summary: 'What happens on site, recorded the same day.',
    items: [
      { name: 'Tasks', what: 'All tasks as a list or a kanban board.' },
      { name: 'Planning & NCR', what: 'Milestones and non-conformance reports for quality.' },
      { name: 'Daily reports', what: 'The site’s daily progress report.' },
      { name: 'Safety', what: 'Incidents logged with their severity.' },
    ],
  },
  {
    name: 'Supply chain',
    summary: 'Everything you buy, store and hire.',
    items: [
      { name: 'Materials', what: 'Stock on hand and reorder levels.' },
      { name: 'Equipment', what: 'Plant and machinery with maintenance.' },
      { name: 'Procurement', what: 'Purchase orders with sequential numbers and preview.' },
      { name: 'Clients', what: 'Client directory.' },
      { name: 'Contractors', what: 'Subcontractor directory.' },
      { name: 'Vendors', what: 'Supplier directory.' },
    ],
  },
  {
    name: 'Core HR',
    summary: 'Your people, from joining to payslip.',
    items: [
      { name: 'Employees', what: 'Directory and onboarding.' },
      { name: 'Attendance', what: 'Daily attendance, timesheets, corrections and reports.' },
      { name: 'Leave', what: 'Requests, applications and balances.' },
      { name: 'Shifts & schedules', what: 'Shift plans and weekly schedules.' },
      { name: 'Documents', what: 'Employee records.' },
    ],
  },
  {
    name: 'Finance & admin',
    summary: 'Control of the company itself.',
    items: [
      { name: 'Expenses', what: 'Expense claims with receipts.' },
      { name: 'Payroll', what: 'Salaries with PF, ESI and tax deductions.' },
      { name: 'User management', what: 'Users and their roles.' },
      { name: 'Company documents', what: 'Company files in one place.' },
      { name: 'Settings', what: 'Company profile, preferences, hierarchy and approval workflows.' },
    ],
  },
];

export const everywhere = [
  { name: 'AI assistant', text: 'Press Ctrl + K anywhere to ask a question, jump to a record or create a task step by step, by typing or by voice.' },
  { name: 'Roles & approvals', text: 'Roles decide which menus each person sees. Multi-step approval workflows route leave, purchases and payments.' },
  { name: 'Import & export', text: 'Bring BOQs in from CSV; send vouchers to Tally; export cost reports.' },
  { name: '₹ first', text: 'Indian number format, GST with CGST/SGST or IGST, and TDS throughout.' },
];

/* ---------- In action ---------- */

export const ipcLines = [
  { label: 'Work done this period', value: 100000, sign: '', kind: 'base' },
  { label: 'Retention held (5%)', value: 5000, sign: '− ', kind: 'minus' },
  { label: 'GST on ₹95,000 (18%)', value: 17100, sign: '+ ', kind: 'plus' },
  { label: 'Net payable', value: 112100, sign: '', kind: 'total' },
] as const;

// Sample cost codes for the variance demo (marked as sample on the page).
export const costSample = [
  { code: '03.01 Concrete', budget: 4200000, committed: 3650000, actual: 3480000 },
  { code: '03.02 Reinforcement steel', budget: 3100000, committed: 3320000, actual: 3260000 },
  { code: '05.04 Blockwork', budget: 1450000, committed: 900000, actual: 610000 },
  { code: '09.01 Plastering', budget: 980000, committed: 240000, actual: 0 },
];

/* ---------- Roadmap (planned, not built) ---------- */

export type ChapterArt = 'offline' | 'voice' | 'muster' | 'leak' | 'mbook' | 'forecast';

export const roadmap: { art: ChapterArt; title: string; pain: string; plan: string; how: string[]; tint: string }[] = [
  {
    art: 'offline',
    title: 'Offline-first site app',
    pain: 'Sites have poor signal, so entries are written on paper and typed in days later, if at all.',
    plan: 'Progress, attendance and material receipts that work with no signal and sync when the phone finds one.',
    how: ['Entries save on the phone first', 'A queue syncs when signal returns', 'Conflicts are shown, never lost'],
    tint: '#1c2430',
  },
  {
    art: 'voice',
    title: 'WhatsApp and voice',
    pain: "Site teams already live on WhatsApp and won't open another app to type a report.",
    plan: 'Voice notes and photos in Malayalam, Hindi, Tamil or English turned into daily reports and approvals.',
    how: ['The engineer sends a voice note', 'Buildora transcribes and structures it', 'The PM approves the report in one tap'],
    tint: '#16281f',
  },
  {
    art: 'muster',
    title: 'Proof-backed labour muster',
    pain: 'Proxy attendance and inflated contractor head-counts quietly add to every labour bill.',
    plan: 'Geo-fenced selfie check-in per gang, with daily wages and labour cess worked out.',
    how: ['Check-in only inside the site fence', 'A selfie per worker, per day', 'Head-count feeds the contractor bill'],
    tint: '#2a2217',
  },
  {
    art: 'leak',
    title: 'Material leakage alerts',
    pain: 'Cement, steel and diesel go missing, and it only shows up at the audit.',
    plan: 'Compare actual consumption with BOQ norms and flag the gap every week.',
    how: ['BOQ quantities set the norm', 'Issues from stores are the actual', 'A weekly alert when the gap grows'],
    tint: '#2b1b1b',
  },
  {
    art: 'mbook',
    title: 'Faster RA bills',
    pain: 'Measurement disputes hold client payments for 60 to 90 days.',
    plan: "A photo-backed measurement book that the client's engineer certifies online.",
    how: ['Measure with photos on site', 'Client engineer certifies online', 'The RA bill builds itself from it'],
    tint: '#1b2130',
  },
  {
    art: 'forecast',
    title: 'Daily profit forecast',
    pain: 'Overruns are discovered when it is too late to act on them.',
    plan: 'An evening message to the owner: margin, cost to complete and what moved today.',
    how: ['Costs and progress roll up nightly', 'Cost to complete is re-estimated', 'One message, every evening'],
    tint: '#291d12',
  },
];

export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
