export const MARKETPLACE_EMAIL_DELIVERY_MESSAGE = {
	DESIGN_SUBJECT: "Your Figma design files for order {number}",
	SOURCE_SUBJECT: "Your source code for order {number}",
	BUNDLE_SUBJECT: "Your design and source files for order {number}",
	DESIGN_HEADING: "Your design files are ready",
	SOURCE_HEADING: "Your source code is ready",
	BUNDLE_HEADING: "Your design and source files are ready",
	ATTACHED_BODY:
		"The files are attached to this email and can also be downloaded below. Download links work for 72 hours, and you can create fresh ones in your account at any time.",
	LINKS_BODY:
		"Download your files below. The links work for 72 hours, and you can create fresh ones in your account at any time.",
	FILES_HEADING: "Your files",
	FILE_KIND_DESIGN: "Figma design file",
	FILE_KIND_SOURCE: "Source code",
	FILE_DOWNLOAD: "Download",
	FILE_PREPARING: "Preparing",
	FILE_EXPIRES: "Link expires {date}",
	FILE_PENDING: "We will email you as soon as it is ready.",
	DESIGN_HOW_HEADING: "Open the design in Figma",
	DESIGN_HOW_STEPS: [
		"Open Figma in your browser or the desktop app and go to Drafts",
		"Choose Import and select the .fig file, or drag the file into the Figma window",
		"The file opens as a new draft you own and can edit freely",
	],
	SOURCE_HOW_HEADING: "Run the source code",
	SOURCE_HOW_STEPS: [
		"Unzip the archive into a new folder",
		"Read README.md first: it lists requirements, setup steps and the commands to run",
		"Copy .env.example to .env and fill in your own values before you start",
	],
	LICENSE_NOTE:
		"Your license terms are listed in your account under Licenses. Keep this email as proof of purchase.",
	UPDATE_EYEBROW: "Product update",
	UPDATE_SUBJECT: "{product} {version} is available",
	UPDATE_HEADING: "{product} {version} is ready to download",
	UPDATE_BODY:
		"A new version of a product you own is available. The latest files are waiting in your account.",
	UPDATE_SUMMARY_PRODUCT: "Product",
	UPDATE_SUMMARY_VERSION: "Version",
	UPDATE_NOTES_HEADING: "What changed",
	UPDATE_ACTION: "Get the update",
	UPDATE_REASON:
		"You received this email because you own {product} and product update emails are on. You can turn them off in your account settings.",
	OWNER_EYEBROW: "Marketplace admin",
	OWNER_REASON:
		"You received this email because this address is set as the Weaveward Marketplace notification address.",
	OWNER_MISSING_FILE_SUBJECT: "Action needed: missing file for order {number}",
	OWNER_MISSING_FILE_HEADING: "A paid order is missing a file",
	OWNER_MISSING_FILE_BODY:
		"Upload the missing file, then retry the delivery from the marketplace admin.",
	OWNER_MISSING_FILE_LINE: "{product}: {kind} file is not uploaded",
	OWNER_DELETION_SUBJECT: "Account deletion request",
	OWNER_DELETION_HEADING: "A customer asked to delete their account",
	OWNER_DELETION_BODY:
		"Review the request in the marketplace admin. Orders and payment records are kept for accounting; personal data can be removed after review.",
	OWNER_DELETION_REASON: "Reason given: {reason}",
	OWNER_ACTION: "Open the marketplace admin",
	KIND_DESIGN: "design",
	KIND_SOURCE: "source",
} as const;
