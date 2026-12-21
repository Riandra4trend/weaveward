export const MARKETPLACE_STOREFRONT_MESSAGE = {
	NAV_LABEL: "Marketplace",
	NAV_HOME: "Marketplace",
	NAV_BROWSE: "Browse",
	NAV_LICENSES: "Licenses",
	NAV_CART: "Cart",
	NAV_ACCOUNT: "Account",
	NAV_CART_LABEL: (count: number): string =>
		count === 1 ? "Cart, 1 item" : `Cart, ${count} items`,
	CARD_FROM: "From",
	CARD_QUICK_VIEW: "Options and price",
	CARD_QUICK_VIEW_LABEL: (name: string): string =>
		`See purchase options for ${name}`,
	CARD_NOT_PURCHASABLE: "Not on sale yet",
	CARD_THUMBNAIL_ALT: (name: string): string => `${name} design preview`,
	CARD_NO_THUMBNAIL: "Preview coming soon",
	CHIPS_LABEL: "Available as",
	CHIP_DESIGN: "Design",
	CHIP_CODE: "Code",
	CHIP_BUNDLE: "Bundle",
	SOURCE_EXISTING: "Weaveward project",
	SOURCE_TEMPLATE: "New template",
	PRICE_CURRENCY_NOTE: "Prices in Indonesian rupiah (IDR)",
	LOAD_FAILED_TITLE: "This marketplace page could not load",
	LOAD_FAILED_BODY:
		"Something went wrong on our side. Please try again in a moment.",
	RETRY: "Try again",
} as const;
