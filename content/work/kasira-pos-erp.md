---
title: "One counter for selling, stock and settling up."
slug: kasira-pos-erp
project: "Kasira POS"
summary: "A point-of-sale and inventory ERP concept for multi-outlet cafes and retail, where every sale deducts recipe stock, earns loyalty points and lands in the open shift and reports, designed for laptop, iPad and phone."
client: ""
industry: "Food and beverage"
industrySlug: food-beverage
services: [business-systems, web-apps]
portfolioGroup: business-systems
year: 2026
status: "Concept"
stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "React Router", "Dexie", "IndexedDB", "dexie-react-hooks", "Recharts", "lucide-react", "uqr", "GitHub Pages"]
stackLayers:
  frontend: ["React 19", "TypeScript", "Tailwind CSS 4", "React Router 7 with hash routing", "Recharts", "lucide-react", "Inter Variable"]
  backend: []
  data: ["Dexie over IndexedDB", "dexie-react-hooks live queries", "Seeded PRNG demo data"]
  ai: []
  infrastructure: ["Vite 8", "GitHub Pages", "Playwright", "axe-core"]
designPalette:
  - name: "Emerald"
    hex: "#059669"
    role: "Brand accent, charts, focus rings and selected states"
  - name: "Emerald 700"
    hex: "#047857"
    role: "Filled buttons, links and brand text"
  - name: "Slate 900"
    hex: "#0f172a"
    role: "Sidebar, headings and the dark sales hero"
  - name: "Slate 600"
    hex: "#475569"
    role: "Secondary text"
  - name: "Canvas"
    hex: "#f5f7fa"
    role: "Page background behind white cards"
  - name: "Mint"
    hex: "#ecfdf5"
    role: "Selected options and success"
  - name: "Amber 700"
    hex: "#b45309"
    role: "Low stock and warnings"
  - name: "Red 700"
    hex: "#b91c1c"
    role: "Refunds, errors and destructive actions"
results:
  - value: "60"
    label: "Days of seeded trading history across two outlets, with two shifts a day per outlet"
    source: "apps/kasira-pos/src/db/seed.ts"
  - value: "300"
    label: "Seeded loyalty members with tiers, points and spend"
    source: "apps/kasira-pos/src/db/seed.ts"
  - value: "19"
    label: "IndexedDB tables, from products and recipes to shifts, transfers and the stock movement ledger"
    source: "apps/kasira-pos/src/db/schema.ts"
