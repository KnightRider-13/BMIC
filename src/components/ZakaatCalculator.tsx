"use client";

import { useEffect, useState } from "react";
import { getMetalPrices } from "@/lib/api";

/** Grams of pure silver for the nisaab, as used by South African ulama. */
const NISAAB_GRAMS = 612.36;

const rand = (n: number) => `R ${n.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const FIELDS = [
  { name: "cash", label: "Cash and bank savings" },
  { name: "shares", label: "Shares and investments" },
  { name: "gold", label: "Gold", grams: true },
  { name: "silver", label: "Silver", grams: true },
  { name: "stock", label: "Business stock" },
  { name: "owed", label: "Money owed to you" },
  { name: "debts", label: "Debts to pay within the year", wide: true },
] as const;

/** Works everything out in the browser. Nothing typed here is sent or kept. */
export function ZakaatCalculator() {
  const [prices, setPrices] = useState<{ gold: number; silver: number; asOf: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const [carat, setCarat] = useState(22);
  const [amounts, setAmounts] = useState<Record<string, string>>({});

  useEffect(() => {
    getMetalPrices()
      .then(setPrices)
      .catch(() => setFailed(true));
  }, []);

  const amount = (name: string) => Math.max(0, Number(amounts[name]) || 0);
  const nisaab = prices && prices.silver * NISAAB_GRAMS;
  const total =
    prices &&
    amount("cash") +
      amount("shares") +
      amount("stock") +
      amount("owed") +
      amount("gold") * (carat / 24) * prices.gold +
      amount("silver") * prices.silver -
      amount("debts");
  const due = total !== null && nisaab !== null && total >= nisaab;

  return (
    <div className="zk-layout">
      <form className="zk-form" onSubmit={(e) => e.preventDefault()}>
        <div className="zk-head">
          <div className="kicker">Purify your wealth</div>
          <h1>Zakaat calculator</h1>
          <p>
            Enter what you own today. Zakaat is 2.5% of your zakaatable wealth once it has stayed above the nisaab for
            one Islamic year.
          </p>
        </div>
        <div className="zk-fields">
          {FIELDS.map((f) => (
            <div key={f.name} className={"wide" in f ? "zk-field zk-wide" : "zk-field"}>
              <label htmlFor={`zk-${f.name}`}>{f.label}</label>
              <div className="zk-input">
                <span>{"grams" in f ? "g" : "R"}</span>
                <input
                  id={`zk-${f.name}`}
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  placeholder="0"
                  value={amounts[f.name] ?? ""}
                  onChange={(e) => setAmounts((all) => ({ ...all, [f.name]: e.target.value }))}
                  // Scrolling the page would otherwise change the number.
                  onWheel={(e) => e.currentTarget.blur()}
                />
                {f.name === "gold" && (
                  <select aria-label="Gold purity" value={carat} onChange={(e) => setCarat(Number(e.target.value))}>
                    {[24, 22, 21, 18, 14, 9].map((c) => (
                      <option key={c} value={c}>
                        {c} carat
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="zk-privacy">Everything is worked out on your device. Nothing you enter is sent or saved.</p>
      </form>

      <aside className="zk-result" aria-live="polite">
        <small>Your zakaat</small>
        <strong>{total === null ? "–" : rand(due ? total * 0.025 : 0)}</strong>
        <p>
          {failed
            ? "Today's gold and silver prices couldn't be loaded. Please try again later."
            : !prices
              ? "Loading today's gold and silver prices…"
              : due
                ? "Due once your wealth has stayed above the nisaab for one Islamic year."
                : total !== null && total > 0
                  ? "Your wealth is below the nisaab, so no zakaat is due."
                  : "Enter your amounts to see what is due."}
        </p>
        <dl>
          <div>
            <dt>Your zakaatable wealth</dt>
            <dd>{total === null ? "–" : rand(Math.max(0, total))}</dd>
          </div>
          <div>
            <dt>Nisaab today ({NISAAB_GRAMS}g silver)</dt>
            <dd>{nisaab === null ? "–" : rand(nisaab)}</dd>
          </div>
          <div>
            <dt>Gold (24ct) per gram</dt>
            <dd>{prices ? rand(prices.gold) : "–"}</dd>
          </div>
          <div>
            <dt>Silver per gram</dt>
            <dd>{prices ? rand(prices.silver) : "–"}</dd>
          </div>
        </dl>
        <p className="zk-note">
          Spot prices from ummahapi.com
          {prices && `, ${new Date(prices.asOf).toLocaleString("en-ZA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Johannesburg" })}`}
          . Please consult the ulama on your own circumstances.
        </p>
      </aside>
    </div>
  );
}
