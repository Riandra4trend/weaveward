"use client";

import { useSyncExternalStore } from "react";

function subscribe() { return () => undefined; }
function receiptReference(): string | null {
  try {
    const value = sessionStorage.getItem("weaveward-enquiry-receipt");
    if (!value) return null;
    const receipt = JSON.parse(value) as { reference?: string; savedAt?: number };
    if (typeof receipt.reference !== "string" || typeof receipt.savedAt !== "number" || Date.now() - receipt.savedAt > 3_600_000) return null;
    return receipt.reference;
  } catch { return null; }
}

export default function EnquiryReceipt() {
  const reference = useSyncExternalStore(subscribe, receiptReference, () => null);
  if (!reference) return <><p className="eyebrow">LET&apos;S START A CONVERSATION</p><h1>Have a project<br />in mind?</h1><p>Use the contact form to tell us about your project. After a successful submission, we will show your enquiry receipt here.</p></>;
  return <><p className="eyebrow">ENQUIRY SAVED</p><h1>Thank you for<br />starting the conversation.</h1><p>Your project enquiry has been saved for the Weaveward team to review. We will use the contact details you provided to discuss the next step.</p><p style={{ fontSize: 12 }}>Your reference: {reference}</p></>;
}
