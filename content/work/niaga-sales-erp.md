---
title: "Every carton tracked from quotation to cash."
slug: niaga-sales-erp
project: "Niaga Sales ERP"
summary: "An order-to-cash ERP concept for Indonesian FMCG distributors, where quotations, credit holds, deliveries, invoices, payments and returns stay linked and every step updates stock, receivables and targets together, designed for laptop, iPad and phone."
client: ""
industry: "Distribution and wholesale"
services: [business-systems, web-apps]
portfolioGroup: business-systems
year: 2026
status: "Concept"
stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "React Router", "Dexie", "IndexedDB", "dexie-react-hooks", "Recharts", "lucide-react", "IBM Plex Sans", "GitHub Pages"]
stackLayers:
  frontend: ["React 19", "TypeScript", "Tailwind CSS 4", "React Router 7 with hash routing", "Recharts", "lucide-react", "IBM Plex Sans Variable"]
  backend: []
  data: ["Dexie over IndexedDB", "dexie-react-hooks live queries", "Seeded PRNG demo data"]
  ai: []
  infrastructure: ["Vite 8", "GitHub Pages"]
designPalette:
  - name: "Deep blue"
    hex: "#1e3a8a"
    role: "Primary actions, active states and charts"
  - name: "Navy"
    hex: "#0e1d4a"
    role: "Sidebar and the revenue hero"
  - name: "Teal"
    hex: "#0f766e"
    role: "Paid, delivered, success and gross margin"
  - name: "Amber"
    hex: "#b45309"
    role: "Credit holds, approvals and backorders"
  - name: "Red"
    hex: "#c8302b"
    role: "Overdue invoices and rejections"
  - name: "Ink"
    hex: "#111a2e"
    role: "Text on light surfaces"
  - name: "Slate"
    hex: "#4a5568"
    role: "Secondary text"
  - name: "Canvas"
    hex: "#f3f5f9"
    role: "App background behind white cards"
results:
  - value: "180"
    label: "Seeded B2B customers across grocery stores, minimarkets, horeca, wholesalers and sub-distributors"
    source: "apps/niaga-erp/src/db/generate.ts"
  - value: "14"
    label: "IndexedDB tables, from products, stock and lots to orders, deliveries, invoices, payments, returns and targets"
    source: "apps/niaga-erp/src/db/db.ts"
  - value: "5"
    label: "AR aging buckets, from current to over 90 days overdue"
    source: "apps/niaga-erp/src/lib/domain.ts"
