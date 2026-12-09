import { cookies } from "next/headers";
import { db } from "./db";

/**
 * SUPREME can do everything, including managing people. MANAGER looks after the
 * salaah times, events and classes. Supremes can only be made with
 * scripts/add-supreme.mjs, never from the dashboard.
 */
export type Admin = { id: number; name: string; email: string; role: "SUPREME" | "MANAGER" };

const COOKIE = "bmic_session";
const WEEK = 7 * 86400;

export const now = () => Math.floor(Date.now() / 1000);

export async function sha256(text: string) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Buffer.from(hash).toString("hex");
}

export const newToken = () => Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString("base64url");

/** Whoever is signed in, or null. */
export async function getAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  return db()
    .prepare(
      "SELECT a.id, a.name, a.email, a.role FROM sessions s JOIN admins a ON a.id = s.admin_id WHERE s.token_hash = ? AND s.expires > ?",
    )
    .bind(await sha256(token), now())
    .first<Admin>();
}

export async function signIn(adminId: number) {
  const token = newToken();
  await db().batch([
    db().prepare("DELETE FROM sessions WHERE expires < ?").bind(now()),
    db()
      .prepare("INSERT INTO sessions (token_hash, admin_id, expires) VALUES (?, ?, ?)")
      .bind(await sha256(token), adminId, now() + WEEK),
  ]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: WEEK,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db().prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
  jar.delete(COOKIE);
}

/** A one-time code, good for a week, for choosing a password. Only its hash is kept. */
export async function newPasswordCode(adminId: number) {
  const token = newToken();
  await db()
    .prepare("UPDATE admins SET link_hash = ?, link_expires = ? WHERE id = ?")
    .bind(await sha256(token), now() + WEEK, adminId)
    .run();
  return token;
}
