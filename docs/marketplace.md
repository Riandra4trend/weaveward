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
- `marketplaceFileStorage(): TMarketplaceFileStorage` in `storage/index.ts` returns R2 or the local folder. The interface is `put({ key, contentType, bytes })`, `get(key)` (with a `ReadableStream` body), `head(key)` and `delete(key)`. Keys are validated by `fileKeySchema` (lowercase segments, no `..`)
- Tests use `openMarketplaceTestDatabase()` and `TEST_NOW` from `src/lib/marketplace/test-database.ts`: an in-memory database with every migration and the seed rows

All repository functions take the database first and an explicit `now` (milliseconds) last, so they are deterministic in tests. Money is always an integer number of rupiah (`*_idr`), because Midtrans charges IDR only.

## Environment keys

All are listed, empty, in `.env.example` and `.dev.vars.example`. Names are constants in `MARKETPLACE_ENV_KEY`.

| Key | Use |
|---|---|
| `MIDTRANS_SERVER_KEY` | Secret. Snap transaction creation, Status API, notification signature |
| `MIDTRANS_CLIENT_KEY` | Public Snap client key passed to `snap.js` |
| `MIDTRANS_ENVIRONMENT` | `sandbox` or `production` (`MIDTRANS_ENVIRONMENT` constant) |
| `RESEND_API_KEY` | Shared with the contact form |
| `MARKETPLACE_EMAIL_FROM` | Sender on `send.weaveward.com` |
| `MARKETPLACE_NOTIFICATION_EMAIL` | Owner address for manual tasks |
| `MARKETPLACE_DOWNLOAD_SECRET` | Secret for HMAC-SHA256 signed download tokens |
| `MARKETPLACE_DATA_DIR` | Node only: folder holding `marketplace.sqlite` (default `.data`) |
| `MARKETPLACE_FILES_DIR` | Node only: local file storage (default `.data/marketplace-files`) |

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
- `runtime.ts`: `MARKETPLACE_ENV_KEY`, `MARKETPLACE_COOKIE` (`weaveward_mp` session, `weaveward_mp_cart`), `MARKETPLACE_SESSION`, `MARKETPLACE_TOKEN_LIFETIME_MS` (verify 24h, reset 1h, download 72h), `MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES` (15 MB), `MARKETPLACE_LOCAL`, `MARKETPLACE_RATE_LIMIT`, `MARKETPLACE_RATE_BUCKET`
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

`EMarketplaceError`, `EMarketplaceStorageError` and `EMarketplacePaymentError` extend `EAppError`, so `handleRoute` and `toErrorResponse` map them. Factories: `marketplaceInvalid(message, fields?)`, `marketplaceUnauthorized()`, `marketplaceForbidden()`, `marketplaceNotFound(message)`, `marketplaceConflict(message)`, `marketplaceRateLimited(retryAfterSeconds)`, `marketplaceUnavailable(message, cause?)`, `marketplaceStorageError(cause?)`, `marketplacePaymentError(message, cause?)`.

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
- `midtrans-signature.ts`: `midtransSignature(fields, serverKey)` is sha512 of order id, status code, gross amount and server key through WebCrypto; `verifyMidtransSignature(input, serverKey)` compares in constant time and rejects an empty key
- `crypto.ts`: `sha256Hex`, `sha512Hex`, `textsMatch` (constant time), `randomToken`, `hashToken` (store only the hash in `mp_auth_tokens`)
- `download-token.ts`: `createDownloadToken({ entitlementId, objectKey }, secret, now, lifetimeMs?)` returns `{ token, expiresAt }`. The token is `base64url(claims).base64url(HMAC-SHA256)` signed with `MARKETPLACE_DOWNLOAD_SECRET` over the entitlement id, object key and expiry; the default lifetime is `MARKETPLACE_TOKEN_LIFETIME_MS.DOWNLOAD` (72h). It throws `503` without a secret. `verifyDownloadToken(token, secret, now)` returns `{ valid: true, claims }` or `{ valid: false, reason }` with `DOWNLOAD_TOKEN_REJECTION` (`not_configured`, `malformed`, `signature`, `expired`). The download route must still check that the entitlement is granted and that its product's current object key matches the claim. Build the URL with `marketplaceDownloadApiPath(token)`
- `delivery-files.ts`: `entitlementKindsFor(option)` (design gives `design`, source gives `source`, bundle gives both), `deliveryKindFor(option)` (`design_file`, `source_file`, `bundle`), `productFile(product, kind)` (the object key and size, or null when not uploaded), `emailAttachmentPlan(files, limit?)` returns `{ attach, count, bytes }`: attach only when every size is known and the total is at most `MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES` (15 MB). Delivery emails always include signed download links as well, and pass `attachmentCount` and `attachmentBytes` from the plan to `logEmail`

