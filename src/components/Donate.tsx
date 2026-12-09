"use client";

import Link from "next/link";
import { useState } from "react";
import { donations } from "@/lib/site";
import { useContent } from "@/lib/useContent";
import { ContactLink } from "./ContactModal";

/** Normal donations, or the appeal set on the dashboard while it runs. */
export function Donate() {
  const { content, failed } = useContent();
  // Until the dashboard's appeal is known, rather than showing the usual one first.
  const loading = !content && !failed;
  const appeal = content?.appeal;
  const { title, details, reference } = appeal ?? donations;
  const [copied, setCopied] = useState("");

  const copy = (label: string, text: string) =>
    navigator.clipboard?.writeText(text).then(() => setCopied(label));
  const all = [...donations.bank, ["Reference", reference]].map(([label, value]) => `${label}: ${value}`).join("\n");

  return (
    <div className={`donategrid${loading ? " is-loading" : ""}`}>
      <div className="donateintro">
        <div className="kicker">{appeal ? "Appeal · Until " + untilDate(appeal.until) : "Sadaqah · Community support"}</div>
        <h3>{loading ? " " : title}</h3>
        <p>{loading ? " " : details}</p>
        <div className="donate-actions">
          <ContactLink className="btn btn-primary">Donation enquiries ↗</ContactLink>
          <Link className="btn btn-outline btn-on-dark" href="/zakaat">
            Zakaat calculator
          </Link>
        </div>
      </div>
      <div className="bankcard">
        <h3>Banking Details</h3>
        {donations.bank.map(([label, value]) => (
          <div key={label} className="bankrow">
            <span>{label}</span>
            <b>
              {value}
              {label === "Account number" && (
                <CopyButton label={label} copied={copied} onCopy={() => copy(label, value)} />
              )}
            </b>
          </div>
        ))}
        <div className="bankrow">
          <span>Reference</span>
          <b>
            {loading ? "…" : reference}
            {!loading && <CopyButton label="Reference" copied={copied} onCopy={() => copy("Reference", reference)} />}
          </b>
        </div>
        <button className="copy" onClick={() => copy("all", all)}>
          {copied === "all" ? "Banking details copied" : "Copy banking details"}
        </button>
      </div>
    </div>
  );
}

function CopyButton({ label, copied, onCopy }: { label: string; copied: string; onCopy: () => void }) {
  return (
    <button type="button" className="copy-one" aria-label={`Copy ${label.toLowerCase()}`} onClick={onCopy}>
      {copied === label ? "Copied" : "Copy"}
    </button>
  );
}

const untilDate = (day: string) =>
  new Date(day).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
