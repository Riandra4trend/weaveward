"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./admin.module.css";

export default function AdminLogin() {
  const router = useRouter();
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/session", { cache: "no-store" }).then(r => r.json()).then(state => {
      if (cancelled) return;
      setConfigured(state.configured === true);
      if (state.authenticated) router.replace("/admin");
    }).catch(() => { if (!cancelled) setError("The workspace could not be reached. Please try again."); });
    return () => { cancelled = true; };
  }, [router]);
  async function signIn(event: FormEvent) {
    event.preventDefault(); setPending(true); setError("");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Sign-in failed. Please try again.");
      setPassword(""); router.replace("/admin"); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Sign-in failed. Please try again."); }
    finally { setPending(false); }
  }
  return <div className={styles.loginPage}>
    <div className={styles.loginStory}><Link href="/" className={styles.wordmark}><span aria-hidden="true">w</span>weaveward.</Link><div><p className={styles.eyebrow}>THE EDITORIAL WORKSPACE</p><h1>Good thinking.<br />Ready to share.</h1><p>Write useful articles, shape how they appear in search, and publish when they are ready.</p><div className={styles.storySteps}><span>01 · Write</span><span>02 · Review</span><span>03 · Publish</span></div></div><p className={styles.loginFootnote}>A private workspace for the Weaveward team.</p></div>
    <div className={styles.loginArea}><form className={styles.loginCard} onSubmit={signIn}><p className={styles.eyebrow}>WELCOME BACK</p><h2>Sign in to your workspace</h2><p className={styles.help}>Use your admin password to manage articles and media.</p>
      {configured === false && <div className={styles.notice}>Admin access is not configured yet. Run <code>npm run cms:setup</code> in the project terminal, then restart the server.</div>}
      <label htmlFor="admin-password">Admin password</label><div className={styles.passwordField}><input id="admin-password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} disabled={pending || configured !== true} /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button></div>
      {error && <p className={styles.error} role="alert">{error}</p>}<button type="submit" className={styles.primaryButton} disabled={pending || configured !== true}>{pending ? "Signing in..." : "Sign in"}<span aria-hidden="true">→</span></button><Link href="/" className={styles.returnLink}>← Back to the website</Link>
    </form></div>
  </div>;
}