## Routes and SEO

`src/shared/marketplace-routes.ts` (re-exported by `src/shared/routes.ts`) holds `ROUTE.MARKETPLACE*`, `ROUTE.ADMIN_MARKETPLACE`, `ROUTE.API_MARKETPLACE` and the builders `marketplaceProductPath`, `marketplaceOrderPath`, `marketplaceAccountPath`, `marketplaceCatalogPath`, `adminMarketplacePath`, `adminMarketplaceNewProductPath`, `adminMarketplaceProductPath`, `adminMarketplaceOrderPath`, `adminMarketplaceCustomerPath`, `MARKETPLACE_API_ROUTE`, `marketplaceOrderSyncApiPath`, `marketplaceDownloadApiPath`, `marketplaceAdminApiPath`.

- The nav lists Marketplace after About; the footer Explore column lists it before Contact
- `robots.txt` disallows cart, checkout, orders, account and `/api/marketplace`; the same pages send `X-Robots-Tag: noindex, nofollow`
- The sitemap lists `/marketplace`, `/marketplace/catalog` and `/marketplace/licenses`. The storefront adds products by spreading `marketplaceSitemapEntries(await listPublishedProductSlugs(db))` from `src/lib/seo/marketplace-sitemap.ts` into `src/app/sitemap.ts`
- Admin pages under `/admin/marketplace` inherit the CMS noindex rule and hidden site chrome; reuse `getAdminState`, `requireCmsAuth` and `requireCmsOrigin`

## Seeding

```powershell
npm run marketplace:seed
npm run marketplace:seed -- --reset
npm run marketplace:seed -- --target d1-local
npm run marketplace:seed -- --target d1-remote
```

- Source: case studies in `src/content/generated.json` that list `web-apps` or `website-development`, plus the optional templates manifest `src/content/marketplace/templates.json` (`templatesManifestSchema`: slug, name, category, tagline, summary, highlights, palette, typography, stack, pages with key, name, path and device captures, liveUrl, optional figmaUrl, designObjectKey and sourceObjectKey, both keys validated by `fileKeySchema`)
- Never seeded: IT Skill Meter and Competition Management System. Rukisa and Continuum stay draft with the note that they need co-founder approval
- Case studies reuse the cover, page designs, existing gallery images, live URL, stack and palette. Studies from `weaveward-showcase` get `source_status` available and their source URL as `repo_url`. Figma is `pending` everywhere except HOLLM, which is `review` until the owner confirms the provenance of the Figma file. No study has an uploaded `.fig` file or source ZIP yet
- Templates get `figma_status` available when the manifest gives a `designObjectKey`, `source_status` available when it gives a `sourceObjectKey`, otherwise pending
- Prices: business app pricing for HOLLM, Kasira, Niaga, Relasi and any business-app or web-application category; website pricing otherwise
- A product is published only when at least one option is purchasable under the availability rule, so it needs an uploaded file. Otherwise it is draft with review notes that name the missing file (for example "Missing file: the source ZIP is not uploaded yet"). Showcase products also carry a note that the uploaded source ZIP must ship placeholder images and photo credits instead of the Pexels photos. With today's content every seeded product is draft until files are uploaded
- Re-running is idempotent by slug. Without `--reset` it refreshes only media and links (study slug, thumbnail, preview, gallery, live demo, repository, stack, tags, palette) and inserts missing prices; admin-edited copy, statuses and prices stay. `--reset` overwrites them with the seed values
- Uploaded files are never cleared by the seed: `design_object_key`, `design_file_size`, `source_object_key` and `source_file_size` only change when the seed supplies a value (`COALESCE`), with or without `--reset`
- `local` writes `.data/marketplace.sqlite` directly and prints counts by source and status. The D1 targets write `.data/marketplace-seed.sql` and run `wrangler d1 execute LEADS_DB --local|--remote --file`; apply `npm run db:migrate:local` or `db:migrate:remote` first
