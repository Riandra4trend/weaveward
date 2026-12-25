# Marketplace foundation

The marketplace sells Figma designs (as `.fig` files) and source code (as ZIP files) for Weaveward projects and templates at `/marketplace`, takes payment through Midtrans Snap, and delivers through email attachments and signed downloads. This document describes the shared foundation that the storefront, checkout, customer account and admin slices build on. It contains no pages of its own.

Everything server side is importable from `@/lib/marketplace` (the barrel imports `server-only`). Pure modules (`constants`, `schema`, `pricing`, `order-status`, `midtrans-signature`, `crypto`, `download-token`, `delivery-files`, `seed`) can also be imported by path from scripts and tests.

## Runtime and storage

| Concern | Cloudflare Workers | Plain Node (`next dev`, scripts, tests) |
|---|---|---|
| Database | D1 binding `LEADS_DB`, migration `migrations/0003_marketplace.sql` | `node:sqlite` file `.data/marketplace.sqlite` (or `MARKETPLACE_DATA_DIR`). Every file in `migrations/` is applied once and recorded in `mp_local_migrations` |
| Files | R2 binding `MARKETPLACE_FILES` (bucket `weaveward-marketplace-files`, previews `weaveward-marketplace-files-preview`) | `.data/marketplace-files/` (or `MARKETPLACE_FILES_DIR`), with a `.meta.json` file beside each object |
| Missing binding | `503` through `EMarketplaceError` | not applicable |

- `marketplaceEnvironment()` in `src/lib/marketplace/environment.ts` follows the CMS pattern: Cloudflare context when present, `process.env` in Node, `503` inside Workers without a context
- `marketplaceDatabase(): Promise<TMarketplaceDatabase>` in `src/lib/marketplace/database/index.ts` returns D1, the cached local SQLite database, or throws `503`. `node:sqlite` is imported lazily because it does not exist in `workerd`
- `TMarketplaceDatabase` (`database/types.ts`) is the D1 shape: `prepare(sql).bind(...).first/all/run` plus an atomic `batch(statements)`. `sqliteMarketplaceDatabase(db)` adapts a `DatabaseSync` to it
- `marketplaceFileStorage(): TMarketplaceFileStorage` in `storage/index.ts` returns R2 or the local folder, wrapped by the storage cap (below). The interface is `put({ key, contentType, bytes })`, `get(key)` (with a `ReadableStream` body), `head(key)` and `delete(key)`. Keys are validated by `fileKeySchema` (lowercase segments, no `..`)
- Tests use `openMarketplaceTestDatabase()` and `TEST_NOW` from `src/lib/marketplace/test-database.ts`: an in-memory database with every migration and the seed rows

All repository functions take the database first and an explicit `now` (milliseconds) last, so they are deterministic in tests. Money is always an integer number of rupiah (`*_idr`), because Midtrans charges IDR only.

## Storage cap

R2 stays inside its free 10 GB: new files are refused once the stored total would pass `MARKETPLACE_STORAGE_CAP.BYTES` (9.6 GiB, `Math.floor(9.6 * 1024 ** 3)` bytes, in `constants/runtime.ts`).

- Migration `0005_storage_usage.sql` adds `mp_storage_objects` (`key` primary key, `size` in bytes, `created_at`), one row per stored object. There is no backfill: production started with an empty bucket, and objects stored before the migration are not counted
- `createCappedFileStorage(storage, database, clock, capBytes?)` in `storage/capped.ts` wraps the R2 or local storage. Every `put` first runs one query (`STORAGE_SQL.USAGE` in `storage/quota.ts`) for the stored total and the current size of that key, then checks `projectedStorageBytes(usage, size) = total - existing + size` with `fitsStorageCap(projected)` (a total equal to the cap is allowed). Replacing a key therefore counts only the size change. Over the cap it logs `marketplace.storage_cap_reached` and throws `marketplaceStorageFull(capGigabytes)`: an `EMarketplaceStorageError` with code `STORAGE_FULL`, status `507` and `MARKETPLACE_MESSAGE.ERROR.STORAGE_FULL`, which the admin upload panels show as is. After a successful write the row is upserted by key; `delete` removes the object, then the row
- Local file storage uses the same guard against the local SQLite database, so `next dev` refuses uploads the way production does
- The check and the write are not one transaction. Two uploads at the same moment can both pass, which is acceptable for a single owner uploading through the admin
- `readStoredBytes(db)` (`storage/usage.ts`) feeds the admin overview

## Environment keys

All are listed, empty, in `.env.example` and `.dev.vars.example`. Names are constants in `MARKETPLACE_ENV_KEY`.

| Key | Use |
|---|---|
| `MIDTRANS_SERVER_KEY` | Secret, scoped. Needs Snap Write (transaction creation) and Core API Read (Status API). Never used for notification signatures |
| `MIDTRANS_SIGNATURE_SECRET_KEY` | Secret. The Signature Secret Key from the Midtrans dashboard (Access Keys, keys changed on 28 Oct 2026); verifies notification `signature_key`. Without it notifications get `503` so Midtrans retries, while order page sync keeps working |
| `MIDTRANS_SIGNATURE_SECRET_KEY_PREVIOUS` | Optional. The old Signature Secret Key during a rotation; notifications signed with either key are accepted. Clear it once rotation is done |
| `MIDTRANS_CLIENT_KEY` | Public Snap client key passed to `snap.js` |
| `MIDTRANS_ENVIRONMENT` | `sandbox` or `production` (`MIDTRANS_ENVIRONMENT` constant) |
| `MIDTRANS_DANA_ENABLED` | `true` when DANA is activated on the Midtrans merchant account; adds DANA to the e-wallet group |
| `RESEND_API_KEY` | Shared with the contact form |
| `MARKETPLACE_EMAIL_FROM` | Sender on `send.weaveward.com` |
| `MARKETPLACE_NOTIFICATION_EMAIL` | Owner address for manual tasks |
| `MARKETPLACE_DOWNLOAD_SECRET` | Secret for HMAC-SHA256 signed download tokens |
| `MARKETPLACE_ORDER_SECRET` | Secret for the HMAC-SHA256 guest order access token (`?access=`) on order pages and order APIs |
| `MARKETPLACE_DATA_DIR` | Node only: folder holding `marketplace.sqlite` (default `.data`) |
| `MARKETPLACE_FILES_DIR` | Node only: local file storage (default `.data/marketplace-files`) |
| `MARKETPLACE_TEMPLATE_PREVIEWS_LIVE` | `true` once `templates.weaveward.com` is deployed. Until then product pages hide the Live demo button for live demo URLs on that host (the in-page device previews stay); the stored URLs are kept |

