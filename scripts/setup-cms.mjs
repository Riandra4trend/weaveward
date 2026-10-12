#!/usr/bin/env node
import { pbkdf2Sync, randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(root, ".env.local");
const credentialFolder = path.join(root, ".data");
const credentialPath = path.join(credentialFolder, "admin-credentials.txt");
const FLAG = { GENERATE: "--generate", STDIN: "--stdin" };
const ENV_KEY = {
	PASSWORD_HASH: "CMS_PASSWORD_HASH",
	SESSION_SECRET: "CMS_SESSION_SECRET",
	LEAD_IP_SALT: "LEAD_IP_SALT",
};
const PASSWORD = { MIN: 16, MAX: 256, GENERATED_BYTES: 24, MAX_INPUT: 512 };
const HASH = { ITERATIONS: 100_000, SALT_BYTES: 16, BYTES: 32 };
const DIGEST = "sha256";
const SECRET_BYTES = 32;
const MODE = { FILE: 0o600, FOLDER: 0o700 };
const KEY = {
	CANCEL: "\u0003",
	RETURN: "\r",
	NEWLINE: "\n",
	DELETE: "\u007f",
	BACKSPACE: "\b",
};
const MESSAGE = {
	CONFLICTING_FLAGS: "Choose --generate or --stdin.",
	INPUT_TOO_LARGE: "Password input is too large.",
	NO_TERMINAL: "Use --generate, --stdin, or an interactive terminal.",
	PROMPT: "Owner password (at least 16 characters; input hidden): ",
	CANCELLED: "Setup cancelled.",
	INVALID_PASSWORD: "Use one password of 16 to 256 characters.",
	CREDENTIALS_SAVED:
		"Owner credentials saved in .data/admin-credentials.txt (ignored by Git).\n",
	CONFIGURATION_SAVED:
		"Private CMS configuration saved. Restart the local server.\n",
	CONFIGURATION_KEPT:
		"CMS configuration already exists; existing values were preserved.\n",
	FAILED: "CMS setup failed:",
};

const generated = process.argv.includes(FLAG.GENERATE);
const stdinMode = process.argv.includes(FLAG.STDIN);

const readExisting = async () => {
	try {
		return await readFile(envPath, "utf8");
	} catch (error) {
		if (error.code !== "ENOENT") {
			throw error;
		}
		return "";
	}
};

const present = (existing, key) =>
	new RegExp(
		`^\\s*(?:export\\s+)?${key}\\s*=\\s*(?!["']?\\s*(?:["']\\s*)?$).+`,
		"m",
	).test(existing);

const readStdinPassword = async () => {
	let text = "";
	for await (const chunk of process.stdin) {
		text += chunk;
		if (text.length > PASSWORD.MAX_INPUT) {
			throw new Error(MESSAGE.INPUT_TOO_LARGE);
		}
	}
	return text.replace(/\r?\n$/, "");
};

const readHiddenPassword = () => {
	process.stdout.write(MESSAGE.PROMPT);
	process.stdin.setRawMode(true);
	process.stdin.resume();
	process.stdin.setEncoding("utf8");
	return new Promise((resolve, reject) => {
		let value = "";
		const done = () => {
			process.stdin.setRawMode(false);
			process.stdin.pause();
			process.stdin.off("data", onData);
			process.stdout.write(KEY.NEWLINE);
		};
		const onData = (chunk) => {
			for (const char of chunk) {
				if (char === KEY.CANCEL) {
					done();
					reject(new Error(MESSAGE.CANCELLED));
					return;
				}
				if (char === KEY.RETURN || char === KEY.NEWLINE) {
					done();
					resolve(value);
					return;
				}
				if (char === KEY.DELETE || char === KEY.BACKSPACE) {
					value = value.slice(0, -1);
				} else if (char >= " " && value.length < PASSWORD.MAX) {
					value += char;
				}
			}
		};
		process.stdin.on("data", onData);
	});
};

const readPassword = async () => {
	if (stdinMode) {
		return readStdinPassword();
	}
	if (!process.stdin.isTTY) {
		throw new Error(MESSAGE.NO_TERMINAL);
	}
	return readHiddenPassword();
};

const hashPassword = (password) => {
	const salt = randomBytes(HASH.SALT_BYTES);
	const { ITERATIONS, BYTES } = HASH;
	const digest = pbkdf2Sync(password, salt, ITERATIONS, BYTES, DIGEST);
	return `pbkdf2-sha256$${HASH.ITERATIONS}$${salt.toString("base64url")}$${digest.toString("base64url")}`;
};

const escapeDollars = (value) => value.replace(/\$/g, "\\$");

const missingSecret = (existing, key) =>
	present(existing, key)
		? []
		: [`${key}=${randomBytes(SECRET_BYTES).toString("base64url")}`];

const ownerPassword = async () => {
	const password = generated
		? randomBytes(PASSWORD.GENERATED_BYTES).toString("base64url")
		: await readPassword();
	if (
		password.length < PASSWORD.MIN ||
		password.length > PASSWORD.MAX ||
		/[\r\n]/.test(password)
	) {
		throw new Error(MESSAGE.INVALID_PASSWORD);
	}
	return password;
};

const saveCredentials = async (password) => {
	await mkdir(credentialFolder, { recursive: true, mode: MODE.FOLDER });
	await writeFile(
		credentialPath,
		`Weaveward local owner CMS\nURL: http://localhost:3000/admin\nPassword: ${password}\n\nPrivate local file. Keep it out of Git, public assets and deployment bundles.\n`,
		{ mode: MODE.FILE },
	);
	process.stdout.write(MESSAGE.CREDENTIALS_SAVED);
};

const appendConfiguration = async (existing, additions) => {
	const separator = existing && !existing.endsWith("\n") ? "\n" : "";
	await writeFile(
		envPath,
		`${existing}${separator}\n# Private owner CMS configuration\n${additions.join("\n")}\n`,
		{ mode: MODE.FILE },
	);
};

const setup = async () => {
	if (generated && stdinMode) {
		throw new Error(MESSAGE.CONFLICTING_FLAGS);
	}
	const existing = await readExisting();
	const password = present(existing, ENV_KEY.PASSWORD_HASH)
		? undefined
		: await ownerPassword();
	const additions = [
		...(password
			? [`${ENV_KEY.PASSWORD_HASH}='${escapeDollars(hashPassword(password))}'`]
			: []),
		...missingSecret(existing, ENV_KEY.SESSION_SECRET),
		...missingSecret(existing, ENV_KEY.LEAD_IP_SALT),
	];
	if (additions.length) {
		await appendConfiguration(existing, additions);
	}
	if (generated && password) {
		await saveCredentials(password);
	}
	process.stdout.write(
		additions.length ? MESSAGE.CONFIGURATION_SAVED : MESSAGE.CONFIGURATION_KEPT,
	);
};

await setup().catch((error) => {
	process.stderr.write(`${MESSAGE.FAILED} ${error?.message ?? error}\n`);
	process.exitCode = 1;
});
