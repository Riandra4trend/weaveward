"use client";

import { useState } from "react";
import styles from "./blog.module.css";

export default function CopyLink() {
  const [message, setMessage] = useState("Copy article link ↗");
  async function copy() {
    try { await navigator.clipboard.writeText(window.location.href); setMessage("Link copied ✓"); }
    catch { setMessage("Copy the URL from your address bar"); }
  }
  return <button type="button" className={styles.copyButton} onClick={copy} aria-live="polite">{message}</button>;
}
