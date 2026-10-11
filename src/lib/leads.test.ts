import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import test from "node:test";
import { allowedLeadOrigin, cleanAttribution, leadSchema, type StoredLead } from "./leads-validation";
import { assertLeadConfiguration, hashLeadIp, saveLocalLead } from "./leads";

const valid = {
  name: "Test Prospect", company: "Test Company", email: "test@example.com",
  whatsapp: "+62 812 3456 7890", service: "web-apps", budget: "not-sure",
  message: "We need a customer portal for our team.", consent: true,
};

test("rejects missing consent, invalid contact details and services", () => {
  assert.equal(leadSchema.safeParse(valid).success, true);
  for (const change of [
    { consent: false }, { consent: "true" }, { email: "invalid" },
    { whatsapp: "not a phone" }, { whatsapp: "+62" }, { service: "unrecognised" },
    { message: "short" }, { name: " " }, { message: "a".repeat(5001) },
  ]) assert.equal(leadSchema.safeParse({ ...valid, ...change }).success, false);
});

test("attribution drops cross-origin source URLs and unrecognised UTM fields", () => {
  const lead = leadSchema.parse({ ...valid, source: "https://attacker.example/private", utm: { utm_source: "search", password: "discard" } });
  assert.deepEqual(cleanAttribution(lead, "https://weaveward.example"), { source: "/contact", utm: { utm_source: "search" } });
  lead.source = "/services/web-apps?private=discard";
  assert.equal(cleanAttribution(lead, "https://weaveward.example").source, "/services/web-apps");
});

test("origin validation allows preserved preview host and configured proxy domain, rejects foreign origins", () => {
  assert.equal(allowedLeadOrigin("http://127.0.0.1:8788", "https://127.0.0.1:8788/api/leads", "127.0.0.1:8788"), true);
  assert.equal(allowedLeadOrigin("https://weaveward.example", "http://internal:3000/api/leads", "internal:3000", "https://weaveward.example"), true);
  assert.equal(allowedLeadOrigin("https://attacker.example", "https://weaveward.example/api/leads", "weaveward.example"), false);
  assert.equal(allowedLeadOrigin("https://weaveward.example:8443", "https://weaveward.example/api/leads", "weaveward.example"), false);
  assert.equal(allowedLeadOrigin("null", "https://weaveward.example/api/leads", "weaveward.example"), false);
  assert.equal(allowedLeadOrigin(null, "https://weaveward.example/api/leads", "weaveward.example"), false);
  assert.equal(allowedLeadOrigin("https://weaveward.example/path", "https://weaveward.example/api/leads", "weaveward.example"), false);
});

test("production storage and Turnstile configuration fail closed", () => {
  const production = { production: true, trustedProxy: true, turnstileSiteKey: "" };
  assert.throws(() => assertLeadConfiguration(false, {}, production));
  assert.throws(() => assertLeadConfiguration(false, { LEAD_IP_SALT: "private-test-salt" }, { ...production, trustedProxy: false }));
  assert.doesNotThrow(() => assertLeadConfiguration(false, { LEAD_IP_SALT: "private-test-salt" }, production));
  assert.throws(() => assertLeadConfiguration(true, { LEAD_IP_SALT: "private-test-salt" }, production));
  assert.throws(() => assertLeadConfiguration(false, { LEAD_IP_SALT: "private-test-salt", TURNSTILE_SECRET_KEY: "secret" }, production));
  assert.throws(() => assertLeadConfiguration(false, { LEAD_IP_SALT: "private-test-salt" }, { ...production, turnstileSiteKey: "public" }));
  assert.doesNotThrow(() => assertLeadConfiguration(false, { LEAD_IP_SALT: "private-test-salt", TURNSTILE_SECRET_KEY: "secret" }, { ...production, turnstileSiteKey: "public" }));
});

test("persistent local storage admits at most five concurrent enquiries per rolling hour", async () => {
  const directory = await mkdtemp(join(tmpdir(), "weaveward-leads-"));
  const timestamp = Date.now();
  const makeLead = (ipHash: string, createdAt = timestamp): StoredLead => ({
    ...leadSchema.parse(valid), id: randomUUID(), status: "New", ipHash, createdAt,
  });
  const ipHash = hashLeadIp("192.0.2.1", "test-only-salt");
  try {
    const results = await Promise.all(Array.from({ length: 12 }, () => saveLocalLead(makeLead(ipHash), directory)));
    assert.equal(results.filter(Boolean).length, 5);
    const files = await readdir(directory);
    assert.equal(files.length, 5);
    const stored = JSON.parse(await readFile(join(directory, files[0]), "utf8")) as StoredLead;
    assert.equal(stored.email, valid.email);
    assert.equal(stored.ipHash, ipHash);
    // Stored records continue enforcing the limit on subsequent calls.
    assert.equal(await saveLocalLead(makeLead(ipHash), directory), false);
    // Another IP is independent; old submissions expire from the rolling limit.
    assert.equal(await saveLocalLead(makeLead(hashLeadIp("192.0.2.2", "test-only-salt")), directory), true);
    assert.equal(await saveLocalLead(makeLead(ipHash, timestamp + 3_600_001), directory), true);
    assert.equal((await readdir(directory)).length, 7);
    assert.equal((await readFile(join(directory, files[0]), "utf8")).includes("192.0.2.1"), false);
  } finally { await rm(directory, { recursive: true, force: true }); }
});
