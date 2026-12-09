"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { passwordKey } from "@/lib/passwordKey";
import { fieldClass, labelClass, Modal } from "./Modal";

async function post(url: string, body: object) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await res.json();
  } catch {
    return { error: "Something went wrong. Please try again." };
  }
}

/** Signs in, or with a one-time code, lets its owner choose a password first. */
export default function LoginModal({ code, onClose }: { code: string; onClose: () => void }) {
  const router = useRouter();
  const [person, setPerson] = useState<{ name: string; email: string } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!code) return;
    post("/api/admin/password", { code }).then((res) => (res.error ? setError(res.error) : setPerson(res)));
  }, [code]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    const email = person?.email ?? String(form.get("email"));
    if (code && password !== form.get("again")) return setError("The two passwords are different.");
    setError("");
    setBusy(true);
    const key = await passwordKey(email, password);
    const res = await post(code ? "/api/admin/password" : "/api/admin/login", code ? { code, key } : { email, key });
    setBusy(false);
    if (res.error) return setError(res.error);
    onClose();
    router.push("/admin");
  }

  return (
    <Modal title={code ? "Choose a Password" : "Sign In"} onClose={onClose}>
      {person && (
        <p className="mt-2 text-sm text-ink/75">
          Assalaamu alaykum {person.name}. You&apos;ll sign in with {person.email} and this password.
        </p>
      )}
      {(!code || person) && (
        <form onSubmit={submit} className="mt-5 space-y-4">
          <label className={code ? "hidden" : labelClass}>
            Email address
            <input
              name="email"
              type="email"
              required
              readOnly={Boolean(code)}
              defaultValue={person?.email}
              autoComplete="username"
              className={fieldClass}
            />
          </label>
          <label className={labelClass}>
            Password
            <input
              name="password"
              type="password"
              required
              minLength={code ? 10 : undefined}
              placeholder={code ? "At least 10 characters" : undefined}
              autoComplete={code ? "new-password" : "current-password"}
              className={fieldClass}
            />
          </label>
          {code && (
            <label className={labelClass}>
              Password again
              <input name="again" type="password" required autoComplete="new-password" className={fieldClass} />
            </label>
          )}
          <button disabled={busy} className="btn-red w-full justify-center disabled:opacity-60">
            {busy ? "One moment…" : code ? "Save and Sign In" : "Sign In"}
          </button>
        </form>
      )}
      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}
    </Modal>
  );
}
