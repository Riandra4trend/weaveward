---
title: "Payroll, purchasing and expenses on one ledger."
slug: nusa-erp-hr-payroll-accounting
project: "Nusa ERP"
summary: "An Odoo-inspired ERP for Indonesian companies that runs HR and payroll with PPh 21 and BPJS, purchasing, expense reimbursements, double-entry accounting and finance in one server-rendered Django app, where every module posts to the same ledger, designed for laptop, iPad and phone."
client: ""
industry: "Company back office"
services: [business-systems, web-apps]
portfolioGroup: business-systems
year: 2026
status: "Prototype"
stack: ["Python", "Django", "SQLite", "PostgreSQL", "HTML", "CSS", "JavaScript", "pypdf", "Pillow", "RapidOCR", "ONNX Runtime", "Inter"]
stackLayers:
  frontend: ["Server-rendered Django templates", "One CSS file with design tokens", "Vanilla JavaScript", "Inter, vendored with no CDN"]
  backend: ["Python 3.14", "Django 6.1", "Django groups and permissions", "Decimal money with ROUND_HALF_UP"]
  data: ["SQLite in WAL mode with immediate transactions", "PostgreSQL through environment variables"]
  ai: ["Optional receipt reading through Anthropic, OpenAI or an OpenAI-compatible endpoint", "RapidOCR on ONNX Runtime for offline receipts", "pypdf for PDF receipt text"]
  infrastructure: ["WSGI server behind a reverse proxy (gunicorn or waitress)", "Django test runner"]
designPalette:
  - name: "Blue"
    hex: "#2563eb"
    role: "Primary actions, active tabs, links and the current workflow step"
  - name: "Navy"
    hex: "#0c1a3d"
    role: "The sidebar grouped by Workspace, People, Operations, Finance and Administration"
  - name: "Green"
    hex: "#16a34a"
    role: "Approve buttons, finished steps and paid documents"
  - name: "Amber"
    hex: "#d97706"
    role: "Waiting states, partial payments and lines to reconcile"
  - name: "Red"
    hex: "#dc2626"
    role: "Overdue amounts, late receipts and refusals"
  - name: "Ink"
    hex: "#0f172a"
    role: "Text and figures"
  - name: "Slate"
    hex: "#64748b"
    role: "Secondary text and labels"
  - name: "Canvas"
    hex: "#f5f7fa"
    role: "App background behind white sheets and cards"
results:
  - value: "351"
    label: "Automated tests across the six Django apps, covering posting, taxes, reconciliation, payroll, purchase to bill to payment, leave balances, budgets and expenses"
    source: "accounting/tests, core/tests, expense/tests, finance/tests, hr/tests, purchase/tests"
  - value: "8"
    label: "Roles, from Administrator and HR Manager to Accountant, Finance Manager, Purchasing Manager and employee self-service"
    source: "core/roles.py"
  - value: "44"
    label: "Accounts in the Indonesian chart of accounts template created by the accounting setup"
    source: "accounting/setup.py"
