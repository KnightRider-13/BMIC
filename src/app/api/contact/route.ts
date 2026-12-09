import { getCloudflareContext } from "@opennextjs/cloudflare";

declare global {
  interface CloudflareEnv {
    TURNSTILE_SECRET: string;
  }
}

/** Asks Cloudflare whether the form's spam check was passed. */
async function passedCheck(answer: string, ip: string | null) {
  // The test secret goes with the test key in SpamCheck.
  const secret =
    process.env.NODE_ENV === "development"
      ? "1x0000000000000000000000000000000AA"
      : getCloudflareContext().env.TURNSTILE_SECRET;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: answer, ...(ip && { remoteip: ip }) }),
    });
    return ((await res.json()) as { success: boolean }).success;
  } catch {
    return false;
  }
}

// Receives the contact form. It validates the fields but does not send
// anything yet: wire up an email service (e.g. Resend, SMTP) where marked.

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 422 });
  }

  const answer = String(body["cf-turnstile-response"] ?? "");
  if (!answer || !(await passedCheck(answer, request.headers.get("cf-connecting-ip")))) {
    return Response.json({ error: "The security check was not passed." }, { status: 403 });
  }

  // TODO: deliver the message (email, database, etc.).
  console.log("Contact form submission", { name, email, phone, subject, message });

  return Response.json({ ok: true });
}
