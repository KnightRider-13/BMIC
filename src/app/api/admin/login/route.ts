import { getAdmin, now, sha256, signIn } from "@/lib/auth";
import { db } from "@/lib/db";

const WINDOW = 15 * 60;

/** Is this visitor already signed in? To anyone else, there is nothing here. */
export async function GET() {
  return new Response(null, { status: (await getAdmin()) ? 204 : 404 });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 200);
  const key = String(body?.key ?? "");
  const ip = request.headers.get("cf-connecting-ip") ?? "local";

  // Counted before the password is checked, so that many tries at once don't slip through.
  const results = await db().batch<{ byIp: number; byEmail: number }>([
    db().prepare("DELETE FROM attempts WHERE at < ?").bind(now() - WINDOW),
    db().prepare("INSERT INTO attempts (ip, email, at) VALUES (?, ?, ?)").bind(ip, email, now()),
    db()
      .prepare("SELECT COALESCE(SUM(ip = ?1), 0) AS byIp, COALESCE(SUM(email = ?2), 0) AS byEmail FROM attempts")
      .bind(ip, email),
  ]);
  const { byIp, byEmail } = results[2].results[0];
  if (byIp > 6 || byEmail > 40) {
    return Response.json({ error: "Too many tries. Please wait 15 minutes." }, { status: 429 });
  }

  const admin = await db()
    .prepare("SELECT id FROM admins WHERE email = ? AND key_hash = ?")
    .bind(email, await sha256(key))
    .first<{ id: number }>();
  if (!admin) return Response.json({ error: "That email or password isn't right." }, { status: 401 });

  await db().prepare("DELETE FROM attempts WHERE ip = ? AND email = ?").bind(ip, email).run();
  await signIn(admin.id);
  return Response.json({ ok: true });
}
