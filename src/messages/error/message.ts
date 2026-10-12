export const ERROR_MESSAGE = {
	UNEXPECTED: "Something went wrong on our side. Please try again in a moment.",
	SERVICE_UNAVAILABLE:
		"This service is temporarily unavailable. Please try again shortly.",
	REQUEST_EMPTY: "The request is empty.",
	REQUEST_TOO_LARGE: "This request is too large.",
	JSON_REQUIRED: "Send this request as JSON.",
	JSON_INVALID: "The request could not be read.",
	NOT_FOUND: "We could not find what you were looking for.",
	REFERENCE_HINT:
		"If this keeps happening, contact us and quote this reference:",
} as const;
