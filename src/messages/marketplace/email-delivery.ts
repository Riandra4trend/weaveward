export const MARKETPLACE_EMAIL_DELIVERY_MESSAGE = {
	DESIGN_SUBJECT: "Your Figma design files for order {number}",
	SOURCE_SUBJECT: "Your source code for order {number}",
	BUNDLE_SUBJECT: "Your design and source files for order {number}",
	DESIGN_HEADING: "Your design files are ready",
	SOURCE_HEADING: "Your source code is ready",
	BUNDLE_HEADING: "Your design and source files are ready",
	ATTACHED_BODY:
		"The files are attached to this email. The download links below work for 72 hours, and you can create fresh links in your dashboard at any time.",
	LINKS_BODY:
		"Download your files with the links below. They work for 72 hours, and you can create fresh links in your dashboard at any time.",
	FILES_HEADING: "Your files",
	FILE_DESIGN: "{product}: Figma design file (.fig)",
	FILE_SOURCE: "{product}: source code (ZIP)",
	FILE_DOWNLOAD: "Download",
	FILE_EXPIRES: "Link expires {date}",
	FILE_PENDING:
		"{product}: this file is being prepared. We will email you as soon as it is ready.",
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
		"Your license terms are listed in your dashboard under Licenses. Keep this email as proof of purchase.",
	UPDATE_SUBJECT: "{product} {version} is available",
	UPDATE_HEADING: "A new version of {product} is out",
	UPDATE_BODY:
		"Version {version} of a product you own is available. Download the latest files from your dashboard.",
	UPDATE_NOTES_HEADING: "What changed",
	UPDATE_ACTION: "Get the update",
	UPDATE_UNSUBSCRIBE:
		"You can turn off product update emails in your account settings.",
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