featured: false
order: 470
evidence: ["weaveward-showcase: apps/niaga-erp/README.md", "weaveward-showcase: apps/niaga-erp/showcase.json", "weaveward-showcase: apps/niaga-erp/package.json", "weaveward-showcase: apps/niaga-erp/index.html", "weaveward-showcase: apps/niaga-erp/src/db/db.ts", "weaveward-showcase: apps/niaga-erp/src/db/actions.ts", "weaveward-showcase: apps/niaga-erp/src/db/generate.ts", "weaveward-showcase: apps/niaga-erp/src/lib/calc.ts", "weaveward-showcase: apps/niaga-erp/src/lib/domain.ts", "weaveward-showcase: apps/niaga-erp/src/lib/metrics.ts", "weaveward-showcase: apps/niaga-erp/src/lib/permissions.ts", "weaveward-showcase: apps/niaga-erp/src/pages/payments/NewPaymentPage.tsx", "weaveward-showcase: apps/niaga-erp/src/layout/AppShell.tsx"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/niaga-erp/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/apps/niaga-erp"
pageDesigns:
  - page: "Dashboard"
    path: "#/"
    summary: "Revenue month to date against target with a pace line, gross margin, the order-to-cash pipeline, sales by territory, AR aging, orders by status, top customers and SKUs and overdue invoices."
    laptop: { src: "/work/niaga-sales-erp/pages/dashboard-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/niaga-sales-erp/pages/dashboard-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/niaga-sales-erp/pages/dashboard-mobile.webp", width: 480, height: 1039 }
  - page: "Sales order with document flow"
    path: "#/orders/SO-2612-0005"
    summary: "A wholesale order converted from a quotation and shipped in two drops: document flow tracker, lines with reserved, shipped, invoiced and backorder quantities, stock by warehouse, credit and activity."
    laptop: { src: "/work/niaga-sales-erp/pages/order-detail-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/niaga-sales-erp/pages/order-detail-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/niaga-sales-erp/pages/order-detail-mobile.webp", width: 480, height: 1039 }
  - page: "Quotation editor"
    path: "#/quotations/QT-2612-0044/edit"
    summary: "Line items with carton or piece units, the horeca price list, line and order discounts, live PPN totals, stock hints and the discount and credit checks before converting to an order."
    laptop: { src: "/work/niaga-sales-erp/pages/quotation-editor-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/niaga-sales-erp/pages/quotation-editor-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/niaga-sales-erp/pages/quotation-editor-mobile.webp", width: 480, height: 1039 }
  - page: "Credit hold and approval"
    path: "#/orders/SO-2612-0079"
    summary: "An order over the customer's credit limit, with the exposure bar of receivables, open orders and this order against the limit, opened in the release dialog for Finance or the Sales Director."
    laptop: { src: "/work/niaga-sales-erp/pages/credit-hold-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/niaga-sales-erp/pages/credit-hold-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/niaga-sales-erp/pages/credit-hold-mobile.webp", width: 480, height: 1039 }
  - page: "Surat jalan print view"
    path: "#/deliveries/DO-2612-0077/print"
    summary: "The delivery order as an A4 sheet: ship from and to, driver and vehicle, items with pieces, lots and expiry, packages and weight, check boxes and signature blocks, with print CSS."
    laptop: { src: "/work/niaga-sales-erp/pages/delivery-print-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/niaga-sales-erp/pages/delivery-print-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/niaga-sales-erp/pages/delivery-print-mobile.webp", width: 480, height: 1039 }
  - page: "Invoice"
    path: "#/invoices/INV-2612-0017"
    summary: "An invoice from delivered quantities with a sample tax invoice number, due date from NET 30 terms, a part payment, aging bucket, billed lines with DPP and PPN 11 percent, and links to payments."
    laptop: { src: "/work/niaga-sales-erp/pages/invoice-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/niaga-sales-erp/pages/invoice-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/niaga-sales-erp/pages/invoice-mobile.webp", width: 480, height: 1039 }
  - page: "AR aging"
    path: "#/reports/aging"
    summary: "Receivables in current, 1 to 30, 31 to 60, 61 to 90 and over 90 day buckets as a chart and a per-customer table with credit limits, territory filter and CSV export."
    laptop: { src: "/work/niaga-sales-erp/pages/ar-aging-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/niaga-sales-erp/pages/ar-aging-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/niaga-sales-erp/pages/ar-aging-mobile.webp", width: 480, height: 1039 }
  - page: "Targets"
    path: "#/targets"
    summary: "Monthly targets against achievement by salesperson and territory, with pace, projected month end and a commission estimate from the floor, base and accelerated rates."
    laptop: { src: "/work/niaga-sales-erp/pages/targets-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/niaga-sales-erp/pages/targets-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/niaga-sales-erp/pages/targets-mobile.webp", width: 480, height: 1039 }
  - page: "Reports"
    path: "#/reports"
    summary: "Sales by month, week, customer, product, salesperson, territory or category for a chosen period, with charts, share of total and CSV export; margin analysis on its own tab."
    laptop: { src: "/work/niaga-sales-erp/pages/reports-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/niaga-sales-erp/pages/reports-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/niaga-sales-erp/pages/reports-mobile.webp", width: 480, height: 1039 }
galleryLayout: landscape
cover: "/work/niaga-sales-erp/interface-preview.png"
coverAlt: "Niaga Sales ERP on a laptop, an iPad and a phone: the dashboard with revenue month to date against target and a pace line, gross margin, the order-to-cash pipeline, sales by territory and an AR aging chart."
coverCaption: "Captured from the live demo · Seeded synthetic data."
sharingImage: "/work/niaga-sales-erp/interface-preview.png"
---

## The challenge

Many Indonesian distributors of drinks, snacks and household goods still run sales on spreadsheets, chat groups and a separate accounting package. Salespeople quote prices that differ by customer, warehouses ship without knowing what was promised, and finance learns that a customer was over its credit limit only after the goods have left. Cartons, pieces, expiry dates and returns make every number harder to reconcile.

A good order-to-cash system links each document to the one before it, checks credit and discounts before goods are reserved, picks the stock that expires first, and lets every step update stock, receivables and sales targets at once, so sales, warehouse and finance all see the same figures.

## What we built

Niaga Sales ERP is a concept order-to-cash ERP, shown running PT Sinar Niaga Distribusi, an FMCG distributor with distribution centres in Cikarang and Sidoarjo. The company, people, customers, products, prices and documents are fictional, and all data stays in the browser.

- **One linked document flow.** A quotation converts into a sales order, then a delivery with a pick list and a printable surat jalan, an invoice from delivered quantities, payments allocated to invoices and returns that end in a credit note
- **Credit checked before goods move.** Outstanding receivables, uninvoiced open orders and the new order are added and compared with the credit limit; over the limit the order goes on credit hold until Finance or the Sales Director releases it
- **Discounts with an approval rule.** Line and order discounts are compounded, and any line above 10 percent by default waits for the Sales Director
- **Stock by warehouse and lot.** Confirmed orders reserve stock in their warehouse, shortages stay on backorder, and dispatch takes lots earliest expiry first
- **Cartons and pieces.** Every product has a case quantity, lines can be sold by carton or by piece, and stock reads as cartons plus pieces
- **Prices by customer group.** Retail, wholesale and horeca price lists, PPN 11 percent on the tax base and due dates from COD, NET 14 or NET 30 terms
- **Receivables, targets and commission.** AR aging in five buckets, monthly targets per salesperson against invoiced revenue and a commission estimate with a floor, a base rate and an accelerated rate
- **Roles that explain themselves.** Sales Director, Admin, Finance and Salesperson each get their own permissions, and a blocked step names who can do it and offers to switch

## How it works

### Price, then check

The quotation editor prices each line from the customer group's price list, multiplied by the case quantity for cartons, applies line and order discounts and adds PPN 11 percent on the tax base. When the order is created the credit check and the discount rule run, and the order is confirmed, put on credit hold or sent for discount approval.

### Reserve and pick

A confirmed order reserves pieces against stock in its warehouse and leaves any shortage on backorder. Dispatch takes lots in order of expiry, and a received transfer offers new stock to backordered orders in that warehouse, oldest first.

### Invoice and collect

Finance posts an invoice from delivered, uninvoiced quantities with a sample tax invoice number and a due date from the terms. Payments by bank transfer or virtual account are allocated to open invoices with the earliest due date first or by hand, and any remainder stays on account.

### One transaction per step

Every write goes through one module where each action runs in a single IndexedDB transaction across all the business tables, so stock, reservations, credit exposure, receivables, aging, targets and the dashboard always agree.

## Engineering insights

The demo behaves like a real back office because every figure is derived from the same documents.

- **Revenue at invoice.** Revenue is the tax base of posted invoices less the tax base of credit notes, so margin reports, targets and commissions all measure the same number
- **Exposure that includes open orders.** The credit check counts the uninvoiced part of confirmed orders, including PPN, so a customer cannot pass the limit by splitting orders
- **Header discounts carried to lines.** Invoice line nets include the order discount, so margin by product adds up to the invoice tax base
- **Data model and seeded data.** Fourteen IndexedDB tables cover products, stock, lots, customers, quotations, orders, deliveries, invoices, payments, returns, transfers, targets and settings; a seeded PRNG builds 180 customers, stock and lots in both warehouses, documents across every stage from August to December 2026 and monthly targets, against a demo clock fixed at 15 December 2026 so aging reads the same for everyone, and Reset demo data rebuilds it. The app is noindex, with no sitemap, llms.txt or JSON-LD, because it is a signed-in tool
- **Returns that reverse cleanly.** Received returns restock or write off goods, and the credit note reduces the invoice balance, receivables and recognised revenue together

## Design system

A dense, calm interface where amounts line up and status is clear at a glance.

- **Colour.** Deep blue for primary actions, a navy sidebar, teal for paid and delivered, amber for holds and backorders and red for overdue, on a cool grey canvas behind white cards
- **Typography.** IBM Plex Sans throughout, with tabular figures for every number and fluid sizes from clamp()
- **Layouts per device.** On a laptop a full sidebar sits beside dense tables with sticky headers and the open document beside its list; on an iPad the sidebar becomes an icon rail and list and detail become separate screens; on a phone a bottom bar and drawer take over, documents become cards and detail runs in one column with sticky actions such as Approve, Deliver, Invoice and Record payment
- **Components.** A document flow tracker, a credit exposure bar, an aging strip, approval dialogs, a command palette, A4 print views with print CSS, charts and toasts, on a 4 px spacing scale with motion from 150 to 400 ms

## Where this fits

Distributors, wholesalers and principals that sell on credit to many outlets can use the same pattern: one linked flow from quotation to cash that keeps sales, warehouse and finance on the same numbers. See our [business systems](/services/business-systems) and [web apps](/services/web-apps) services, or [talk to us about your order-to-cash process](/contact).
