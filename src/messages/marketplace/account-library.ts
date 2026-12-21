export const MARKETPLACE_ACCOUNT_LIBRARY_MESSAGE = {
	PURCHASES_EYEBROW: "Library",
	PURCHASES_TITLE: "Your purchases",
	PURCHASES_DESCRIPTION:
		"Download your files any time. Each click creates a fresh, private link.",
	PURCHASES_EMPTY_TITLE: "Nothing to download yet",
	PURCHASES_EMPTY_BODY:
		"Paid designs and codebases appear here, ready to download.",
	PURCHASES_EMPTY_ACTION: "Browse the catalog",
	DESIGN_TITLE: "Design files",
	DESIGN_DESCRIPTION: "Figma files (.fig) for every design you own.",
	DESIGN_HOWTO_TITLE: "How to open a .fig file",
	DESIGN_HOWTO_STEP_DRAFTS: "In Figma, open Drafts and choose Import",
	DESIGN_HOWTO_STEP_DRAG: "Or drag the downloaded file onto the Figma window",
	DESIGN_EMPTY: "You do not own any design files yet.",
	SOURCE_TITLE: "Source code",
	SOURCE_DESCRIPTION: "ZIP archives of the production codebase.",
	SOURCE_HOWTO_TITLE: "Getting started",
	SOURCE_HOWTO_STEP_UNZIP: "Unzip the archive into a new folder",
	SOURCE_HOWTO_STEP_README:
		"Open README.md first: it lists requirements, setup and environment variables",
	SOURCE_EMPTY: "You do not own any source code yet.",
	PURCHASE_THUMBNAIL_ALT: (name: string): string => `${name} preview`,
	PURCHASE_NO_THUMBNAIL: "No preview",
	PURCHASE_LICENSE: "License",
	PURCHASE_ORDER: "Order",
	PURCHASE_SIZE: "File size",
	PURCHASE_DOWNLOAD: "Download",
	PURCHASE_DOWNLOAD_LABEL: (name: string, kind: string): string =>
		`Download ${kind} for ${name}`,
	PURCHASE_DOWNLOADING: "Preparing link",
	PURCHASE_PREPARING: "Being prepared",
	PURCHASE_REVOKED: "Access revoked",
	PURCHASE_REVOKED_BODY:
		"This file is no longer available on your account. Contact us if you think this is a mistake.",
	PURCHASE_FIGMA: "View in Figma",
	PURCHASE_FIGMA_LABEL: (name: string): string =>
		`View ${name} in Figma (opens in a new tab)`,
	LICENSES_EYEBROW: "Licenses",
	LICENSES_TITLE: "Your licenses",
	LICENSES_DESCRIPTION:
		"Your license key proves the purchase. Keep it with the project that uses the product.",
	LICENSES_EMPTY_TITLE: "No licenses yet",
	LICENSES_EMPTY_BODY: "Each purchase comes with a license key and its terms.",
	LICENSE_KEY: "License key",
	LICENSE_COPY: "Copy",
	LICENSE_COPY_LABEL: (productName: string): string =>
		`Copy the license key for ${productName}`,
	LICENSE_COPIED: "Copied",
	LICENSE_COPIED_STATUS: "License key copied to the clipboard.",
	LICENSE_COPY_FAILED: "Copy failed. Select the key and copy it manually.",
	LICENSE_TIER: (tier: string): string => `${tier} license`,
	LICENSE_TERMS: "Read the full terms",
	LICENSE_ORDER: (orderNumber: string): string => `Order ${orderNumber}`,
	UPDATES_EYEBROW: "Updates",
	UPDATES_TITLE: "Product updates",
	UPDATES_DESCRIPTION:
		"Release notes for products you own. Download again from Purchases to get the latest files.",
	UPDATES_EMPTY_TITLE: "No updates yet",
	UPDATES_EMPTY_BODY:
		"When a product you own gets a new release, the notes appear here.",
	UPDATES_VERSION: (version: string): string => `Version ${version}`,
	UPDATES_GET_FILES: "Go to downloads",
} as const;
