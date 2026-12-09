// Adds a supreme to the dashboard, or gives an existing one a new password link.
// This is the only way to make a supreme.
//
//   node scripts/add-supreme.mjs "Name" name@example.com          this computer
//   node scripts/add-supreme.mjs "Name" name@example.com --live   the live site

import { execFileSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";

const live = process.argv.includes("--live");
const [name, address] = process.argv.slice(2).filter((a) => a !== "--live");
const email = address?.trim().toLowerCase();
if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email ?? "")) {
  console.error('Usage: node scripts/add-supreme.mjs "Name" name@example.com [--live]');
  process.exit(1);
}

const code = randomBytes(32).toString("base64url");
const hash = createHash("sha256").update(code).digest("hex");
const expires = Math.floor(Date.now() / 1000) + 7 * 86400;
const text = (value) => `'${value.replaceAll("'", "''")}'`;

execFileSync(
  process.execPath,
  [
    "node_modules/wrangler/bin/wrangler.js",
    "d1",
    "execute",
    "bmic",
    live ? "--remote" : "--local",
    "--yes",
    "--command",
    `INSERT INTO admins (name, email, role, link_hash, link_expires)
     VALUES (${text(name)}, ${text(email)}, 'SUPREME', '${hash}', ${expires})
     ON CONFLICT (email) DO UPDATE SET name = excluded.name, role = 'SUPREME',
       link_hash = excluded.link_hash, link_expires = excluded.link_expires`,
  ],
  { stdio: ["ignore", "ignore", "inherit"] },
);

// The live address: change it once the site has its own domain (see siteUrl in src/lib/site.ts).
const site = live ? "https://bmic.fahmay17.workers.dev" : "http://localhost:3000";
console.log(`\nPrivate link for ${name} to choose a password (works once, for 7 days):\n\n${site}/#welcome=${code}\n`);
