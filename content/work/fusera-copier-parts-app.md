---
title: "Copier parts matched to the machine, paid for and tracked in one app."
slug: fusera-copier-parts-app
project: "Fusera"
summary: "A shopping app and staff dashboard concept for a fictional Jakarta photocopier spare-parts store, where technicians find parts by machine series, pay by QRIS, virtual account, e-wallet or card, and track the parcel, while staff process orders, book courier pickups, print labels and edit the shop homepage from the same data, built from the store's Figma design for laptop, iPad and phone."
client: ""
industry: "Office equipment retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "React Router", "Dexie", "IndexedDB", "dexie-react-hooks", "Recharts", "lucide-react", "qrcode-generator", "Fontsource", "Cloudflare Workers", "GitHub Pages"]
stackLayers:
  frontend: ["React 19", "TypeScript", "Tailwind CSS 4", "React Router 7 with hash routing", "Recharts", "lucide-react", "Cormorant Garamond Variable", "Inter Variable"]
  backend: []
  data: ["Dexie over IndexedDB", "dexie-react-hooks live queries", "Seeded PRNG demo data"]
  ai: []
  infrastructure: ["Vite 8", "Cloudflare Workers", "GitHub Pages", "Playwright", "axe-core"]
designPalette:
  - name: "Sage"
    hex: "#687a62"
    role: "Primary buttons, active navigation, the admin sidebar and success states"
  - name: "Sage Dark"
    hex: "#4e5d49"
    role: "Text and icons on Sage Light, pressed buttons and the active admin menu item"
  - name: "Sage Light"
    hex: "#e3e8dc"
    role: "Shipped status, soft chips and the illustrated address map"
  - name: "Cream"
    hex: "#f2ede1"
    role: "Info boxes, the search field, footer and table headers"
  - name: "Ivory"
    hex: "#faf7f1"
    role: "Background of every screen"
  - name: "Caramel"
    hex: "#b07d56"
    role: "Discounts, waiting-for-payment states, countdowns and badges"
  - name: "Ink"
    hex: "#2b2a26"
    role: "Main text, dark buttons and the gallery background"
  - name: "Error"
    hex: "#b4533c"
    role: "Sold out, delete, sign out and form errors"
results:
  - value: "48"
    label: "Screens built and captured: 36 in the shopping app, from splash to change password, and 12 in the staff dashboard"
    source: "apps/fusera/showcase.json"
  - value: "64"
    label: "Parts and machines in the catalogue: 14 drum and blade, 11 fuser, 12 toner and developer, 7 roller, 7 gear, 7 electrical and 6 reconditioned copiers"
    source: "apps/fusera/src/db/catalog.ts"
  - value: "144"
    label: "Page designs captured from the live build: 48 screens and states, each at laptop, iPad and phone sizes"
    source: "apps/fusera/showcase.json"