The Content Security Policy already allows `app.midtrans.com`, `app.sandbox.midtrans.com`, `api.midtrans.com` and `api.sandbox.midtrans.com` for scripts, frames, connections and images.

## Tables

All tables are prefixed `mp_`; timestamps are integer milliseconds.

| Table | Holds |
|---|---|
| `mp_categories` | Category slug, name, description, order. Seeded: e-commerce, company-profile, web-application, business-website, booking, 3d-experience, business-app |
| `mp_products` | Catalog entry: slug (unique), copy, category, `source` existing or template, `study_slug`, `status` draft, published or archived, featured, sort order, thumbnail, preview, gallery, stack, tags and palette JSON, live demo, optional Figma view link `figma_url`, `figma_status` and `source_status` (available, pending, review, unavailable), `design_object_key` and `design_file_size` for the `.fig` file, repo URL, `source_object_key` and `source_file_size` for the ZIP, review notes, popularity, `published_at` |
| `mp_prices` | One base price per product and option (design, source, bundle), unique per pair |
| `mp_licenses` | Tiers personal, commercial, extended, agency with `multiplier_bp`, summary and terms. Seeded with 10000, 15000, 30000, 50000 |
| `mp_customers`, `mp_customer_sessions`, `mp_auth_tokens` | Accounts (email unique, case-insensitive), server-side sessions, hashed single-use verify and reset tokens |
| `mp_discounts` | Codes (case-insensitive), percent in basis points or fixed IDR, minimum subtotal, redemption cap, window, active flag |
| `mp_orders`, `mp_order_items` | Public order number, customer or guest email, status, subtotal, discount and total, Midtrans fields; items snapshot product name, option, license, multiplier, base and unit price, quantity |
| `mp_payment_events` | Every Midtrans notification or status sync, unique on `(transaction_id, transaction_status)`, with `signature_valid` and the raw JSON |
| `mp_entitlements` | What a buyer may receive per order item: `design` or `source`, pending, granted or revoked |
| `mp_deliveries` | Delivery tasks per entitlement or order: channel `email` or `download`, kind `receipt`, `design_file`, `source_file` or `bundle`, status (pending, sent, failed, manual, skipped), attempts, last error |
| `mp_email_log` | Every email attempt, including `skipped` when email is not configured, with `attachment_count` and `attachment_bytes` (both 0 when only links were sent) |
| `mp_product_releases` | Version history and notes per product |
| `mp_rate_limits` | Rate-limit reservations by bucket |
| `mp_storage_objects` | Stored file objects and their sizes in bytes, for the storage cap |

The admin-editable license terms seeded by the migration are a starting point; the owner should review them before launch.

## Design and source files

- The design deliverable is a Figma `.fig` file. Buyers import it in Figma (Drafts, then Import, or drag the file into Figma). The source deliverable is a ZIP. Both live in file storage (R2 or the local folder) under keys validated by `fileKeySchema`, recorded on the product as `design_object_key` and `source_object_key` with sizes in bytes
- `figma_url` is an optional view link. Show it only to buyers who hold a granted design entitlement, never on public pages
- An option is available only when its status is `available` and its file is uploaded; until then products stay draft or show the option as unavailable
- Delivery: emails attach the files when their combined size is at most 15 MB and always include signed download links (72h, re-issuable). Attachment use is recorded in `mp_email_log`

## Constants (`src/lib/marketplace/constants/`)

- `product.ts`: `PRODUCT_STATUS`, `PRODUCT_SOURCE`, `ASSET_STATUS`, `PURCHASE_OPTION`, `LICENSE_TIER`, `CATEGORY_SLUG`, `DEVICE_CAPTURE`, `PRODUCT_LIMIT`, `BASIS_POINTS`, each with its `T` union and list
- `order.ts`: `ORDER_STATUS`, `ORDER_NUMBER`, `CUSTOMER_STATUS`, `TOKEN_PURPOSE`, `DISCOUNT_KIND`, `ENTITLEMENT_KIND` (design, source), `ENTITLEMENT_STATUS`, `DELIVERY_CHANNEL` (email, download), `DELIVERY_KIND` (receipt, design_file, source_file, bundle), `DELIVERY_STATUS`, `EMAIL_STATUS`, `EMAIL_TEMPLATE` (verify_email, reset_password, order_receipt, file_delivery, product_update, owner_task), `PAYMENT_EVENT_ORIGIN`
- `catalog.ts`: `CATALOG_FILTER` (e-commerce, company-profile, web-application, existing, template, design, source, bundle), the lookups `CATALOG_FILTER_CATEGORIES`, `CATALOG_FILTER_SOURCES`, `CATALOG_FILTER_OPTIONS`, `CATALOG_SORT` (featured, popular, newest, price-asc, price-desc), `CATALOG_PAGING`
- `pricing.ts`: `PRICE_PROFILE`, `DEFAULT_PRICES_IDR`, `DEFAULT_LICENSE_MULTIPLIER_BP`, `ORDER_LIMIT`
- `midtrans.ts`: `MIDTRANS_ENVIRONMENT`, `MIDTRANS_ORIGIN`, `MIDTRANS_PATH`, `MIDTRANS_TRANSACTION_STATUS`, `MIDTRANS_FRAUD_STATUS`
- `runtime.ts`: `MARKETPLACE_ENV_KEY`, `MARKETPLACE_COOKIE` (`weaveward_mp` session, `weaveward_mp_cart`), `MARKETPLACE_SESSION`, `MARKETPLACE_TOKEN_LIFETIME_MS` (verify 24h, reset 1h, download 72h), `MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES` (15 MB), `MARKETPLACE_STORAGE_CAP` (9.6 GiB), `MARKETPLACE_LOCAL`, `MARKETPLACE_RATE_LIMIT`, `MARKETPLACE_RATE_BUCKET`
- `log-event.ts`: `MARKETPLACE_LOG_EVENT` for `logger`

