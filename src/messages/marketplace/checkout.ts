export const MARKETPLACE_CHECKOUT_MESSAGE = {
	META_TITLE: "Checkout",
	META_DESCRIPTION: "Pay for your Weaveward Marketplace order.",
	EYEBROW: "Secure checkout",
	TITLE: "Checkout",
	SUBTITLE:
		"Pay with Midtrans. Your files are delivered by email and in your account after payment.",
	BACK_TO_CART: "Back to cart",
	STEP_CONTACT: "Contact",
	STEP_PAYMENT: "Payment method",
	STEP_REVIEW: "Review and pay",
	EMAIL_LABEL: "Email",
	EMAIL_HINT_GUEST:
		"Your receipt, files and download links go to this address.",
	EMAIL_HINT_SIGNED_IN:
		"You are signed in, so this purchase is saved to your account.",
	EMAIL_REQUIRED: "Enter a valid email address.",
	NAME_LABEL: "Full name",
	NAME_HINT: "Shown on your receipt.",
	NAME_REQUIRED: "Enter your name.",
	ACCOUNT_PROMPT: "Keep every download in one place.",
	ACCOUNT_CREATE: "Create an account",
	ACCOUNT_SIGN_IN: "Sign in",
	PAYMENT_LEGEND: "Choose how you want to pay",
	PAYMENT_REQUIRED: "Choose a payment method.",
	LICENSE_ACCEPT: "I agree to the license terms for every item in this order.",
	LICENSE_LINK: "Read the license terms",
	LICENSE_REQUIRED: "Accept the license terms to continue.",
	PAY: (total: string): string => `Pay ${total}`,
	PAYING: "Opening secure payment",
	FAILED: "We could not start your payment. Please try again.",
	SNAP_UNAVAILABLE:
		"The payment window could not load. Check your connection or content blocker and try again.",
	SECURE_NOTE:
		"Payments are processed by Midtrans. Weaveward never sees your card or bank details.",
	EMPTY_TITLE: "Nothing to check out yet",
	EMPTY_BODY: "Add a design or source code package to your cart first.",
	FIX_ERRORS: "Please check the highlighted fields.",
	LINE_META: (option: string, license: string, quantity: number): string =>
		quantity === 1
			? `${option}, ${license} license`
			: `${option}, ${license} license, ${quantity} seats`,
} as const;