featured: false
order: 8
evidence: ["weaveward-showcase: apps/fusera/README.md", "weaveward-showcase: apps/fusera/showcase.json", "weaveward-showcase: apps/fusera/package.json", "weaveward-showcase: apps/fusera/index.html", "weaveward-showcase: apps/fusera/src/db/schema.ts", "weaveward-showcase: apps/fusera/src/db/catalog.ts", "weaveward-showcase: apps/fusera/src/db/seed.ts", "weaveward-showcase: apps/fusera/src/db/actions.ts", "weaveward-showcase: apps/fusera/src/lib/shipping.ts", "weaveward-showcase: apps/fusera/src/lib/payment.ts", "weaveward-showcase: apps/fusera/src/lib/codes.ts", "weaveward-showcase: apps/fusera/src/shop/query.ts", "weaveward-showcase: apps/fusera/src/admin/import/shopee.ts", "weaveward-showcase: apps/fusera/src/admin/pages/Labels.tsx", "weaveward-showcase: apps/fusera/src/index.css"]
liveUrl: "https://fusera.weaveward.com/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/apps/fusera"
pageDesigns:
  - page: "2.1 Beranda"
    path: "#/"
    summary: "Home with the promo carousel, category row and product rails driven by the admin homepage settings, plus reasons to buy, sample reviews and the newsletter."
    laptop: { src: "/work/fusera-copier-parts-app/pages/home-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/home-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/home-mobile.webp", width: 480, height: 1039 }
  - page: "1.1 Splash"
    path: "#/splash"
    summary: "The sage launch screen with the Fusera wordmark and tagline, moving on to onboarding or the shop after a few seconds."
    laptop: { src: "/work/fusera-copier-parts-app/pages/splash-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/splash-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/splash-mobile.webp", width: 480, height: 1039 }
  - page: "1.2 Onboarding"
    path: "#/onboarding"
    summary: "Three introduction slides over the workshop photos with Mulai Belanja and a link to sign in."
    laptop: { src: "/work/fusera-copier-parts-app/pages/onboarding-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/onboarding-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/onboarding-mobile.webp", width: 480, height: 1039 }
  - page: "1.3 Masuk"
    path: "#/masuk"
    summary: "Sign in with the demo account prefilled, show and hide password, forgotten password and simulated Google and Apple sign-in."
    laptop: { src: "/work/fusera-copier-parts-app/pages/login-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/login-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/login-mobile.webp", width: 480, height: 1039 }
  - page: "1.4 Daftar"
    path: "#/daftar"
    summary: "Registration with name, email, phone, a password rule and the terms checkbox, validated inline."
    laptop: { src: "/work/fusera-copier-parts-app/pages/register-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/register-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/register-mobile.webp", width: 480, height: 1039 }
  - page: "1.5 Lupa password"
    path: "#/lupa-password"
    summary: "Reset link request with the 30-minute validity note and a sent state that says no email leaves the demo."
    laptop: { src: "/work/fusera-copier-parts-app/pages/forgot-password-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/forgot-password-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/forgot-password-mobile.webp", width: 480, height: 1039 }
  - page: "1.6 Akun & profil"
    path: "#/akun"
    summary: "Profile with an editable name and phone, order counts by status and the account menu."
    laptop: { src: "/work/fusera-copier-parts-app/pages/account-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/account-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/account-mobile.webp", width: 480, height: 1039 }
  - page: "1.7 Buku alamat"
    path: "#/akun/alamat"
    summary: "Saved addresses with the primary one outlined, edit, make primary and delete."
    laptop: { src: "/work/fusera-copier-parts-app/pages/addresses-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/addresses-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/addresses-mobile.webp", width: 480, height: 1039 }
  - page: "1.8 Form alamat + peta"
    path: "#/akun/alamat/addr-rumah"
    summary: "Address form under an illustrated street map with a pin that can be dragged or moved with the arrow keys."
    laptop: { src: "/work/fusera-copier-parts-app/pages/address-form-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/address-form-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/address-form-mobile.webp", width: 480, height: 1039 }
  - page: "2.2 Kategori"
    path: "#/kategori"
    summary: "Brand tabs, machine series shortcuts and the seven part categories with live product counts."
    laptop: { src: "/work/fusera-copier-parts-app/pages/categories-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/categories-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/categories-mobile.webp", width: 480, height: 1039 }
  - page: "2.3 Daftar produk"
    path: "#/kategori/drum"
    summary: "Drum and cleaning blade listing with part-type chips, filters and sort kept in the URL, and a filter sidebar from iPad width up."
    laptop: { src: "/work/fusera-copier-parts-app/pages/product-list-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/product-list-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/product-list-mobile.webp", width: 480, height: 1039 }
  - page: "2.4 Pencarian"
    path: "#/cari?q=drum%20ir%205000"
    summary: "Search with live suggestions by machine model, search history, popular searches and recently viewed parts."
    laptop: { src: "/work/fusera-copier-parts-app/pages/search-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/search-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/search-mobile.webp", width: 480, height: 1039 }
  - page: "Hasil pencarian"
    path: "#/cari?q=heat%20roller&hasil=1"
    summary: "Search results for a query, sorted by best sellers, with a link into the full filter set."
    laptop: { src: "/work/fusera-copier-parts-app/pages/search-results-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/search-results-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/search-results-mobile.webp", width: 480, height: 1039 }
  - page: "2.5 Filter & urutkan"
    path: "#/kategori/drum?panel=filter"
    summary: "Filter and sort sheet: sort order, part type, machine brand, compatible series, a two-thumb price range, condition, stock and promo, with the live result count on Terapkan."
    laptop: { src: "/work/fusera-copier-parts-app/pages/filter-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/filter-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/filter-mobile.webp", width: 480, height: 1039 }
  - page: "2.6 Detail produk"
    path: "#/produk/drum-opc-canon-ir-5000-6000"
    summary: "Product page with a swipeable five-angle gallery, condition variants, compatible models, stock, weight and warranty, accordions and a sticky add-to-cart bar."
    laptop: { src: "/work/fusera-copier-parts-app/pages/product-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/product-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/product-mobile.webp", width: 480, height: 1039 }
  - page: "2.7 Galeri foto (zoom)"
    path: "#/produk/drum-opc-canon-ir-5000-6000/galeri?foto=2&zoom=2"
    summary: "Full-screen gallery at 2x zoom with drag to pan, double tap, keyboard arrows and the thumbnail strip."
    laptop: { src: "/work/fusera-copier-parts-app/pages/gallery-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/gallery-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/gallery-mobile.webp", width: 480, height: 1039 }
  - page: "2.8 Wishlist"
    path: "#/wishlist"
    summary: "Saved parts with a + Keranjang button under each card."
    laptop: { src: "/work/fusera-copier-parts-app/pages/wishlist-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/wishlist-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/wishlist-mobile.webp", width: 480, height: 1039 }
  - page: "Semua produk"
    path: "#/produk?merek=canon&urut=terlaris"
    summary: "The full catalogue filtered to Canon and sorted by best sellers, the target of every See all link."
    laptop: { src: "/work/fusera-copier-parts-app/pages/all-products-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/all-products-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/all-products-mobile.webp", width: 480, height: 1039 }
  - page: "3.1 Keranjang"
    path: "#/keranjang"
    summary: "Cart with select all, per-line selection, quantity steppers within stock, delete and the subtotal bar above the tab bar."
    laptop: { src: "/work/fusera-copier-parts-app/pages/cart-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/cart-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/cart-mobile.webp", width: 480, height: 1039 }
  - page: "3.2 Checkout"
    path: "#/checkout"
    summary: "Checkout with the delivery address, selected products, the chosen courier, optional insurance, a note for the seller and the summary."
    laptop: { src: "/work/fusera-copier-parts-app/pages/checkout-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/checkout-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/checkout-mobile.webp", width: 480, height: 1039 }
  - page: "3.3 Pilih pengiriman"
    path: "#/checkout/kurir"
    summary: "Courier choice priced by destination and weight: regular, express and cargo services with delivery windows."
    laptop: { src: "/work/fusera-copier-parts-app/pages/courier-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/courier-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/courier-mobile.webp", width: 480, height: 1039 }
  - page: "3.4 Metode pembayaran"
    path: "#/checkout/pembayaran"
    summary: "Payment method choice: GoPay, ShopeePay, DANA, OVO, QRIS, four bank virtual accounts and card, as text labels."
    laptop: { src: "/work/fusera-copier-parts-app/pages/payment-method-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/payment-method-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/payment-method-mobile.webp", width: 480, height: 1039 }
  - page: "3.5 Pembayaran QRIS"
    path: "#/checkout"
    summary: "QRIS payment with a QR code generated for the exact amount, a live 15-minute countdown, save QR, check status and the demo simulate button."
    laptop: { src: "/work/fusera-copier-parts-app/pages/payment-qris-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/payment-qris-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/payment-qris-mobile.webp", width: 480, height: 1039 }
  - page: "3.6 Virtual account"
    path: "#/checkout"
    summary: "BCA virtual account with copy buttons, a 24-hour countdown and m-BCA, KlikBCA and ATM instructions in accordions."
    laptop: { src: "/work/fusera-copier-parts-app/pages/payment-va-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/payment-va-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/payment-va-mobile.webp", width: 480, height: 1039 }
  - page: "Pembayaran e-wallet"
    path: "#/checkout"
    summary: "GoPay payment request with the open-app step and payment instructions."
    laptop: { src: "/work/fusera-copier-parts-app/pages/payment-ewallet-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/payment-ewallet-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/payment-ewallet-mobile.webp", width: 480, height: 1039 }
  - page: "Pembayaran kartu"
    path: "#/checkout"
    summary: "Card form with Luhn and expiry validation that leads to a 3-D Secure OTP step."
    laptop: { src: "/work/fusera-copier-parts-app/pages/payment-card-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/payment-card-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/payment-card-mobile.webp", width: 480, height: 1039 }
  - page: "Pembayaran kedaluwarsa"
    path: "#/checkout"
    summary: "The expired state after the countdown runs out: the order is cancelled, stock returns and the shopper can reorder."
    laptop: { src: "/work/fusera-copier-parts-app/pages/payment-expired-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/payment-expired-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/payment-expired-mobile.webp", width: 480, height: 1039 }
  - page: "3.7 Pembayaran berhasil"
    path: "#/checkout"
    summary: "Payment confirmation with the order number, method, time, courier and total, stating plainly that nothing was ordered or paid."
    laptop: { src: "/work/fusera-copier-parts-app/pages/payment-success-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/payment-success-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/payment-success-mobile.webp", width: 480, height: 1039 }
  - page: "4.1 Pesanan saya"
    path: "#/pesanan"
    summary: "The shopper's orders with status tabs and the next action on each card: track, pay or buy again."
    laptop: { src: "/work/fusera-copier-parts-app/pages/orders-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/orders-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/orders-mobile.webp", width: 480, height: 1039 }
  - page: "4.2 Detail pesanan"
    path: "#/pesanan/FSR-270106-0012"
    summary: "Order detail with the status banner, resi with copy, address, items, totals, invoice and tracking links and Pesanan Diterima."
    laptop: { src: "/work/fusera-copier-parts-app/pages/order-detail-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/order-detail-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/order-detail-mobile.webp", width: 480, height: 1039 }
  - page: "4.3 Lacak pesanan"
    path: "#/pesanan/FSR-270106-0012/lacak"
    summary: "Courier card with the resi and delivery estimate above the scan timeline from payment to out for delivery."
    laptop: { src: "/work/fusera-copier-parts-app/pages/tracking-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/tracking-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/tracking-mobile.webp", width: 480, height: 1039 }
  - page: "4.4 Riwayat & beli lagi"
    path: "#/riwayat"
    summary: "Parts bought before, each with Beli Lagi at today's price and a review dialog."
    laptop: { src: "/work/fusera-copier-parts-app/pages/history-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/history-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/history-mobile.webp", width: 480, height: 1039 }
  - page: "4.5 Notifikasi"
    path: "#/notifikasi"
    summary: "Transaction and promo notifications with unread highlights that open the related order or page."
    laptop: { src: "/work/fusera-copier-parts-app/pages/notifications-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/notifications-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/notifications-mobile.webp", width: 480, height: 1039 }
  - page: "4.6 Invoice"
    path: "#/pesanan/FSR-270106-0012/invoice"
    summary: "A printable paid invoice with the bill-to address, items, shipping, insurance and payment line."
    laptop: { src: "/work/fusera-copier-parts-app/pages/invoice-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/invoice-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/invoice-mobile.webp", width: 480, height: 1039 }
  - page: "4.7 Hubungi CS (WhatsApp)"
    path: "#/pesanan/FSR-270106-0012?cs=1"
    summary: "Customer service sheet with an editable message prefilled with the order number and items, opening WhatsApp on the demo number."
    laptop: { src: "/work/fusera-copier-parts-app/pages/whatsapp-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/whatsapp-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/whatsapp-mobile.webp", width: 480, height: 1039 }
  - page: "Ubah password"
    path: "#/akun/password"
    summary: "Password change with the letters-and-digits rule and confirmation, validated inline."
    laptop: { src: "/work/fusera-copier-parts-app/pages/change-password-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/change-password-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/change-password-mobile.webp", width: 480, height: 1039 }
  - page: "A1 Login admin"
    path: "#/admin/masuk"
    summary: "Staff sign-in for Admin and Gudang roles beside the sage-tinted workshop photo."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-login-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-login-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-login-mobile.webp", width: 480, height: 1039 }
  - page: "A2 Dashboard"
    path: "#/admin"
    summary: "Today's KPIs, the live incoming orders table, seven-day sales chart and low-stock parts."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-dashboard-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-dashboard-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-dashboard-mobile.webp", width: 480, height: 1039 }
  - page: "A3 Produk"
    path: "#/admin/produk"
    summary: "Product table with visibility tabs, search by name or SKU, filters, show or hide toggles, edit and delete."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-products-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-products-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-products-mobile.webp", width: 480, height: 1039 }
  - page: "A4 Tambah / edit produk"
    path: "#/admin/produk/heat-roller-canon-ir-5000-6000"
    summary: "Product editor with photos, category, brand, description, compatible models, a variants and prices table, weight and dimensions and validation."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-product-edit-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-product-edit-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-product-edit-mobile.webp", width: 480, height: 1039 }
  - page: "A5 Import dari Shopee"
    path: "#/admin/produk/import"
    summary: "Shopee CSV import in three steps: upload or sample file, column mapping and a validated preview, then import into the catalogue."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-import-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-import-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-import-mobile.webp", width: 480, height: 1039 }
  - page: "A6 Pesanan"
    path: "#/admin/pesanan?status=processing"
    summary: "Orders by status with counts, a date range, search, row selection and bulk process, pickup, label and cancel actions."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-orders-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-orders-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-orders-mobile.webp", width: 480, height: 1039 }
  - page: "A7 Detail pesanan"
    path: "#/admin/pesanan/FSR-270108-0012"
    summary: "An order waiting to be processed: status actions, items and totals, customer and address with WhatsApp, payment details and the status log."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-order-detail-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-order-detail-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-order-detail-mobile.webp", width: 480, height: 1039 }
  - page: "A8 Pengiriman"
    path: "#/admin/pengiriman"
    summary: "Parcels to ship, awaiting pickup, on the road and delivered, with pickup requests, manual resi entry and the pickup schedule by courier."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-shipping-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-shipping-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-shipping-mobile.webp", width: 480, height: 1039 }
  - page: "A9 Cetak resi"
    path: "#/admin/pengiriman/resi"
    summary: "Printable shipping labels with Code 128 barcodes, recipient and sender blocks and label size and content settings."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-labels-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-labels-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-labels-mobile.webp", width: 480, height: 1039 }
  - page: "A10 Laporan penjualan"
    path: "#/admin/laporan"
    summary: "Daily and monthly sales with KPIs against the previous period, a revenue chart, best sellers and CSV export."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-reports-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-reports-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-reports-mobile.webp", width: 480, height: 1039 }
  - page: "A11 Kelola beranda"
    path: "#/admin/beranda"
    summary: "Promo banners, category order and product rails that the shop home reads live, with reorder, toggles and edit dialogs."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-homepage-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-homepage-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-homepage-mobile.webp", width: 480, height: 1039 }
  - page: "A12 Pengguna & hak akses"
    path: "#/admin/pengguna"
    summary: "Staff accounts with roles, last login and status, invitations, and the permissions matrix for Admin and Gudang."
    laptop: { src: "/work/fusera-copier-parts-app/pages/admin-users-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/fusera-copier-parts-app/pages/admin-users-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/fusera-copier-parts-app/pages/admin-users-mobile.webp", width: 480, height: 1039 }
