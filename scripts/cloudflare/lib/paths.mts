import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT_FROM_HERE = "../../../";
const WRANGLER_CONFIG_FILE = "wrangler.jsonc";
const ENV_LOCAL_FILE = ".env.local";

export const REPO_ROOT = fileURLToPath(
	new URL(REPO_ROOT_FROM_HERE, import.meta.url),
);

export const WRANGLER_CONFIG_PATH = path.join(REPO_ROOT, WRANGLER_CONFIG_FILE);

export const ENV_LOCAL_PATH = path.join(REPO_ROOT, ENV_LOCAL_FILE);
