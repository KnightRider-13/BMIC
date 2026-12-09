import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAdmin, type Admin } from "@/lib/auth";
import { masjidToday } from "@/lib/content";
import { db, loadContent } from "@/lib/db";
import timetable from "@/lib/timetable.json";
import { metadata as notFoundMetadata } from "../not-found";
import { Dashboard } from "./Dashboard";

// The same title as any wrong link, unless signed in. Even then it doesn't name the
// dashboard, as it stays in the browser's history.
export async function generateMetadata(): Promise<Metadata> {
  return (await getAdmin()) ? {} : notFoundMetadata;
}

export type Person = Admin & { joined: number };

export default async function AdminPage() {
  const admin = await getAdmin();
  // To anyone else, there is nothing here.
  if (!admin) notFound();

  const people =
    admin.role === "SUPREME"
      ? (
          await db()
            .prepare("SELECT id, name, email, role, key_hash IS NOT NULL AS joined FROM admins ORDER BY role DESC, id")
            .all<Person>()
        ).results
      : null;

  return (
    <main className="tw">
      <Dashboard
        admin={admin}
        content={await loadContent()}
        people={people}
        today={masjidToday()}
        timetable={timetable}
      />
    </main>
  );
}