galleryLayout: landscape
cover: "/work/fusera-copier-parts-app/interface-preview.png"
coverAlt: "Fusera on a laptop, an iPad and a phone: the shop home with the FUSERA wordmark, a search field for drums, rollers, toner and machine types, a dark promo carousel for original drums and blades, and a row of part categories drawn as illustrations on cream tiles."
coverCaption: "Captured from the running app · Synthetic demo data."
sharingImage: "/work/fusera-copier-parts-app/interface-preview.png"
---

## The challenge

Photocopier technicians and office managers in Indonesia buy spare parts by machine model: a drum that fits a Canon iR 5000 will not fit a Ricoh MP 2014. Most shops sell through marketplace listings and WhatsApp chats, so buyers guess at compatibility, wait for a reply to learn the shipping cost and send a transfer receipt to prove payment.

A good parts store has to let a buyer start from the machine, see straight away whether a part is original, compatible or reconditioned and in stock, pay the way Indonesians pay, and follow the parcel. Behind the counter, staff need to process orders, book pickups and print labels without retyping anything, and bring over a catalogue that already lives on Shopee.

## What we built

Fusera is a concept customer app and staff dashboard for a fictional spare-parts store in Jakarta Selatan that sells parts for Canon, Fuji Xerox, Konica Minolta and Ricoh copiers. The interface implements the store's Figma design, 30 phone screens and 12 admin screens, in Indonesian as the design specifies. The business, people, products, prices and orders are fictional, all data stays in the browser, and no money moves.