Copy lives in `src/messages/marketplace/` (`MARKETPLACE_MESSAGE.CATALOG`, `.ORDER`, `.ERROR`, `.SEED`); add new feature files there and register them in `message.ts`.

## Schemas and types (`src/lib/marketplace/schema/`)

Each input has a zod schema, a `z.infer` type and, where defaults exist, a `...Values` type for `z.input`.

- `product.ts`: `slugSchema`, `productInputSchema` (`TProductInput`, `TProductInputValues`), `productUpdateSchema` (`TProductUpdate`, no defaults), `catalogQuerySchema` (`TCatalogQueryInput`, `TCatalogQuery`), `priceInputSchema`; records `TMarketplaceProduct`, `TMarketplacePrice`, `TMarketplaceProductListing` (product plus `prices` and `fromPriceIdr`), `TCatalogPage`
- `media.ts`: `productPreviewSchema` (key, name, path, laptop, tablet, mobile captures), `galleryImageSchema`, `paletteSwatchSchema`, `httpsUrlSchema`, `localPathSchema`
- `commerce.ts`: `licenseUpdateSchema`, `categoryInputSchema`, `categoryUpdateSchema`, `discountCodeSchema`, `discountInputSchema`; records `TMarketplaceLicense`, `TMarketplaceCategory`, `TMarketplaceCategoryCount`, `TMarketplaceDiscount`
- `account.ts`: `customerEmailSchema`, `customerInputSchema`, `customerProfileSchema`, `customerListQuerySchema`, `sessionInputSchema`, `authTokenInputSchema`; records `TMarketplaceCustomer`, `TMarketplaceCustomerSummary` (no password hash), `TMarketplaceSession`, `TMarketplaceSessionWithCustomer`, `TMarketplaceAuthToken`, `TCustomerPage`
- `order.ts`: `orderItemInputSchema`, `orderInputSchema`, `orderPaymentUpdateSchema`, `orderListQuerySchema`, `paymentEventInputSchema`; records `TMarketplaceOrder`, `TMarketplaceOrderItem`, `TMarketplaceOrderWithItems`, `TOrderListPage`, `TMarketplacePaymentEvent`
- `fulfilment.ts`: `entitlementInputSchema`, `deliveryInputSchema`, `deliveryAttemptSchema`, `deliveryListQuerySchema`, `emailLogInputSchema`, `emailLogListQuerySchema`, `releaseInputSchema`; records `TMarketplaceEntitlement`, `TMarketplaceDelivery`, `TDeliveryPage`, `TMarketplaceEmailLog`, `TEmailLogPage`, `TMarketplaceRelease`
- `templates.ts`: `templatesManifestSchema` for `src/content/marketplace/templates.json`

## Errors (`src/lib/marketplace/errors.ts`)

`EMarketplaceError`, `EMarketplaceStorageError` and `EMarketplacePaymentError` extend `EAppError`, so `handleRoute` and `toErrorResponse` map them. Factories: `marketplaceInvalid(message, fields?)`, `marketplaceUnauthorized()`, `marketplaceForbidden()`, `marketplaceNotFound(message)`, `marketplaceConflict(message)`, `marketplaceRateLimited(retryAfterSeconds)`, `marketplaceUnavailable(message, cause?)`, `marketplaceStorageError(cause?)`, `marketplaceStorageFull(capGigabytes)` (`507`), `marketplacePaymentError(message, cause?)`.

## Repositories (`src/lib/marketplace/repository/`)

