export const ZONE_NAME = "weaveward.com";

export const WWW_HOSTNAME = `www.${ZONE_NAME}`;

export const APEX_ORIGIN = `https://${ZONE_NAME}`;

export const ZONE_TYPE_FULL = "full";

export const ZONE_STATUS = {
	ACTIVE: "active",
} as const;

export const ZONE_SETTING = {
	SSL_AUTOMATIC_MODE: "ssl_automatic_mode",
	SSL: "ssl",
	ALWAYS_USE_HTTPS: "always_use_https",
	MIN_TLS_VERSION: "min_tls_version",
	AUTOMATIC_HTTPS_REWRITES: "automatic_https_rewrites",
	TLS_1_3: "tls_1_3",
	HTTP3: "http3",
	EARLY_HINTS: "early_hints",
	EMAIL_OBFUSCATION: "email_obfuscation",
} as const;

export type TZoneSetting = (typeof ZONE_SETTING)[keyof typeof ZONE_SETTING];

export type TDesiredSetting = {
	id: TZoneSetting;
	value: string;
};

const SETTING_VALUE = {
	ON: "on",
	OFF: "off",
	CUSTOM: "custom",
	STRICT: "strict",
	TLS_1_2: "1.2",
} as const;

export const DESIRED_SETTINGS: readonly TDesiredSetting[] = [
	{ id: ZONE_SETTING.SSL_AUTOMATIC_MODE, value: SETTING_VALUE.CUSTOM },
	{ id: ZONE_SETTING.SSL, value: SETTING_VALUE.STRICT },
	{ id: ZONE_SETTING.ALWAYS_USE_HTTPS, value: SETTING_VALUE.ON },
	{ id: ZONE_SETTING.MIN_TLS_VERSION, value: SETTING_VALUE.TLS_1_2 },
	{ id: ZONE_SETTING.AUTOMATIC_HTTPS_REWRITES, value: SETTING_VALUE.ON },
	{ id: ZONE_SETTING.TLS_1_3, value: SETTING_VALUE.ON },
	{ id: ZONE_SETTING.HTTP3, value: SETTING_VALUE.ON },
	{ id: ZONE_SETTING.EARLY_HINTS, value: SETTING_VALUE.ON },
	{ id: ZONE_SETTING.EMAIL_OBFUSCATION, value: SETTING_VALUE.OFF },
];

export const BOT_FIELD = {
	AI_SEARCH: "ai_search",
	AI_TRAINING: "ai_training",
	AI_USER: "ai_user",
	AI_BOTS_PROTECTION: "ai_bots_protection",
	CRAWLER_PROTECTION: "crawler_protection",
	IS_ROBOTS_TXT_MANAGED: "is_robots_txt_managed",
	BOT_PREFERENCE_SYNC_ENABLED: "bot_preference_sync_enabled",
	FIGHT_MODE: "fight_mode",
} as const;

export type TBotValue = string | boolean;

const BOT_ALLOW = "disabled";

export const DESIRED_BOT_MANAGEMENT: Readonly<Record<string, TBotValue>> = {
	[BOT_FIELD.AI_SEARCH]: BOT_ALLOW,
	[BOT_FIELD.AI_TRAINING]: BOT_ALLOW,
	[BOT_FIELD.AI_USER]: BOT_ALLOW,
	[BOT_FIELD.AI_BOTS_PROTECTION]: BOT_ALLOW,
	[BOT_FIELD.CRAWLER_PROTECTION]: BOT_ALLOW,
	[BOT_FIELD.IS_ROBOTS_TXT_MANAGED]: false,
	[BOT_FIELD.BOT_PREFERENCE_SYNC_ENABLED]: false,
	[BOT_FIELD.FIGHT_MODE]: false,
};

export const RULESET_PHASE = {
	DYNAMIC_REDIRECT: "http_request_dynamic_redirect",
	FIREWALL_CUSTOM: "http_request_firewall_custom",
} as const;

export const AI_CRAWL_CONTROL_RULE = "AI Crawl Control";

export const RECORD_TYPE = {
	A: "A",
	AAAA: "AAAA",
	CNAME: "CNAME",
	MX: "MX",
	TXT: "TXT",
} as const;

export type TRecordType = (typeof RECORD_TYPE)[keyof typeof RECORD_TYPE];

export const AUTO_TTL = 1;

export const PLACEHOLDER_IPV6 = "100::";

export const MANAGED_COMMENT = "Managed by scripts/cloudflare/zone-setup.mts";