featured: false
order: 450
evidence: ["weaveward-showcase: apps/kasira-pos/README.md", "weaveward-showcase: apps/kasira-pos/showcase.json", "weaveward-showcase: apps/kasira-pos/package.json", "weaveward-showcase: apps/kasira-pos/index.html", "weaveward-showcase: apps/kasira-pos/src/db/schema.ts", "weaveward-showcase: apps/kasira-pos/src/db/seed.ts", "weaveward-showcase: apps/kasira-pos/src/db/actions.ts", "weaveward-showcase: apps/kasira-pos/src/lib/pricing.ts", "weaveward-showcase: apps/kasira-pos/src/lib/qris.ts", "weaveward-showcase: apps/kasira-pos/src/ui/overlay.tsx"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/kasira-pos/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/apps/kasira-pos"
pageDesigns:
  - page: "Dashboard"
    path: "#/"
    summary: "Today's sales against last week, period KPIs with gross margin, sales by hour, top products, payment mix and low-stock alerts, filterable by outlet and date range."
    laptop: { src: "/work/kasira-pos-erp/pages/dashboard-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/dashboard-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/dashboard-mobile.webp", width: 480, height: 1039 }
  - page: "Register"
    path: "#/register"
    summary: "The selling screen: category tabs, a photo product grid (a list on phones), search with SKU and barcode entry, live promotions and the order panel with order type, member and totals."
    laptop: { src: "/work/kasira-pos-erp/pages/register-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/register-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/register-mobile.webp", width: 480, height: 1039 }
  - page: "Payment dialog"
    path: "#/register"
    summary: "Taking payment for a dine-in order with modifiers and a member attached, showing the QRIS code generated for the exact amount next to cash, card, e-wallet and split options."
    laptop: { src: "/work/kasira-pos-erp/pages/payment-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/payment-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/payment-mobile.webp", width: 480, height: 1039 }
  - page: "Receipt"
    path: "#/register"
    summary: "The sale completed with a QRIS and cash split payment: change due, points earned and the 80 mm receipt preview that prints with print CSS."
    laptop: { src: "/work/kasira-pos-erp/pages/receipt-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/receipt-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/receipt-mobile.webp", width: 480, height: 1039 }
  - page: "Orders"
    path: "#/orders"
    summary: "Order history across both outlets with search and filters, a detail drawer, receipt reprint and full or partial refunds with optional restock."
    laptop: { src: "/work/kasira-pos-erp/pages/orders-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/orders-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/orders-mobile.webp", width: 480, height: 1039 }
  - page: "Shifts"
    path: "#/shifts"
    summary: "The open cash drawer with float, cash in and out and expected cash, closing by denomination count with variance, and the shift history with printable reports."
    laptop: { src: "/work/kasira-pos-erp/pages/shifts-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/shifts-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/shifts-mobile.webp", width: 480, height: 1039 }
  - page: "Products"
    path: "#/products"
    summary: "Menu and retail catalogue with cost and margin, a product editor with recipe, modifiers, outlet availability and photo, plus categories and modifier groups."
    laptop: { src: "/work/kasira-pos-erp/pages/products-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/products-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/products-mobile.webp", width: 480, height: 1039 }
  - page: "Inventory"
    path: "#/inventory"
    summary: "Stock per outlet with thresholds and value, adjustments with reasons, transfers between outlets, stock counts with variance and the movement ledger."
    laptop: { src: "/work/kasira-pos-erp/pages/inventory-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/inventory-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/inventory-mobile.webp", width: 480, height: 1039 }
  - page: "Purchasing"
    path: "#/purchasing"
    summary: "Purchase orders from draft to sent, partially received and received, with goods receiving that raises stock and re-weights moving-average cost, plus suppliers."
    laptop: { src: "/work/kasira-pos-erp/pages/purchasing-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/purchasing-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/purchasing-mobile.webp", width: 480, height: 1039 }
  - page: "Customers"
    path: "#/customers"
    summary: "Loyalty members with tiers, points and spend, quick create, and a profile with purchase history and a points ledger."
    laptop: { src: "/work/kasira-pos-erp/pages/customers-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/customers-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/customers-mobile.webp", width: 480, height: 1039 }
  - page: "Promotions"
    path: "#/promotions"
    summary: "Happy hour, buy X get Y and bundle rules with schedules, outlets and 30-day impact, applied automatically in the register."
    laptop: { src: "/work/kasira-pos-erp/pages/promotions-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/promotions-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/promotions-mobile.webp", width: 480, height: 1039 }
  - page: "Reports"
    path: "#/reports"
    summary: "Sales by day, product, category, payment method and staff, an hour heatmap, gross profit and a PPN summary, each with CSV export."
    laptop: { src: "/work/kasira-pos-erp/pages/reports-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/reports-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/reports-mobile.webp", width: 480, height: 1039 }
  - page: "Settings: roles"
    path: "#/settings/roles"
    summary: "The permissions matrix for owner, manager and cashier, alongside outlet, tax and service, receipt, staff and reset demo data settings."
    laptop: { src: "/work/kasira-pos-erp/pages/settings-roles-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kasira-pos-erp/pages/settings-roles-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kasira-pos-erp/pages/settings-roles-mobile.webp", width: 480, height: 1039 }
galleryLayout: landscape
cover: "/work/kasira-pos-erp/interface-preview.png"
coverAlt: "Kasira POS on a laptop, an iPad and a phone: the dashboard for Lumbung Roti & Kopi with a dark card showing the last trading day's net sales against last week, cards for net sales, transactions, average basket and gross margin, and a sales by hour chart."
coverCaption: "Captured from the live demo · Seeded synthetic data."
sharingImage: "/work/kasira-pos-erp/interface-preview.png"
---

## The challenge

Cafes and shops in Indonesia with more than one outlet often run the till in one app, stock in a spreadsheet and the cash count on paper. Owners learn their margin at the end of the month, ingredients run out without warning, and a refund or a discount can leave the cash drawer and the reports out of step.

A good point-of-sale system has to be fast at the counter on a tablet, take every way Indonesians pay, from cash to QRIS and e-wallets, and let one sale update stock, loyalty, the shift and the books at once. Managers need control over discounts and refunds without slowing the cashier down.

## What we built

Kasira POS is a concept point-of-sale and inventory ERP, shown running Lumbung Roti & Kopi, a cafe and bakery with outlets in Kemang (Jakarta) and Jalan Riau (Bandung). The business, staff, products, prices and orders are fictional, all data stays in the browser, and no money moves.

- **A register built for touch.** Category tabs, a photo grid, SKU and barcode entry, modifiers for size, sugar, milk and extras, held tickets, member lookup and keyboard shortcuts such as F2 to search and F8 to pay
- **Every way to pay.** Cash with change, a QRIS code generated for the exact amount, card with an approval code, e-wallets and split payments, followed by an 80 mm receipt that prints on its own
- **Promotions that apply themselves.** Happy hour, buy 2 get 1 and bundle prices run automatically by outlet, weekday and time window
- **Stock that follows the sale.** Every sale deducts its recipe ingredients, with transfers between outlets, stock counts with variance and purchase orders whose receiving re-weights the moving-average cost
- **Shifts that balance.** Open with a float, record cash in and out, then close by counting denominations against the expected cash, with a printable shift report
- **Roles with limits.** Owner, manager and cashier with a permissions matrix; discounts above the limit and refunds ask for a manager PIN
- **Reports that reconcile.** Sales by day, product, category, payment and staff, an hour heatmap, gross profit and a PPN summary, each with CSV export

## How it works

### One pricing engine

A single module prices a cart in a fixed order: modifiers, then happy hour, buy X get Y and bundles, then line and order discounts and points redemption, then the dine-in service charge and PPN 11 percent. Every discount, service and tax amount is allocated back to the lines, so refunds and reports reconcile to the rupiah.

### One sale, many writes

Completing a sale writes the order, deducts recipe ingredients or the retail item with a ledger row for each movement, updates the member's points and spend and clears a resumed held ticket. The shift, the dashboard and the reports all read the same orders.

### A real QRIS payload

The QRIS code carries an EMVCo-style payload with the amount and a CRC-16 checksum, rendered as an inline SVG QR code; only the merchant ID is fictional, and the approval itself is simulated.

### Live data in the browser

Dexie stores everything in IndexedDB and dexie-react-hooks re-render each screen when the data changes, so a sale at the register shows up on the dashboard, in inventory and in the shift without a reload.

## Engineering insights

The demo behaves like a real back office because every figure comes from the same records.

- **Allocation, not rounding.** Order-level discounts, service and tax are spread across lines by weight, so a partial refund returns exactly what that line paid
- **Cost that moves with purchases.** Receiving a purchase order raises stock and re-weights the moving-average cost across both outlets, so gross margin follows the price actually paid
- **Data model and seeded data.** Nineteen IndexedDB tables cover outlets, staff, products, modifier groups, ingredients, stock, the movement ledger, transfers, counts, suppliers, purchase orders, customers, orders, held tickets, shifts and promotions; on first load a seeded PRNG generates 70 menu and retail items, 25 ingredients with recipes, 6 suppliers, 300 members and 60 days of history, about 3,000 orders, and a reset in Settings rebuilds it. The app is noindex, with no sitemap, llms.txt or JSON-LD, because it is a signed-in tool
- **A trading day that ends at 06.00.** The business day rolls over in the morning, not at midnight, so a late shift stays on the day it belongs to
- **Native dialogs.** Every modal, drawer and sheet is a native dialog element, so focus is trapped, Escape closes it and focus returns to the opener

## Design system

A quiet, dense interface where amounts are easy to read at a glance.

- **Colour.** Emerald for accents and charts, a darker emerald for filled controls so white text passes AA, a slate sidebar and white cards on a cool grey canvas, with amber for low stock and red for refunds
- **Typography.** Inter Variable throughout, with tabular figures for every amount and fluid display sizes from clamp()
- **Layouts per device.** On a laptop a full sidebar sits beside the register and its cart panel; on an iPad the sidebar becomes an icon rail and the cart stays beside the grid in landscape but slides over in portrait; on a phone a bottom bar and drawer replace the rail, the register becomes a product list with a floating cart button and a full-height cart sheet, and tables become card lists
- **Components.** Payment, modifier and PIN dialogs, a denomination counter, a permissions matrix, charts, toasts and designed empty, loading and error states, on a 4 and 8 px spacing scale with motion from 150 to 320 ms that stops when the device asks for reduced motion

## Where this fits

Cafes, bakeries, restaurants and shops with several outlets can use the same pattern: one register whose sales flow straight into stock, loyalty, shifts and reports. See our [business systems](/services/business-systems) and [web apps](/services/web-apps) services, more work in [food and beverage](/industries/food-beverage), or [talk to us about your point of sale](/contact).