featured: false
order: 480
evidence: ["README.md", "PLAN.md", "requirements.txt", "erp/settings.py", "erp/urls.py", "core/roles.py", "core/registry.py", "core/views/home.py", "core/views/workspace.py", "core/views/generic.py", "core/static/core/erp.css", "accounting/setup.py", "accounting/services.py", "accounting/reports.py", "finance/services.py", "finance/reports.py", "hr/models.py", "hr/services.py", "hr/views/timeoff.py", "hr/views/payroll.py", "purchase/models.py", "purchase/services.py", "expense/extraction.py", "expense/services.py", "expense/setup.py", "accounting/tests", "core/tests", "expense/tests", "finance/tests", "hr/tests", "purchase/tests"]
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "The role-based home: quick actions, key figures for receivables, payables, headcount and pending approvals, and tabs per area that show only what the user's roles allow, opening on the approvals waiting for the user."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/home-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/home-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/home-mobile.webp", width: 480, height: 1039 }
  - page: "HR overview"
    path: "/hr/"
    summary: "Headcount, joiners and leavers, who is present and out today, pending approvals, headcount by department, who is out this week, contracts ending within 30 days and the people news of the month."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/hr-overview-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/hr-overview-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/hr-overview-mobile.webp", width: 480, height: 1039 }
  - page: "Employee directory"
    path: "/hr/employees/"
    summary: "Employee cards with department tabs and counts, search, filters by job position, employment type and status, a list or card switch and CSV export."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/employees-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/employees-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/employees-mobile.webp", width: 480, height: 1039 }
  - page: "Team calendar"
    path: "/hr/time-off/overview/"
    summary: "A month of time off per employee by leave type, with requests still to approve hatched, public holidays marked and a department filter."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/team-calendar-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/team-calendar-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/team-calendar-mobile.webp", width: 480, height: 1039 }
  - page: "Payslip"
    path: "/hr/payroll/payslips/1/print/"
    summary: "A printable November payslip: basic salary and allowances, BPJS Kesehatan, JHT and JP deductions with the JP wage cap, PPh 21 at the configured rate, take-home pay and the employer contributions."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/payslip-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/payslip-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/payslip-mobile.webp", width: 480, height: 1038 }
  - page: "Financial overview"
    path: "/accounting/"
    summary: "Revenue, expenses, net profit and cash from posted entries, receivables and payables with their overdue part, revenue against expenses over twelve months and receivables aging in five buckets."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/accounting-overview-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/accounting-overview-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/accounting-overview-mobile.webp", width: 480, height: 1039 }
  - page: "Finance overview"
    path: "/finance/"
    summary: "Cash across bank and cash accounts, money in and out this month, an eight-week cash forecast from open invoices, bills and salaries, bank balances and the payments due next."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/finance-overview-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/finance-overview-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/finance-overview-mobile.webp", width: 480, height: 1039 }
  - page: "Pay vendor bills"
    path: "/finance/payments/batch/"
    summary: "Open vendor bills grouped by vendor with overdue and due-soon tabs; ticked bills become one payment per vendor for the full amount due, matched with its bills."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/pay-vendor-bills-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/pay-vendor-bills-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/pay-vendor-bills-mobile.webp", width: 480, height: 1039 }
  - page: "Bank reconciliation"
    path: "/finance/statements/2/reconcile/"
    summary: "Statement lines against the ledger, with scored match suggestions, one-click write-offs for bank charges or interest and keyboard shortcuts to move, match and write off."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/bank-reconciliation-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/bank-reconciliation-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/bank-reconciliation-mobile.webp", width: 480, height: 1039 }
  - page: "Purchase order"
    path: "/purchase/orders/4/"
    summary: "A partly received order past its expected date: a late warning, the pipeline from RFQ to billed with received and billed progress, smart buttons for receipts and bills and the activity log."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/purchase-order-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/purchase-order-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/purchase-order-mobile.webp", width: 480, height: 1039 }
  - page: "Expense report"
    path: "/expenses/reports/5/"
    summary: "An expense report approved by the manager and by finance, with its posted journal entry, the amount and tax to reimburse, the progress of each approval and the receipts behind it."
    laptop: { src: "/work/nusa-erp-hr-payroll-accounting/pages/expense-report-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/nusa-erp-hr-payroll-accounting/pages/expense-report-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/nusa-erp-hr-payroll-accounting/pages/expense-report-mobile.webp", width: 480, height: 1039 }
galleryLayout: landscape
cover: "/work/nusa-erp-hr-payroll-accounting/interface-preview.png"
coverAlt: "Nusa ERP on a laptop, an iPad and a phone: the role-based home with quick actions, key figures for receivables, payables, overdue invoices and headcount, and the approvals waiting for the user."
coverCaption: "Captured from the running app · Synthetic demo data."
sharingImage: "/work/nusa-erp-hr-payroll-accounting/interface-preview.png"
---

## The challenge

Many Indonesian companies run HR in spreadsheets, payroll in a separate tool, purchasing over chat and accounting in yet another package. Each month someone retypes salaries, BPJS and PPh 21 into journal entries, vendor bills are paid without knowing what was received, and reimbursements wait on paper receipts and signatures. The figures in each place rarely agree, and nobody can see the whole picture.

A good back office records each event once, in the module where it happens, and lets that record post to the ledger. Approvals reach the right person, and every report reads the same books.

## What we built

Nusa ERP is an Odoo-inspired ERP for HR, payroll, purchasing, expenses, accounting and finance, shown running PT Nusa Makmur Sejahtera, a fictional company. The people, vendors, customers and documents are synthetic demo data.