- `catalog.ts`: `listProducts(db, query)` (search, filters, category, price range on the cheapest purchasable option, sort, paging, statuses default published), `getProductListing(db, slug)`
- `products.ts`: `getProductById`, `getProductBySlug`, `getPublishedProductBySlug`, `requireProduct`, `createProduct`, `updateProduct`, `setProductStatus` (stamps `published_at` on first publish), `archiveProduct`, `incrementProductPopularity`, `listPublishedProductSlugs` (feeds `marketplaceSitemapEntries`), `listRelatedProducts`
- `prices.ts`: `listPrices`, `listPricesForProducts`, `setPrice`, `insertPriceIfMissing`, `deletePrice`
- `licenses.ts`: `listLicenses`, `listActiveLicenses`, `getLicense`, `requireActiveLicense`, `updateLicense`
- `categories.ts`: `listCategories`, `listCategoriesWithCounts`, `getCategory`, `createCategory`, `updateCategory`, `deleteCategory` (refuses while products use it)
- `discounts.ts`: `createDiscount`, `updateDiscount`, `listDiscounts`, `getDiscountByCode`, `validateDiscountCode` (throws the matching user message), `redeemDiscount` (conditional, respects the cap)
- `customers.ts`: `getCustomerById`, `getCustomerByEmail`, `requireCustomer`, `createCustomer`, `updateCustomerProfile`, `updateCustomerPassword`, `markCustomerVerified`, `recordCustomerLogin`, `setCustomerStatus`, `listCustomers`; `toCustomerSummary` strips the hash
- `sessions.ts`: `createCustomerSession`, `getActiveSession` (expired sessions and disabled customers return null), `touchSession`, `deleteSession`, `deleteCustomerSessions`, `pruneExpiredSessions`
- `auth-tokens.ts`: `createAuthToken`, `consumeAuthToken` (one atomic single-use update), `invalidateAuthTokens`, `pruneAuthTokens`
- `order-number.ts`: `generateOrderNumber(now)` gives `WW-YYYYMMDD-XXXXXX`
- `orders.ts`: `createOrder` (order and items in one batch, totals checked), `getOrderById`, `getOrderByNumber`, `getOrderWithItems`, `requireOrderWithItems`, `listOrderItems`, `listCustomerOrders`, `listOrders`, `updateOrderPayment` (only applies when the current status equals the expected one), `setOrderSnap`, `claimGuestOrders`
- `payment-events.ts`: `recordPaymentEvent` (returns false for a duplicate `(transaction_id, transaction_status)`), `listPaymentEvents`
- `entitlements.ts`: `createEntitlements` (idempotent per item and kind), `getEntitlement`, `requireEntitlement`, `listOrderEntitlements`, `listCustomerEntitlements`, `grantEntitlement`, `revokeEntitlement`, `revokeOrderEntitlements`, `hasGrantedEntitlement`, `claimGuestEntitlements`
- `deliveries.ts`: `createDelivery`, `getDelivery`, `requireDelivery`, `listDeliveries`, `listOrderDeliveries`, `recordDeliveryAttempt`, `setDeliveryStatus`
- `email-log.ts`: `logEmail`, `listEmailLog`
- `releases.ts`: `createRelease`, `listReleases`, `listReleasesForProducts`, `deleteRelease`
- `rate-limits.ts`: `rateLimitBucket(bucket, subject)`, `reserveRateLimit(db, bucket, MARKETPLACE_RATE_LIMIT.X, now)` (the conditional insert pattern from the contact form), `pruneRateLimits`

## Pure modules

- `pricing.ts`: `isDesignDeliverable` (`figma_status` available and `design_object_key` set), `isSourceDeliverable` (`source_status` available and `source_object_key` set), `isOptionAvailable` (design and source use those rules, bundle needs both), `isOptionPurchasable` (available and priced), `purchasableOptions`, `optionPrice`, `fromPrice`, `licensedPrice(base, multiplierBp)` (rounded rupiah), `lineTotal`, `subtotal`, `discountRejection`, `discountAmount`, `orderTotals(lines, discount)`. The catalog SQL in `repository/catalog-fragments.ts` mirrors the same availability rule
- `order-status.ts`: `midtransOrderStatus({ transactionStatus, fraudStatus })` maps Midtrans to an order status (`capture` with `accept` or no fraud status and `settlement` are paid, `challenge` stays pending, `deny`, `failure` fail, `cancel`, `expire`, `refund`, `chargeback` map to their statuses, partial refunds and unknown values return null for the owner). `ORDER_TRANSITIONS`, `canTransition`, `orderTransition(from, to)` and `nextOrderStatus(current, outcome)` return `apply`, `unchanged` (idempotent repeat) or `ignored` (never moves a paid order back or revives a cancelled or refunded one)
- `midtrans-signature.ts`: `midtransSignature(fields, signatureSecretKey)` is sha512 of order id, status code, gross amount and the Signature Secret Key through WebCrypto; `verifyMidtransSignature(input, signatureSecretKey)` compares in constant time and rejects an empty key
- `crypto.ts`: `sha256Hex`, `sha512Hex`, `textsMatch` (constant time), `randomToken`, `hashToken` (store only the hash in `mp_auth_tokens`)
- `download-token.ts`: `createDownloadToken({ entitlementId, objectKey }, secret, now, lifetimeMs?)` returns `{ token, expiresAt }`. The token is `base64url(claims).base64url(HMAC-SHA256)` signed with `MARKETPLACE_DOWNLOAD_SECRET` over the entitlement id, object key and expiry; the default lifetime is `MARKETPLACE_TOKEN_LIFETIME_MS.DOWNLOAD` (72h). It throws `503` without a secret. `verifyDownloadToken(token, secret, now)` returns `{ valid: true, claims }` or `{ valid: false, reason }` with `DOWNLOAD_TOKEN_REJECTION` (`not_configured`, `malformed`, `signature`, `expired`). The download route must still check that the entitlement is granted and that its product's current object key matches the claim. Build the URL with `marketplaceDownloadApiPath(token)`
- `delivery-files.ts`: `entitlementKindsFor(option)` (design gives `design`, source gives `source`, bundle gives both), `deliveryKindFor(option)` (`design_file`, `source_file`, `bundle`), `productFile(product, kind)` (the object key and size, or null when not uploaded), `emailAttachmentPlan(files, limit?)` returns `{ attach, count, bytes }`: attach only when every size is known and the total is at most `MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES` (15 MB). Delivery emails always include signed download links as well, and pass `attachmentCount` and `attachmentBytes` from the plan to `logEmail`

## Routes and SEO

`src/shared/marketplace-routes.ts` (re-exported by `src/shared/routes.ts`) holds `ROUTE.MARKETPLACE*`, `ROUTE.ADMIN_MARKETPLACE`, `ROUTE.API_MARKETPLACE` and the builders `marketplaceProductPath`, `marketplaceOrderPath`, `marketplaceAccountPath`, `marketplaceCatalogPath`, `adminMarketplacePath`, `adminMarketplaceNewProductPath`, `adminMarketplaceProductPath`, `adminMarketplaceOrderPath`, `adminMarketplaceCustomerPath`, `MARKETPLACE_API_ROUTE`, `marketplaceOrderSyncApiPath`, `marketplaceDownloadApiPath`, `marketplaceAdminApiPath`.

