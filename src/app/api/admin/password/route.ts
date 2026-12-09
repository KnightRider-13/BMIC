import { now, sha256, signIn } from "@/lib/auth";
import { db } from "@/lib/db";

/**
 * For someone with a one-time link. The code alone says whose it is; with a
 * password key as well, it sets their password and signs them in.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const link = await sha256(String(body?.code ?? ""));
  const key = body?.key;

  const admin = await db()
    .prepare("SELECT id, name, email FROM admins WHERE link_hash = ? AND link_expires > ?")
    .bind(link, now())
    .first<{ id: number; name: string; email: string }>();
  if (!admin) {
    return Response.json({ error: "This link has expired or was already used." }, { status: 410 });
  }
  if (key === undefined) return Response.json({ name: admin.name, email: admin.email });
  if (!/^[0-9a-f]{64}$/.test(String(key))) return Response.json({ error: "Invalid request" }, { status: 400 });

  await db().batch([
    db()
      .prepare("UPDATE admins SET key_hash = ?, link_hash = NULL, link_expires = NULL WHERE id = ?")
      .bind(await sha256(key), admin.id),
    db().prepare("DELETE FROM sessions WHERE admin_id = ?").bind(admin.id),
  ]);
  await signIn(admin.id);
  return Response.json({ ok: true });
}
