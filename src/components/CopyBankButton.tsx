"use client";

import { bankDetails } from "@/lib/content";

export function CopyBankButton() {
  function copy() {
    const text = bankDetails.map((d) => `${d.label}: ${d.value}`).join("\n");
    navigator.clipboard?.writeText(text);
    alert("Placeholder banking details copied.");
  }
  return (
    <button className="copy" onClick={copy}>
      Copy banking details
    </button>
  );
}