- The nav lists Marketplace after About; the footer Explore column lists it before Contact
- `robots.txt` disallows cart, checkout, orders, account and `/api/marketplace`; the same pages send `X-Robots-Tag: noindex, nofollow`
- The sitemap lists `/marketplace`, `/marketplace/catalog` and `/marketplace/licenses`. `src/app/sitemap.ts` adds every published product by spreading `marketplaceSitemapEntries(await storefrontSitemapProducts())` (`src/lib/seo/marketplace-sitemap.ts`, `src/lib/marketplace/storefront/tracking.ts`); when the database is unavailable it logs a warning and adds no products
- `/llms.txt` and `/llms-full.txt` list the marketplace home, catalog and licenses pages; they link to the HTML pages because the marketplace has no Markdown twins
- `/marketplace/licenses` renders every active tier from `mp_licenses` (name, multiplier, summary and the full terms split into paragraphs on blank lines), a comparison table with example prices at the default website prices, and a short guide that points to each tier's own summary and terms
- Admin pages under `/admin/marketplace` inherit the CMS noindex rule and hidden site chrome; reuse `getAdminState`, `requireCmsAuth` and `requireCmsOrigin`

## Storefront

Public pages live under `src/app/marketplace/` and share the layout in `layout.tsx`, which adds the marketplace sub-navigation (Browse, Licenses, Account and Cart with its count) under the site header. `error.tsx` catches load failures for every marketplace page, including a missing database binding.