- **People and time off.** An employee directory, profiles, an org chart, contracts with allowances, check-in and check-out, leave allocations and requests counted in working days with a preview of the balance after the request, teammates already off and blocking rules, and a team calendar
- **Payroll with Indonesian rules.** Monthly batches of payslips with BPJS Kesehatan, JHT, JP, JKK and JKM at configurable rates and wage caps, PPh 21 as a configurable flat rate, unpaid leave and proration, posted to the ledger and paid through Finance
- **Purchasing with control.** Item requests from employees, purchase requests with approval, RFQs and purchase orders that need a purchasing manager above a threshold, goods receipts with backorders and vendor bills from received or ordered quantities without double billing
- **Expenses from a photo.** Receipts are read for merchant, date, amount, tax and category by an AI provider when one is configured, or offline from the PDF text or with OCR, then checked by the employee, flagged when duplicated and sent through manager and finance approval
- **Double-entry accounting.** An Indonesian chart of accounts, journals, PPN 11 percent and PPh 23 withholding, invoices, bills, credit notes, a lock date and reports from the trial balance to the balance sheet, profit and loss, aging and tax
- **Finance.** Payments from any invoice, bill, payslip or expense report, batch vendor payments, bank statement import and reconciliation, internal transfers, budgets against actuals and a cash-flow forecast
- **A workspace for every role.** A role-based home, one approvals inbox, a command palette on Ctrl+K, an audit trail on every document, CSV export on every list and printable documents

## How it works

### Record it once

Each module keeps its own documents: a payslip, a goods receipt, an expense report. When a document is confirmed, the module's service posts a balanced journal entry, so payroll, purchasing and expenses never retype figures into accounting.

### Approve where needed

Time off, purchase requests, purchase orders above the threshold and expense reports wait for a person with the right permission, and nobody can approve their own leave, request or expenses. Managers approve the time off and expenses of their direct reports, and the approvals inbox gathers every decision in one list.

### Pay and reconcile

Finance registers a payment from the document it settles, or pays many vendor bills at once with one payment per vendor. Imported bank statement lines are matched to open ledger items by amount, then scored on partner, reference and date, and the match settles the document's payment state.

### Read the same books

Every report reads posted journal items only, so the financial overview, aging, budgets against actuals and the cash forecast all start from the same numbers the modules posted.

## Engineering insights

The app is built so the ledger stays correct whichever module writes to it.

- **Services own the writes.** Each module changes another only through its services, such as creating an invoice, posting an entry, registering a payment or approving an expense report, and those writes run inside database transactions
- **Rules that keep the books honest.** An entry posts only when debits equal credits and are above zero, every account is active and the date is after the lock date; posted entries are immutable and are corrected by reset, reversal or credit note
- **Exact money.** Amounts are Decimal with ROUND_HALF_UP rounding, and invoices keep their lines while the journal items, one tax line per tax and the receivable or payable with its due date are generated on posting
- **Permissions on records, not only pages.** Roles are Django groups synced from each module, employees see only their own records, salary bank accounts and tax IDs are visible only to HR roles, and a link appears only when the viewer may open its target
- **Receipts without a cloud.** Receipt reading tries an AI provider only when an API key is set and falls back to PDF text and offline OCR, so the app also works on an intranet with no internet access
- **Covered by tests.** 351 automated tests cover posting, taxes, reconciliation, payroll, purchase to bill to payment, leave balances, budgets and the expense workflow

## Design system

A calm, dense interface where amounts line up and every document shows its state.

- **Colour.** Blue for primary actions, a navy sidebar, green for approvals and paid documents, amber for waiting and partial states and red for overdue and late, on a cool grey canvas behind white sheets
- **Typography.** Inter, vendored with the icons so nothing loads from a CDN
- **Layouts per device.** On a laptop the sidebar sits beside lists and documents with their activity panel; below 1,100 pixels the sidebar becomes a drawer, and on a phone forms run in one column and lists turn into stacked cards
- **Components.** Status bars that show the workflow, smart buttons, inline line editors with live totals, status tabs with counts, filter chips, dialogs for short tasks, toasts and an unsaved-changes guard

## Where this fits

Companies that run payroll, purchasing and reimbursements for their own staff and want one set of books behind them can use the same pattern: each department works in its own module, and every confirmed document posts to the same ledger. See our [business systems](/services/business-systems) and [web apps](/services/web-apps) services, or [talk to us about your back office](/contact).
