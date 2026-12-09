/**
 * Turns a password into a key in the browser, slowly on purpose so that guessing
 * is expensive. The server never sees the password, and stores only a hash of
 * the key. (Cloudflare limits how long the server itself may spend on this.)
 */
export async function passwordKey(email: string, password: string) {
  const encode = (text: string) => new TextEncoder().encode(text);
  const material = await crypto.subtle.importKey("raw", encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: encode(`bmic-dashboard:${email.trim().toLowerCase()}`),
      iterations: 600000,
    },
    material,
    256,
  );
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, "0")).join("");
}