- Loaders in `src/lib/marketplace/storefront/` turn repository rows into public view types (`TStorefrontCard`, `TStorefrontProduct`, `TStorefrontLicense`). These types never carry `figma_url`, object keys, `repo_url` or review notes, so nothing private can reach the HTML. `loadStorefrontHome`, `loadStorefrontCatalog(state)`, `loadStorefrontProductPage(slug)` (null unless published) and `loadStorefrontLicenses` are the page entry points; `scheduleProductView(slug)` adds one popularity point per product page request through `after`, so it never delays the response
- `catalog-query.ts` owns the catalog URL state: `catalogStateFromSearchParams` parses `MARKETPLACE_CATALOG_PARAM` values and drops invalid ones, `catalogHref(state, patch)` builds canonical URLs (defaults omitted, page reset unless the patch sets it, filters comma separated, repeated `filter` parameters from a plain form also accepted)
- `/marketplace` shows the offer, search, categories with counts, featured, popular and recently added rows, how buying works, a license teaser and an FAQ. With no published product it shows an empty state instead of the rows
- `/marketplace/catalog` renders a grid of shot cards (4:3 thumbnails, hover and focus overlay, Design, Code and Bundle chips, a link straight to the purchase options) with search, filters, category, IDR price range, sort and pagination. Filters sit in a sidebar on desktop and in a modal sheet on tablet and mobile; every change updates the URL. Filtered views are `noindex, follow` with the catalog as canonical
- `/marketplace/products/[slug]` (404 unless published) shows a shot gallery with a lightbox, a desktop, tablet and mobile preview with page tabs built from the preview captures, the live demo and case study links, and a purchase panel (element id `purchase`, the target of the catalog's option links) with the option radios, what each option includes and leaves out, disabled options with their reason, the license tier picker with each tier's price, Add to cart and Buy now. Phones get a sticky buy bar once the panel scrolls away. Details cover description, highlights, stack, palette, included pages, file formats and sizes, last update and releases. Typography is not in the data model, so the page has no typography section. JSON-LD is a Product with one IDR Offer per purchasable option at the Personal tier price
- The cart lives in the browser: `src/components/marketplace/cart/` stores `{ slug, option, license, quantity }` items under the `weaveward_mp_cart` localStorage key, merges identical lines, caps quantities at `ORDER_LIMIT`, and syncs across tabs through the `storage` event and within a tab through a custom event. `useMarketplaceCart()` exposes `items`, `count`, `add`, `update`, `remove` and `clear`. The cart stores no prices, so every price comes from the server
- `formatIdr` in `src/components/marketplace/format-idr.ts` is the single rupiah formatter for client and server

## Checkout and payments

The cart, checkout and order pages live in `src/app/marketplace/{cart,checkout,orders/[number]}`; logic lives in `src/lib/marketplace/checkout/` and `src/lib/marketplace/payments/`.

- Pricing is always recomputed from D1: `priceCartLines` (`price-cart.ts`) merges identical lines, loads published products, prices and licenses, and flags each line with an issue (product missing, license missing or inactive, option not deliverable, price missing). `quoteCart` is tolerant and feeds the cart and checkout summaries (`ready` is false while any line has an issue; an invalid code comes back as `discountError`); `priceOrder` is strict and throws the first issue or discount rejection
- APIs (all JSON, `force-dynamic`, same-origin checked by `requireMarketplaceOrigin` from `checkout/request-guard.ts` except the webhook and the GET): `POST /api/marketplace/checkout/quote`, `POST /api/marketplace/discounts/validate` (rate limited, 400 with the rejection message), `POST /api/marketplace/checkout` (rate limited, returns `{ orderNumber, snapToken, redirectUrl, accessToken, orderUrl }`), `GET /api/marketplace/orders/[number]`, `POST /api/marketplace/orders/[number]/sync` and `POST /api/marketplace/payments/midtrans/notification`
- `startCheckout` uses the signed-in customer's email when there is a session, creates the order, then a Snap transaction (`snap-payload.ts`): `order_id` is the order number, `gross_amount` the total, `item_details` one line per item plus a negative discount line so they always sum to the gross amount, `enabled_payments` from the chosen group (QRIS, virtual accounts BCA, BNI, BRI, Permata, Mandiri bill and CIMB, e-wallets GoPay, ShopeePay and optionally DANA, or card), `callbacks.finish` to the order page and a 24 hour expiry. A zero total order (a 100% discount) is marked paid without Snap
- Guest order access: `createOrderAccessToken(orderNumber, secret)` in `checkout/order-access.ts` signs the order number; links use `withOrderAccess(marketplaceOrderPath(n), token)`. Owners (session customer id equals the order's customer id) need no token. Anyone else gets a 404 from the APIs and a neutral "could not open this order" page
- Notifications: the signature is verified first against `MIDTRANS_SIGNATURE_SECRET_KEY` and, during rotation, `MIDTRANS_SIGNATURE_SECRET_KEY_PREVIOUS` (401 when neither matches, 503 when neither is configured), then the Status API (`GET /v2/{order_id}/status`) is the source of truth. A `401` or `403` from Snap or the Status API (HTTP status or `status_code` in the body) means the Server Key is wrong or lacks the Snap Write or Core API Read scope: it is logged as `marketplace.midtrans_key_rejected` with the operation and required scope and answered with `503`. `processMidtransStatus` (`payments/process-status.ts`) is shared with the order sync endpoint: unknown order, Midtrans 404 and duplicate `(transaction_id, transaction_status)` events answer 200 without changes; an amount or currency mismatch is recorded and logged but never applied; otherwise `nextOrderStatus` decides and `updateOrderPayment` applies the transition conditionally. After an applied transition `handleOrderStatusChange` runs; if it throws, the status is reverted and the event deleted so Midtrans retries with a 5xx. The discount is redeemed only after a successful transition to paid
- The order page syncs on load, polls the status every 5 seconds while pending (with a Status API sync every 30 seconds, so sandbox payments complete locally without a public webhook), reopens Snap with the stored token while the 24 hour window is open, starts a new checkout from the same items for failed, expired or cancelled orders, links owners to their downloads and prints as a receipt

## Owner admin

The owner manages the marketplace at `/admin/marketplace` (linked from the CMS workspace navigation). Every page calls `getAdminState()` and redirects to the CMS login; every API under `/api/marketplace/admin/**` runs through `adminRoute` in `src/lib/marketplace/admin/http.ts`, which applies `requireCmsOrigin` to every non-GET request and `requireCmsAuth` to all of them. Logic lives in `src/lib/marketplace/admin/` (server barrel `@/lib/marketplace/admin`; `api-route.ts` and `constants.ts` are client safe).

- Overview: paid revenue today, 7 and 30 days and all time on Asia/Jakarta calendar days (`analytics.ts`, `analytics-aggregate.ts`), orders by status, average order value, top products, sales by option and license (line totals before discounts), 30 day revenue chart with a table fallback, recent orders, failed deliveries, file storage ("Storage used X of 9.6 GB" from `mp_storage_objects`) and the review queue (draft products with review notes)
- Products: list with search, status, source and category filters; editor for copy, catalog fields, palette, links, asset statuses, prices per option (`null` removes the option), review notes and status. `assertStatusAllowed` in `publish-guard.ts` refuses `published` unless at least one option is purchasable and explains, per option, what is missing (Figma or source status, uploaded file, price). Removing the last deliverable file of a published product is refused the same way
- Uploads: `POST /api/marketplace/admin/products/[id]/uploads?kind=...` takes the raw file as the body (no multipart, read into a single buffer of the declared `Content-Length`). Images (`thumbnail`, `gallery`, `capture`) must be PNG, JPEG or WebP whose bytes match the declared type, at most 5 MB, and are stored under `media/products/<slug>/`; they are served publicly with an immutable cache by `GET /api/marketplace/media/[...key]`, which only serves keys under `media/` with an image content type. Design files must be `.fig` (Figma `fig-kiwi` header or a ZIP container) and source files `.zip` (ZIP local header), at most 95 MB, stored privately under `products/<slug>/`; the product's object key and size are updated at once and the replaced object is deleted. An upload that would pass the storage cap is refused with `507` and the storage full message, and the product is left unchanged
- Releases: version and notes per product; with "notify buyers" the release goes through `sendProductUpdateEmails` from the fulfilment module
- Orders: filters by status, Jakarta date range and order number or email; detail with items, totals, raw payment events, entitlements, deliveries and the order's email log. Resending a delivery calls `retryDelivery`; "mark refunded" only applies to paid orders, keeps the payment fields and revokes every entitlement of the order (the money itself is refunded in the Midtrans dashboard)
- Customers: search and status filter; detail with orders, entitlements (grant only for paid orders, revoke with a reason, only for the customer's own or unclaimed email purchases), verification state and active session count. Disabling a customer also deletes every session; "sign out everywhere" deletes them without disabling
- Categories, licenses (multiplier shown as `x1.5`) and discounts (the end of the window must be after its start; deactivate instead of delete), plus the delivery and email monitor with status and kind filters and retry

## Customer accounts, email and fulfilment

Logic lives in `src/lib/marketplace/auth/`, `email/`, `fulfilment/` and `account/` (dashboard loaders); pages in `src/app/marketplace/account/` (`(auth)` group for sign in, register, verify, forgot and reset, `(dashboard)` group for the signed-in area); APIs in `src/app/api/marketplace/{auth,account,downloads}/`. Migration `0004_accounts.sql` adds `mp_customer_preferences` (product update emails opt-out, accepted terms time, deletion request time and reason).

- Sessions: the `weaveward_mp` cookie holds a random token (HttpOnly, SameSite=Lax, Secure in production, 30 days); the session row id is its SHA-256, so a database leak exposes no usable cookie. `resolveCustomerSession` extends the expiry at most once an hour (rolling), and `GET /api/marketplace/auth/session` re-issues the cookie. Contract: `getCurrentCustomer()` (server components, never throws), `optionalCustomerSession(request)` and `requireCustomerSession(request)` (401) in `auth/current-customer.ts`
- Auth APIs (JSON, `force-dynamic`, `requireMarketplaceOrigin` on every POST, PATCH and PUT): `POST auth/register` (always 202, never reveals an existing account, password hashed before the lookup), `POST auth/login` (rate limited per hashed client address and per hashed email, decoy PBKDF2 for unknown emails, one generic 401), `POST auth/logout`, `POST auth/verify` (signs in), `POST auth/verify/resend`, `POST auth/forgot` (always 202), `POST auth/reset` (deletes every session), `GET auth/session`, `PATCH account/profile`, `POST account/password` (signs out other sessions), `PUT account/preferences`, `POST account/deletion` (password confirmed; marks the request and emails the owner; orders and receipts are never deleted)
- Tokens: verify (24h) and reset (1h) tokens are random, stored only as SHA-256 in `mp_auth_tokens`, single use, and issuing a new one invalidates the previous one. Verification, login of a verified customer and a password reset run `claimGuestPurchases` (`claimGuestOrders` plus `claimGuestEntitlements` for the same email)
- Password policy (`auth/schema.ts`): 10 to 128 characters with a letter and a number, not the email address
- Email (`email/send.ts`): `sendMarketplaceEmail(db, email, now, mailer?)` sends through the Resend API with a 20 second timeout and an idempotency key, never throws, and records every attempt in `mp_email_log` (`skipped` with `email_not_configured` when `RESEND_API_KEY` or `MARKETPLACE_EMAIL_FROM` is missing). Attachment count and bytes are logged only for sent emails. Templates in `email/templates/` describe each email as a `TEmailDocument` (subject, preheader, eyebrow, heading, greeting, blocks, reason) and render it through `email/layout/render.ts` into HTML plus an equally structured plain text part, without tracking: welcome, verify, reset, order pending (pay link), receipt, file delivery (design, source or bundle, with Figma import steps and the README pointer), payment failed, payment expired, product update and owner tasks
- Email layout (`email/layout/`): a 600px table layout (`role="presentation"`, inline styles, `lang="en"`) with the site palette from `globals.css`, Plus Jakarta Sans first in a system font stack (Arial in Outlook), `color-scheme` light and an explicit background on every text cell so inverting clients keep contrast. The header shows `public/email/weaveward-logo.png` (the site wordmark captured at 2x, displayed at 162x30) from the absolute `marketplaceSiteOrigin()` URL, with styled alt text when images are blocked. Block kinds: paragraph, section heading, bulletproof button (VML in Outlook, optional raw link fallback for auth emails), numbered steps, bullets, summary panel, receipt table with tabular figures and a ruled total, file rows (name, file name and size, expiry, download button or a Preparing status), security note and small note. The footer carries the product name, links to Marketplace, Licenses, Your account and Privacy, `support@weaveward.com`, the reason the email was sent and the company line from `site.legalName`. Copy lives in `MARKETPLACE_MESSAGE.EMAIL` and `MARKETPLACE_MESSAGE.EMAIL_DELIVERY`; styles in `layout/theme.ts`
- Fulfilment (`fulfilment/index.ts`): `handleOrderStatusChange(db, orderId, previous, now)` is idempotent. On paid it creates and grants entitlements per item, ensures one order level receipt email delivery, one order level file email delivery and one `download` delivery per entitlement (conditional inserts), sends only deliveries that are not yet sent or skipped, attaches the files when `emailAttachmentPlan` allows (15 MB) and always includes 72 hour signed links. A missing file marks its `download` delivery `manual` and emails `MARKETPLACE_NOTIFICATION_EMAIL`. Failed and expired orders get one notice each; refunded or cancelled orders that were paid have their entitlements revoked. Without `MARKETPLACE_DOWNLOAD_SECRET` the file email is recorded as failed (`download_not_configured`) so it can be retried. `retryDelivery` re-sends any delivery with fresh links, `issueDownloadLink` signs a link for a granted entitlement, `sendOrderConfirmation` sends the pending order email once and `sendProductUpdateEmails` emails granted buyers who did not opt out
- Downloads: `POST /api/marketplace/downloads` (`{ entitlementId }`, signed in, owner only, granted only, rate limited) returns `{ url, expiresAt }`. `GET /api/marketplace/downloads/[token]` verifies the token, the grant and that the product's current object key still matches, rate limits per entitlement, streams the file with `Content-Disposition: attachment` (`.fig` as `application/octet-stream`, ZIP as `application/zip`) and `private, no-store`, and logs the download. Expired or unusable links redirect to the purchases page with a notice so the customer can create a fresh link
- Dashboard: overview, orders, payments (with Midtrans events), purchases split into design files and source code, receipts, licenses (license key is the entitlement id formatted as `WW-XXXX-...`, terms are the tier's current terms), product updates, profile and settings

## Seeding

```powershell
npm run marketplace:seed
npm run marketplace:seed -- --reset
npm run marketplace:seed -- --target d1-local
npm run marketplace:seed -- --target d1-remote
```

- Source: case studies in `src/content/generated.json` that list `web-apps` or `website-development`, plus the optional templates manifest `src/content/marketplace/templates.json` (`templatesManifestSchema`: slug, name, category, tagline, summary, highlights, palette, typography, stack, pages with key, name, path and device captures, liveUrl, optional figmaUrl, designObjectKey and sourceObjectKey, both keys validated by `fileKeySchema`)
- Never seeded: IT Skill Meter and Competition Management System. Rukisa and Continuum stay draft with the note that they need co-founder approval
- Case studies reuse the cover, page designs, existing gallery images, live URL, stack and palette. Studies from `weaveward-showcase` get `source_status` available and their source URL as `repo_url`. Figma is `pending` everywhere except Fusera, which is `review` until the owner confirms the provenance of the Figma file. No study has an uploaded `.fig` file or source ZIP yet
- Templates get `figma_status` available when the manifest gives a `designObjectKey`, `source_status` available when it gives a `sourceObjectKey`, otherwise pending
- Prices: business app pricing for Fusera, Etalasa, Omzeta, Rangkula and any business-app or web-application category; website pricing otherwise
- A product is published only when at least one option is purchasable under the availability rule, so it needs an uploaded file. Otherwise it is draft with review notes that name the missing file (for example "Missing file: the source ZIP is not uploaded yet"). Showcase products also carry a note that the uploaded source ZIP must ship placeholder images and photo credits instead of the Pexels photos. With today's content every seeded product is draft until files are uploaded
- Re-running is idempotent by slug. Without `--reset` it refreshes only media and links (study slug, thumbnail, preview, gallery, live demo, repository, stack, tags, palette) and inserts missing prices; admin-edited copy, statuses and prices stay. `--reset` overwrites them with the seed values
- Uploaded files are never cleared by the seed: `design_object_key`, `design_file_size`, `source_object_key` and `source_file_size` only change when the seed supplies a value (`COALESCE`), with or without `--reset`
- `local` writes `.data/marketplace.sqlite` directly and prints counts by source and status. The D1 targets write `.data/marketplace-seed.sql` and run `wrangler d1 execute LEADS_DB --local|--remote --file`; apply `npm run db:migrate:local` or `db:migrate:remote` first

## Connecting deliverable files

```powershell
npm run marketplace:files
npm run marketplace:files -- --publish
npm run marketplace:files -- --target d1-local --templates-repo ../weaveward-templates
npm run marketplace:files -- --target d1-remote
```

- Reads the packaged files from the templates repository (`--templates-repo`, default `../weaveward-templates`): `packages-out/<slug>.zip` for templates, `packages-out/existing/<showcaseSlug>.zip` for showcase projects, and `figma-exports/<slug>.fig` once its `<slug>.json` metadata exists. Only files that exist are processed, so it is safe to re-run while exports are still running
- Showcase products map to their package through the study source URL (`.../weaveward-showcase/tree/main/(sites|apps)/<showcaseSlug>`, `showcaseSlugFromSource` in `seed/files.ts`); templates map by slug
- Files are stored under `products/<productSlug>/source-v<hash>.zip` and `products/<productSlug>/design-v<hash>.fig`, where the version is the first 12 hex characters of the SHA-256 of the bytes. Identical bytes keep the same key and are not uploaded again; new bytes get a new key and the replaced object is deleted after the database update. A renamed product also owns the objects under its former slugs (`RENAMED_PRODUCT_SLUG`), so the first run after a rename uploads under the new slug and deletes the old objects
- Sets the object keys and sizes, `source_status` and `figma_status` available (Fusera's design stays `review` until the owner confirms its provenance), and removes the review notes about the now uploaded files. It never fills `figma_url`: the export metadata URL is the owner's private draft, which buyers cannot open. When a product's `figma_url` equals its export URL (set by older runs), the run clears it. Set a real shared view link in the admin product editor instead
- Seeds missing templates first when `templates.json` lists slugs that are not in the database
- `--publish` publishes draft products that are now purchasable and stamps `published_at`. It never unpublishes and never publishes Rukisa or Continuum (co-founder approval). Without the flag the table marks them `would publish`
- `local` writes `.data/marketplace-files/` and `.data/marketplace.sqlite` directly. `d1-local` and `d1-remote` run `wrangler r2 object put weaveward-marketplace-files/<key>` and `wrangler d1 execute LEADS_DB --file .data/marketplace-files.sql` with `--local` or `--remote`; apply `npm run db:migrate:local` or `db:migrate:remote` first, because the run reads `mp_storage_objects`
- Storage cap: before each upload the run computes the same projected total from `mp_storage_objects` (`wrangler d1 execute --json --command` for the D1 targets, the SQLite file for `local`). Over the cap it prints `Skipped <key> ...` with the projected total and the cap, uploads nothing for that file and leaves the product's key, size and status as they were. Every upload upserts its row right after the object is written, and every removed replaced object deletes its row

## Renaming products

```powershell
npm run marketplace:rename
npm run marketplace:rename -- --target d1-local
npm run marketplace:rename -- --target d1-remote
```

- One-off migration for databases seeded before the showcase projects and templates were renamed. `src/shared/renamed-slugs.ts` maps each old slug to its new one: `RENAMED_WORK_SLUG` for the studies (and their showcase products), `RENAMED_TEMPLATE_SLUG` for the templates, and `RENAMED_PRODUCT_SLUG` for both
- Renames each product in place (`slug`, `name` from the current seed plan, and `study_slug`), so ids, prices, orders, entitlements, deliveries and uploaded file keys stay attached. Order items keep the slug and name they were bought under
- When the seed already inserted a product under the new slug and it has no order items or entitlements, that duplicate and its prices are removed first. A sold duplicate stops the run on the unique slug instead of merging two sold products
- Idempotent: products already on their new slug are left alone. `local` runs in one transaction on `.data/marketplace.sqlite`; the D1 targets run `wrangler d1 execute LEADS_DB --file .data/marketplace-files.sql` with `--local` or `--remote`
- Run it before `marketplace:seed`, then `marketplace:files` to upload the renamed packages
- `seoRedirects` sends `/work/<old>` (and its `.md` twin) and `/marketplace/products/<old>` to the new slug with a permanent redirect (`src/lib/seo/renamed-redirects.ts`)