- **Shopping by machine.** Categories by brand and machine series, part-type chips, and a filter sheet for brand, compatible series, part type, a two-thumb price range, condition, stock and promo, with every filter kept in the URL
- **Search that knows model numbers.** Queries such as "drum ir 5000" match names, part types, SKUs and compatible model lists, with suggestions, search history and recently viewed parts
- **Product pages for technicians.** Condition variants, compatible models, stock, weight and warranty, plus a five-angle gallery with zoom, drag to pan and keyboard control
- **Every way to pay.** QRIS with a generated code and a 15-minute countdown, BCA, Mandiri, BNI and BRI virtual accounts with per-bank steps, GoPay, ShopeePay, DANA and OVO, and card with a 3-D Secure OTP step, all clearly simulated
- **Orders that keep the buyer informed.** Status tabs, a tracking timeline, a printable invoice, buy again at today's price and a WhatsApp message prefilled with the order number and items
- **A dashboard for the shop floor.** Today's figures, live incoming orders, bulk processing, pickup batches by courier, printable shipping labels, sales reports with CSV export and a permissions matrix for the Admin and Gudang roles
- **Shopee import and homepage control.** A Shopee CSV import with column mapping and row checks, and banner, category and rail settings that change the shop home as soon as they are saved

## How it works

### Two apps, one database

