"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Content } from "./content";

type State = { content: Content | null; failed: boolean };

const REFRESH = 5 * 60000;
const empty: State = { content: null, failed: false };
let state = empty;
let checked = 0;
const listeners = new Set<() => void>();

async function load() {
  if (Date.now() - checked < REFRESH / 2) return;
  checked = Date.now();
  try {
    const res = await fetch("/api/content", { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(String(res.status));
    state = { content: await res.json(), failed: false };
  } catch {
    checked = 0; // try again next time
    state = { ...state, failed: true };
  }
  listeners.forEach((changed) => changed());
}

const subscribe = (changed: () => void) => {
  listeners.add(changed);
  return () => listeners.delete(changed);
};

/** Shows dashboard changes right away in this tab. */
export const contentChanged = () => {
  checked = 0;
};

/** The events, classes and times from the dashboard, kept up to date while the page is open. */
export function useContent() {
  useEffect(() => {
    load();
    const id = setInterval(load, REFRESH);
    return () => clearInterval(id);
  }, []);
  return useSyncExternalStore(subscribe, () => state, () => empty);
}
