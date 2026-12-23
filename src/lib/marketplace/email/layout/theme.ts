export const EMAIL_COLOR = {
	PAGE: "#ffffff",
	PANEL: "#f7f9fc",
	INK: "#0e1726",
	TEXT: "#475467",
	SUBTLE: "#5d6b82",
	RULE: "#e4e9f0",
	RULE_STRONG: "#cdd5e1",
	BRAND: "#0066fb",
	BRAND_INK: "#0059e0",
	ON_BRAND: "#ffffff",
} as const;

export const EMAIL_FONT =
	"'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

export const EMAIL_OUTLOOK_FONT = "Arial,Helvetica,sans-serif";

export const EMAIL_SIZE = {
	WIDTH: 600,
	GUTTER: 40,
	BUTTON_HEIGHT: 48,
	BUTTON_CHARACTER: 8,
	BUTTON_PADDING: 56,
} as const;

export const EMAIL_LOGO = {
	PATH: "/email/weaveward-logo.png",
	WIDTH: 162,
	HEIGHT: 30,
} as const;

const C = EMAIL_COLOR;
const FONT = `font-family:${EMAIL_FONT}`;
const NUMBERS =
	"font-variant-numeric:tabular-nums;font-feature-settings:'tnum'";

export const EMAIL_STYLE = {
	BODY: `margin:0;padding:0;width:100%;background-color:${C.PAGE};color:${C.INK};${FONT};-webkit-font-smoothing:antialiased`,
	OUTER: `width:100%;background-color:${C.PAGE}`,
	COLUMN: `width:100%;max-width:${EMAIL_SIZE.WIDTH}px;background-color:${C.PAGE}`,
	HEADER: `padding:32px ${EMAIL_SIZE.GUTTER}px 0;background-color:${C.PAGE}`,
	HEADER_LOGO: `padding:0 0 24px;border-bottom:1px solid ${C.RULE};vertical-align:middle`,
	LOGO: `display:block;border:0;outline:none;text-decoration:none;height:${EMAIL_LOGO.HEIGHT}px;width:${EMAIL_LOGO.WIDTH}px;${FONT};font-size:22px;font-weight:700;line-height:30px;letter-spacing:-0.5px;color:${C.INK}`,
	HEADER_LABEL: `padding:0 0 24px;border-bottom:1px solid ${C.RULE};${FONT};font-size:11px;line-height:16px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:${C.SUBTLE};text-align:right;vertical-align:middle`,
	CONTENT: `padding:40px ${EMAIL_SIZE.GUTTER}px 8px;background-color:${C.PAGE}`,
	EYEBROW: `margin:0 0 12px;${FONT};font-size:11px;line-height:16px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:${C.BRAND_INK}`,
	TITLE: `margin:0 0 24px;${FONT};font-size:28px;line-height:36px;font-weight:700;letter-spacing:-0.5px;color:${C.INK}`,
	GREETING: `margin:0 0 16px;${FONT};font-size:15px;line-height:24px;color:${C.INK}`,
	TEXT: `margin:0 0 16px;${FONT};font-size:15px;line-height:24px;color:${C.TEXT}`,
	SECTION: `margin:36px 0 0;padding:0 0 10px;border-bottom:1px solid ${C.RULE};${FONT};font-size:11px;line-height:16px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:${C.SUBTLE}`,
	NOTE: `margin:24px 0 0;${FONT};font-size:13px;line-height:20px;color:${C.SUBTLE}`,
	BUTTON_WRAP: "padding:28px 0 0",
	BUTTON: `display:inline-block;padding:14px 28px;background-color:${C.BRAND};border:1px solid ${C.BRAND};border-radius:6px;${FONT};font-size:15px;line-height:20px;font-weight:700;color:${C.ON_BRAND};text-decoration:none;mso-padding-alt:0`,
	FALLBACK: `margin:16px 0 0;${FONT};font-size:12px;line-height:18px;color:${C.SUBTLE}`,
	FALLBACK_LINK: `color:${C.BRAND_INK};text-decoration:underline;word-break:break-all`,
	TABLE: "width:100%;border-collapse:collapse",
	STEP_NUMBER: `width:28px;padding:12px 0 0;vertical-align:top;${FONT};font-size:13px;line-height:22px;font-weight:700;color:${C.BRAND_INK};${NUMBERS}`,
	STEP_TEXT: `padding:12px 0 0;vertical-align:top;${FONT};font-size:15px;line-height:22px;color:${C.TEXT}`,
	PANEL: `width:100%;border-collapse:separate;background-color:${C.PANEL};border:1px solid ${C.RULE};border-radius:6px`,
	STEP_BULLET: `width:20px;padding:12px 0 0;vertical-align:top;${FONT};font-size:15px;line-height:22px;color:${C.SUBTLE}`,
	SUMMARY_LABEL: `padding:10px 0 10px 20px;vertical-align:top;${FONT};font-size:13px;line-height:20px;color:${C.SUBTLE}`,
	SUMMARY_VALUE: `padding:10px 20px 10px 12px;vertical-align:top;text-align:right;${FONT};font-size:13px;line-height:20px;font-weight:700;color:${C.INK};${NUMBERS}`,
	SUMMARY_RULE: `border-top:1px solid ${C.RULE}`,
	COLUMN_HEAD: `padding:0 0 10px;border-bottom:1px solid ${C.RULE};${FONT};font-size:11px;line-height:16px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:${C.SUBTLE}`,
	LINE_LABEL: `padding:16px 0;border-bottom:1px solid ${C.RULE};vertical-align:top;${FONT};font-size:15px;line-height:22px;font-weight:700;color:${C.INK}`,
	LINE_DETAIL: `display:block;padding-top:2px;${FONT};font-size:13px;line-height:20px;font-weight:400;color:${C.SUBTLE}`,
	LINE_AMOUNT: `padding:16px 0 16px 16px;border-bottom:1px solid ${C.RULE};vertical-align:top;text-align:right;white-space:nowrap;${FONT};font-size:15px;line-height:22px;color:${C.INK};${NUMBERS}`,
	TOTAL_LABEL: `padding:12px 0 0;${FONT};font-size:14px;line-height:20px;color:${C.TEXT}`,
	TOTAL_AMOUNT: `padding:12px 0 0 16px;text-align:right;white-space:nowrap;${FONT};font-size:14px;line-height:20px;color:${C.INK};${NUMBERS}`,
	GRAND_LABEL: `padding:14px 0 0;border-top:1px solid ${C.INK};${FONT};font-size:15px;line-height:24px;font-weight:700;color:${C.INK}`,
	GRAND_AMOUNT: `padding:14px 0 0 16px;border-top:1px solid ${C.INK};text-align:right;white-space:nowrap;${FONT};font-size:18px;line-height:24px;font-weight:700;color:${C.INK};${NUMBERS}`,
	FILE_INFO: `padding:18px 0;border-bottom:1px solid ${C.RULE};vertical-align:middle;${FONT};font-size:15px;line-height:22px;font-weight:700;color:${C.INK}`,
	FILE_DETAIL: `display:block;padding-top:2px;${FONT};font-size:13px;line-height:20px;font-weight:400;color:${C.TEXT};${NUMBERS}`,
	FILE_NOTE: `display:block;${FONT};font-size:12px;line-height:18px;font-weight:400;color:${C.SUBTLE}`,
	FILE_ACTION: `padding:18px 0 18px 16px;border-bottom:1px solid ${C.RULE};vertical-align:middle;text-align:right;white-space:nowrap`,
	FILE_BUTTON: `display:inline-block;padding:8px 16px;border:1px solid ${C.RULE_STRONG};border-radius:6px;background-color:${C.PAGE};${FONT};font-size:13px;line-height:18px;font-weight:700;color:${C.INK};text-decoration:none`,
	FILE_STATUS: `${FONT};font-size:11px;line-height:16px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:${C.SUBTLE}`,
	SECURITY_CELL: `padding:18px 20px`,
	SECURITY_TITLE: `margin:0 0 6px;${FONT};font-size:13px;line-height:20px;font-weight:700;color:${C.INK}`,
	SECURITY_BULLET: `width:16px;padding:4px 0 0;vertical-align:top;${FONT};font-size:13px;line-height:20px;color:${C.SUBTLE}`,
	SECURITY_TEXT: `padding:4px 0 0;vertical-align:top;${FONT};font-size:13px;line-height:20px;color:${C.TEXT}`,
	FOOTER: `padding:48px ${EMAIL_SIZE.GUTTER}px 40px;background-color:${C.PAGE}`,
	FOOTER_RULE: `border-top:1px solid ${C.RULE};padding:28px 0 0`,
	FOOTER_BRAND: `margin:0 0 4px;${FONT};font-size:13px;line-height:20px;font-weight:700;color:${C.INK}`,
	FOOTER_TEXT: `margin:0 0 16px;${FONT};font-size:13px;line-height:20px;color:${C.SUBTLE}`,
	FOOTER_LINKS: `margin:0 0 16px;${FONT};font-size:13px;line-height:20px;color:${C.SUBTLE}`,
	FOOTER_LINK: `color:${C.INK};font-weight:700;text-decoration:none`,
	FOOTER_INLINE_LINK: `color:${C.BRAND_INK};text-decoration:none`,
	FOOTER_SMALL: `margin:0 0 6px;${FONT};font-size:12px;line-height:18px;color:${C.SUBTLE}`,
	PREHEADER: `display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;color:${C.PAGE}`,
} as const;