The shop and the dashboard read and write the same IndexedDB through Dexie, and dexie-react-hooks re-render each screen when the data changes. An order paid in the shop appears in the incoming orders table at once, and hiding a rail in the dashboard removes it from the shop home without a reload.

### One shipping module

A single module prices JNE, J&T, SiCepat, AnterAja, GoSend and J&T Cargo by destination zone (Jakarta, Jabodetabek, Java and outside Java) and billable weight. It decides which services reach an address, such as GoSend only in Jakarta before the 15.00 pickup and cargo for whole machines, and it feeds checkout, tracking, pickup batches and label resi numbers.

### Payment codes that are real

The QRIS code carries an EMVCo-style payload with the amount and a CRC-16 checksum, drawn with qrcode-generator; only the merchant ID is fictional. Card numbers are checked with the Luhn algorithm and the expiry date before the OTP step, and the label barcodes are Code 128 drawn as inline SVG.

### Shopee import in three steps

Staff upload a CSV exported from the Shopee Seller Centre, or use the bundled sample, map its columns, and see each row checked for missing weight, missing price and duplicate SKU before the valid rows are imported into the catalogue.

## Engineering insights

The demo reads like a working shop because every screen draws on the same seeded records.

- **Data model and seeded data.** Twelve IndexedDB tables cover products, categories, banners, rails, addresses, customers, orders, cart, wishlist, notifications, staff and settings; on first load a seeded PRNG writes 64 parts and machines with compatibility lists, 41 customers and about 400 orders over 100 days, with statuses that follow each order's age. The app is noindex, with no sitemap, llms.txt or JSON-LD, because it is a signed-in tool
- **A stable story on any day.** Dates are generated relative to the current time, so today's orders always wait for payment or processing and yesterday's wait for pickup, while screenshots pin the clock to a fixed Friday afternoon
- **Stock that follows the order.** Checkout reserves stock for an unpaid order, and an expired payment cancels the order and returns the stock
- **Native dialogs.** Every sheet, drawer and modal is a native dialog element, so focus is trapped, Escape closes it and focus returns to the opener

