export const MARKETPLACE_HOME_MESSAGE = {
	META_TITLE: "Marketplace: Figma designs and source code",
	META_DESCRIPTION:
		"Buy the Figma design file, the source code or both for websites and web apps designed and built by Weaveward. Paid in rupiah, delivered by email and in your account.",
	BREADCRUMB: "Marketplace",
	EYEBROW: "Weaveward Marketplace",
	TITLE: "Designs and code from real Weaveward projects",
	LEAD: "Pick a website or web app we designed and built, then take the Figma design file, the source code, or both. Files arrive by email after payment and stay available in your account.",
	SEARCH_LABEL: "Search the marketplace",
	SEARCH_PLACEHOLDER: "Search designs, stacks or industries",
	SEARCH_SUBMIT: "Search",
	BROWSE_ALL: "Browse all designs",
	COUNT_LINE: (count: number): string =>
		count === 1 ? "1 design on sale" : `${count} designs on sale`,
	FROM_LINE: (price: string): string => `Prices from ${price}`,
	OFFER_LABEL: "What you can buy",
	OFFER_DESIGN_TITLE: "Figma design",
	OFFER_DESIGN_BODY:
		"The .fig file of every included page. Import it in Figma and edit it as your own starting point.",
	OFFER_SOURCE_TITLE: "Source code",
	OFFER_SOURCE_BODY:
		"A ZIP of the project source, ready to install, run locally and adapt to your brand.",
	OFFER_BUNDLE_TITLE: "Complete bundle",
	OFFER_BUNDLE_BODY:
		"The Figma design and the source code together, for teams that design and build.",
	CATEGORIES_EYEBROW: "Categories",
	CATEGORIES_TITLE: "Browse by category",
	CATEGORY_COUNT: (count: number): string =>
		count === 1 ? "1 design" : `${count} designs`,
	FEATURED_EYEBROW: "Featured",
	FEATURED_TITLE: "Selected by the team",
	POPULAR_EYEBROW: "Popular",
	POPULAR_TITLE: "Most viewed right now",
	RECENT_EYEBROW: "New",
	RECENT_TITLE: "Recently added",
	SEE_ALL: "See all",
	EMPTY_EYEBROW: "Opening soon",
	EMPTY_TITLE: "No designs are on sale yet",
	EMPTY_BODY:
		"We are preparing the Figma files and source packages for our first projects. Until they are ready you can explore the work they come from.",
	EMPTY_PRIMARY: "See our work",
	EMPTY_SECONDARY: "Talk to us",
	STEPS_EYEBROW: "How buying works",
	STEPS_TITLE: "Three steps from browsing to your files",
	STEP_ONE_TITLE: "Choose what you need",
	STEP_ONE_BODY:
		"Pick a design, then choose the Figma file, the source code or the bundle, and the license tier that matches your use.",
	STEP_TWO_TITLE: "Pay in rupiah",
	STEP_TWO_BODY:
		"Check out through Midtrans with the payment methods it offers. Prices are fixed in IDR.",
	STEP_THREE_TITLE: "Receive your files",
	STEP_THREE_BODY:
		"Once payment is confirmed we email your files: attached when they are small enough, always with download links. They also stay in your account.",
	LICENSE_EYEBROW: "Licenses",
	LICENSE_TITLE: "One purchase, one license tier",
	LICENSE_BODY:
		"Every purchase includes a license. Personal, commercial, extended and agency tiers multiply the base price and set where you may use the files.",
	LICENSE_LINK: "Compare license tiers",
	FAQ_EYEBROW: "Questions",
	FAQ_TITLE: "Before you buy",
	FAQ_DESIGN_QUESTION: "What do I get with the Figma design?",
	FAQ_DESIGN_ANSWER:
		"A Figma .fig file. In Figma, open your drafts and import the file, or drag it into the Figma window. The design option does not include source code.",
	FAQ_SOURCE_QUESTION: "What do I get with the source code?",
	FAQ_SOURCE_ANSWER:
		"A ZIP file with the project source code. The source option does not include the Figma file; choose the bundle to get both.",
	FAQ_DELIVERY_QUESTION: "How are the files delivered?",
	FAQ_DELIVERY_ANSWER:
		"By email once the payment is confirmed. Files are attached when their combined size is at most 15 MB, and every delivery email includes download links that stay valid for 72 hours. You can request fresh links from your account.",
	FAQ_PAYMENT_QUESTION: "How do I pay?",
	FAQ_PAYMENT_ANSWER:
		"Checkout runs on Midtrans and charges in Indonesian rupiah (IDR). The payment methods shown are the ones Midtrans offers for your order.",
	FAQ_LICENSE_QUESTION: "Which license do I need?",
	FAQ_LICENSE_ANSWER:
		"Each tier has a summary and full terms on the licenses page. The tier you choose sets the price multiplier and the uses the license allows.",
	FAQ_AVAILABILITY_QUESTION: "Why is an option marked as coming soon?",
	FAQ_AVAILABILITY_ANSWER:
		"An option goes on sale only when its file has been uploaded. Until then it is shown as coming soon or in review and cannot be bought.",
} as const;
