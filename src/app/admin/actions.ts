"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, getAdmin, newPasswordCode } from "@/lib/auth";
import { icons, masjidToday, photos, repeats } from "@/lib/content";
import { db } from "@/lib/db";
import { salaahNames } from "@/lib/salaah";

// Every action checks who is asking: they can be called without the page.
// Each returns a message if something is wrong.

const SIGNED_OUT = "You have been signed out. Please sign in again.";
const BAD_PHOTO = "That photo can't be used. Please try another one.";
const NOT_ALLOWED = "Only a supreme can do that.";

const text = (form: FormData, name: string, max = 80) =>
  String(form.get(name) ?? "")
    .trim()
    .slice(0, max);

export async function saveSalaah(form: FormData) {
  if (!(await getAdmin())) return SIGNED_OUT;
  const fields = [
    ...salaahNames.flatMap((name) => [`${name}Athaan`, `${name}Jamaat`]),
    "HolidayZuhrAthaan",
    "HolidayZuhrJamaat",
    "JumuahLecture",
    "JumuahJamaat",
  ];
  const times = Object.fromEntries(
    fields.map((f) => [f, text(form, f)]).filter(([, time]) => /^([01]\d|2[0-3]):[0-5]\d$/.test(time)),
  );
  await db()
    .prepare("INSERT INTO salaah_times (id, times) VALUES (1, ?) ON CONFLICT (id) DO UPDATE SET times = excluded.times")
    .bind(JSON.stringify(times))
    .run();
  refresh();
}

const isDate = (date: string) => /^\d{4}-\d\d-\d\d$/.test(date) && !Number.isNaN(Date.parse(date));

/**
 * The picture chosen in the form. An event has one of our photos, the one it
 * already had, or a new upload, which `store` then saves. A class has one of
 * our icons. Null if the upload can't be used.
 */
async function picture(form: FormData, kind: "photo" | "icon") {
  const image = text(form, "image", 200);
  if (kind === "icon") return { image: icons.includes(image) ? image : icons[0], store: [] };
  const photo = form.get("photo");
  if (!image.startsWith("blob:") || !(photo instanceof File)) {
    return { image: /^\/(images|api\/images)\/[\w-]+(\.webp)?$/.test(image) ? image : photos[0], store: [] };
  }
  const data = Buffer.from(await photo.arrayBuffer());
  if (data.length > 900000 || data[0] !== 0xff || data[1] !== 0xd8) return null;
  const id = crypto.randomUUID();
  return {
    image: `/api/images/${id}`,
    store: [db().prepare("INSERT INTO images (id, data) VALUES (?, ?)").bind(id, data.toString("base64"))],
  };
}

/** Removes uploaded photos that nothing uses any more. */
const tidyImages = () =>
  db().prepare(
    "DELETE FROM images WHERE '/api/images/' || id NOT IN (SELECT image FROM events UNION SELECT image FROM event_dates UNION SELECT image FROM classes)",
  );

/** Adds a row, or changes it if the form has its id. */
function save(table: "events" | "classes" | "announcements", form: FormData, values: Record<string, string | number>) {
  const columns = Object.keys(values);
  const id = Number(form.get("id"));
  return id
    ? db()
        .prepare(`UPDATE ${table} SET ${columns.map((c) => `${c} = ?`).join(", ")} WHERE id = ?`)
        .bind(...Object.values(values), id)
    : db()
        .prepare(`INSERT INTO ${table} (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`)
        .bind(...Object.values(values));
}

/** The id of the row `save` changed or added. */
const savedId = (form: FormData, done: { meta: { last_row_id: number } }) =>
  Number(form.get("id")) || done.meta.last_row_id;

export async function saveEvent(form: FormData) {
  if (!(await getAdmin())) return SIGNED_OUT;
  const values = {
    title: text(form, "title"),
    date: text(form, "date", 1000),
    time: text(form, "time"),
    venue: text(form, "venue"),
    details: text(form, "details", 600),
    repeat: text(form, "repeat") in repeats ? text(form, "repeat") : "",
    until: isDate(text(form, "until")) ? text(form, "until") : "",
  };
  if (!values.title || !values.time || !values.date.split(",").every(isDate))
    return "Please fill in the title, date and time.";
  if (values.until && values.until < values.date.split(",")[0]) return "The last day is before the first.";
  const chosen = await picture(form, "photo");
  if (!chosen) return BAD_PHOTO;
  const done = await db().batch([
    ...chosen.store,
    save("events", form, { ...values, image: chosen.image }),
    tidyImages(),
  ]);
  refresh();
  return { saved: savedId(form, done[chosen.store.length]) };
}

export async function deleteEvent(id: number) {
  if (!(await getAdmin())) return SIGNED_OUT;
  await db().batch([
    db().prepare("DELETE FROM events WHERE id = ?").bind(Number(id)),
    db().prepare("DELETE FROM event_dates WHERE event_id = ?").bind(Number(id)),
    tidyImages(),
  ]);
  refresh();
}