## Design system

A calm, editorial interface in sage and ivory taken straight from the Figma styles.

- **Colour.** Sage for primary actions and the admin sidebar, ivory screens with cream panels, caramel for discounts and payment countdowns and a warm red for errors, with darker text variants so small text passes WCAG AA
- **Typography.** Cormorant Garamond Variable for display headings and the widely tracked wordmark, Inter Variable for titles, body text, prices and labels
- **Layouts per device.** On a phone the shop is the Figma screens with a bottom tab bar and sticky action bars; on an iPad the catalogue gains a filter sidebar and a side cart sheet; on a laptop it becomes a full storefront with a promo bar, header search, category tabs, hero carousel, product rails and footer. The dashboard keeps its 248 px sidebar on a laptop, collapses to an icon rail on an iPad and becomes a top bar with a drawer and card lists on a phone
- **Components.** Product illustrations on cream tiles, chips, toggles, steppers, payment and courier cards, timelines, labels and charts, with 2 px radii for controls, 4 px for app cards and 6 px for admin cards, and motion that stops when the device asks for reduced motion

## Where this fits

Parts and equipment suppliers who sell by model number can use the same pattern: a catalogue organised around the customer's machine, payment and shipping built in, and one back office that runs the shop from the same data. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, more work in [retail](/industries/retail), or [talk to us about your online store](/contact).
