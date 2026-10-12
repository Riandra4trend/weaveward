#!/usr/bin/env node
import { randomBytes, pbkdf2Sync } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(root, ".env.local");
const generated = process.argv.includes("--generate");
const stdinMode = process.argv.includes("--stdin");
if (generated && stdinMode) throw new Error("Choose --generate or --stdin.");
let existing = "";
try { existing = await readFile(envPath, "utf8"); } catch (error) { if (error.code !== "ENOENT") throw error; }
function present(key) { return new RegExp(`^\\s*(?:export\\s+)?${key}\\s*=\\s*(?!["']?\\s*(?:["']\\s*)?$).+`, "m").test(existing); }
async function readPassword() {
  if (stdinMode) {
    let text = ""; for await (const chunk of process.stdin) { text += chunk; if (text.length > 512) throw new Error("Password input is too large."); }
    return text.replace(/\r?\n$/, "");
  }
  if (!process.stdin.isTTY) throw new Error("Use --generate, --stdin, or an interactive terminal.");
  process.stdout.write("Owner password (at least 16 characters; input hidden): ");
  process.stdin.setRawMode(true); process.stdin.resume(); process.stdin.setEncoding("utf8");
  return new Promise((resolve, reject) => {
    let value = "";
    function done() { process.stdin.setRawMode(false); process.stdin.pause(); process.stdin.off("data", onData); process.stdout.write("\n"); }
    function onData(chunk) {
      for (const char of chunk) {
        if (char === "\u0003") { done(); reject(new Error("Setup cancelled.")); return; }
        if (char === "\r" || char === "\n") { done(); resolve(value); return; }
        if (char === "\u007f" || char === "\b") value = value.slice(0, -1);
        else if (char >= " " && value.length < 256) value += char;
      }
    }
    process.stdin.on("data", onData);
  });
}
const additions = [];
let password;
if (!present("CMS_PASSWORD_HASH")) {
  password = generated ? randomBytes(24).toString("base64url") : await readPassword();
  if (password.length < 16 || password.length > 256 || /[\r\n]/.test(password)) throw new Error("Use one password of 16 to 256 characters.");
  const salt = randomBytes(16);
  const digest = pbkdf2Sync(password, salt, 100_000, 32, "sha256");
  const hash = `pbkdf2-sha256$100000$${salt.toString("base64url")}$${digest.toString("base64url")}`;
  // Next's dotenv expansion interprets dollar signs, including quoted values.
  additions.push(`CMS_PASSWORD_HASH='${hash.replace(/\$/g, "\\$")}'`);
}
if (!present("CMS_SESSION_SECRET")) additions.push(`CMS_SESSION_SECRET=${randomBytes(32).toString("base64url")}`);
if (!present("LEAD_IP_SALT")) additions.push(`LEAD_IP_SALT=${randomBytes(32).toString("base64url")}`);
if (additions.length) await writeFile(envPath, `${existing}${existing && !existing.endsWith("\n") ? "\n" : ""}\n# Private owner CMS configuration\n${additions.join("\n")}\n`, { mode: 0o600 });
if (generated && password) {
  const folder = path.join(root, ".data"); await mkdir(folder, { recursive: true, mode: 0o700 });
  await writeFile(path.join(folder, "admin-credentials.txt"), `Weaveward local owner CMS\nURL: http://localhost:3000/admin\nPassword: ${password}\n\nPrivate local file. Keep it out of Git, public assets and deployment bundles.\n`, { mode: 0o600 });
  process.stdout.write("Owner credentials saved in .data/admin-credentials.txt (ignored by Git).\n");
}
process.stdout.write(additions.length ? "Private CMS configuration saved. Restart the local server.\n" : "CMS configuration already exists; existing values were preserved.\n");