/** One day of a repeating event. With nothing changed, it goes back to the usual. */
export async function saveEventDay(form: FormData) {
  if (!(await getAdmin())) return SIGNED_OUT;
  const id = Number(form.get("event"));
  const day = text(form, "day");
  if (!id || !isDate(day)) return "That day can't be changed.";
  const values = {
    title: text(form, "title"),
    details: text(form, "details", 600),
    time: text(form, "time"),
    skip: form.has("skip") ? 1 : 0,
  };
  const event = await db()
    .prepare("SELECT title, details, time, image FROM events WHERE id = ?")
    .bind(id)
    .first<Record<string, string>>();
  if (!event) return "That event has been deleted.";
  // The same as usual counts as no change.
  for (const key of ["title", "details", "time"] as const) if (values[key] === event[key]) values[key] = "";
  const chosen = form.has("image") ? await picture(form, "photo") : { image: "", store: [] };
  if (!chosen) return BAD_PHOTO;
  if (chosen.image === event.image) chosen.image = "";
  const usual = !values.title && !values.details && !values.time && !chosen.image && !values.skip;
  await db().batch([
    ...chosen.store,
    usual
      ? db().prepare("DELETE FROM event_dates WHERE event_id = ? AND day = ?").bind(id, day)
      : db()
          .prepare(
            "REPLACE INTO event_dates (event_id, day, title, details, time, image, skip) VALUES (?, ?, ?, ?, ?, ?, ?)",
          )
          .bind(id, day, values.title, values.details, values.time, chosen.image, values.skip),
    tidyImages(),
  ]);
  refresh();
  return { saved: id };
}

export async function saveClass(form: FormData) {
  if (!(await getAdmin())) return SIGNED_OUT;
  const values = {
    title: text(form, "title"),
    audience: text(form, "audience"),
    days: text(form, "days"),
    time: text(form, "time"),
    teacher: text(form, "teacher"),
    phone: text(form, "phone", 30),
    details: text(form, "details", 600),
  };
  if (!values.title || !values.days || !values.time) return "Please fill in the title, days and time.";
  const chosen = await picture(form, "icon");
  if (!chosen) return BAD_PHOTO;
  const done = await db().batch([
    ...chosen.store,
    save("classes", form, { ...values, image: chosen.image }),
    tidyImages(),
  ]);
  refresh();
  return { saved: savedId(form, done[chosen.store.length]) };
}

export async function deleteClass(id: number) {
  if (!(await getAdmin())) return SIGNED_OUT;
  await db().batch([db().prepare("DELETE FROM classes WHERE id = ?").bind(Number(id)), tidyImages()]);
  refresh();
}

export async function saveAnnouncement(form: FormData) {
  if (!(await getAdmin())) return SIGNED_OUT;
  const values = {
    title: text(form, "title"),
    details: text(form, "details", 160),
    until: text(form, "until"),
    urgent: form.has("urgent") ? 1 : 0,
  };
  if (!values.title || !isDate(values.until)) return "Please fill in the title and the last day.";
  await save("announcements", form, values).run();
  refresh();
}

export async function deleteAnnouncement(id: number) {
  if (!(await getAdmin())) return SIGNED_OUT;
  await db().prepare("DELETE FROM announcements WHERE id = ?").bind(Number(id)).run();
  refresh();
}

export async function saveAppeal(form: FormData) {
  if (!(await getAdmin())) return SIGNED_OUT;
  const title = text(form, "title", 50);
  const reference = text(form, "reference", 20);
  const until = text(form, "until");
  if (!title || !reference || !isDate(until)) return "Please fill in the title, reference and last day.";
  if (until < masjidToday()) return "The last day has already passed.";
  await db()
    .prepare("REPLACE INTO appeal (id, title, details, reference, until) VALUES (1, ?, ?, ?, ?)")
    .bind(title, text(form, "details", 300), reference, until)
    .run();
  refresh();
}

export async function endAppeal() {
  if (!(await getAdmin())) return SIGNED_OUT;
  await db().prepare("DELETE FROM appeal").run();
  refresh();
}

export async function addPerson(form: FormData) {
  if ((await getAdmin())?.role !== "SUPREME") return NOT_ALLOWED;
  const name = text(form, "name");
  const email = text(form, "email", 200).toLowerCase();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please fill in a name and email address.";
  const added = await db()
    .prepare("INSERT INTO admins (name, email) VALUES (?, ?) ON CONFLICT (email) DO NOTHING")
    .bind(name, email)
    .run();
  if (!added.meta.changes) return "Someone with that email address is already here.";
  refresh();
}

/** A supreme can make a link for themselves or a manager, never for another supreme. */
export async function passwordCode(id: number): Promise<{ code?: string; error?: string }> {
  const me = await getAdmin();
  if (me?.role !== "SUPREME") return { error: NOT_ALLOWED };
  const person = await db()
    .prepare("SELECT id, role FROM admins WHERE id = ?")
    .bind(Number(id))
    .first<{ id: number; role: string }>();
  if (!person || (person.role === "SUPREME" && person.id !== me.id)) return { error: NOT_ALLOWED };
  return { code: await newPasswordCode(person.id) };
}

export async function removePerson(id: number) {
  if ((await getAdmin())?.role !== "SUPREME") return NOT_ALLOWED;
  // Their sessions go with them.
  await db().prepare("DELETE FROM admins WHERE id = ? AND role = 'MANAGER'").bind(Number(id)).run();
  refresh();
}

export async function signOut() {
  await endSession();
  redirect("/");
}
