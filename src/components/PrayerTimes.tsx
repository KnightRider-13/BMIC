"use client";

import type { SalaahDay } from "@/lib/api";
import { prayers, type PrayerKey } from "@/lib/content";
import { useMasjidClock, useSalaahDays } from "@/lib/hooks";
import { salaahSettings } from "@/lib/site";
import { formatDate, pad, toMinutes } from "@/lib/time";

type Times = Record<PrayerKey, string> & { sunset: string };

/** The six times shown, from the API's day. */
const timesOf = (day: SalaahDay): Times => ({
  fajr: day.times.fajr,
  sunrise: day.times.sunrise,
  zuhr: day.times.zuhr,
  asr: salaahSettings.asr === "hanafi" ? day.times.asrHanafi : day.times.asrShafi,
  maghrib: day.times.maghrib,
  isha: day.times.esha,
  sunset: day.times.sunset,
});

const SKY = {
  night: "linear-gradient(180deg,#101d39 0%,#344f72 53%,#b87859 100%)",
  dawn: "linear-gradient(180deg,#4b6585 0%,#e5b17a 55%,#9d8b6d 100%)",
  day: "linear-gradient(180deg,#3982ad 0%,#76b1cc 55%,#d2c3a1 100%)",
  dusk: "linear-gradient(180deg,#345e83 0%,#d98967 58%,#5a6653 100%)",
  evening: "linear-gradient(180deg,#101b35 0%,#273c5d 54%,#654c5b 100%)",
};

/** Everything on screen that depends on the time, at the masjid. */
function computeScene(now: Date, today: Times, tomorrow: Times | undefined) {
  const m = now.getUTCHours() * 60 + now.getUTCMinutes();
  const secs = m * 60 + now.getUTCSeconds();
  const t = Object.fromEntries(Object.entries(today).map(([k, v]) => [k, toMinutes(v)])) as Record<keyof Times, number>;
  const { fajr, sunrise, zuhr, asr, maghrib, isha, sunset } = t;

  // The sun travels the arc from sunrise to sunset and waits on the horizon otherwise.
  let x: number, y: number;
  if (m < sunrise) {
    x = Math.max(0.04, Math.min(0.14, (m / sunrise) * 0.14));
    y = 0.89;
  } else if (m > sunset) {
    x = Math.min(0.98, 0.87 + ((m - sunset) / (1440 - sunset)) * 0.13);
    y = 0.89;
  } else {
    const progress = (m - sunrise) / (sunset - sunrise);
    x = 0.12 + 0.76 * progress;
    y = 0.78 - 0.65 * Math.sin(Math.PI * progress);
  }

  const sky =
    m < fajr ? SKY.night
    : m < sunrise + 75 ? SKY.dawn
    : m < asr ? SKY.day
    : m < sunset + 20 ? SKY.dusk
    : SKY.evening;

  const status =
    m < fajr ? "Night · waiting for Fajr"
    : m < sunrise ? "Pre-dawn · Fajr time"
    : m < sunrise + 75 ? "Sunrise · the sky is waking"
    : m < zuhr ? "Morning light"
    : m < asr ? "The sun is high · Zuhr time"
    : m < sunset ? "Afternoon · moving toward sunset"
    : m < isha ? "After sunset · Maghrib time"
    : "Night · Isha time";

  const active: PrayerKey =
    m < fajr ? "isha"
    : m < sunrise ? "fajr"
    : m < zuhr ? "sunrise"
    : m < asr ? "zuhr"
    : m < maghrib ? "asr"
    : m < isha ? "maghrib"
    : "isha";

  // After Isha, the next salaah is tomorrow's Fajr.
  const nextToday = prayers.find((p) => t[p.key] > m);
  const next = nextToday ?? prayers[0];
  const nextTime = nextToday ? today[next.key] : (tomorrow?.fajr ?? today.fajr);
  let remain = toMinutes(nextTime) * 60 - secs;
  if (remain <= 0) remain += 86400;
  const countdown = `${pad(Math.floor(remain / 3600))}:${pad(Math.floor(remain / 60) % 60)}:${pad(remain % 60)}`;

  return {
    clock: `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}`,
    sun: { left: `${x * 100}%`, top: `${y * 100}%`, opacity: m < fajr - 30 || m > isha + 15 ? 0.35 : 1 },
    sky,
    starsOpacity: m < sunrise - 15 || m > sunset + 30 ? 0.55 : 0.12,
    status,
    active,
    minutesNow: m,
    minutesOf: t,
    next,
    nextTime,
    countdown,
  };
}

const LABEL_CLASS: Record<PrayerKey, string> = {
  fajr: "label-fajr",
  sunrise: "label-sunrise",
  zuhr: "label-zuhr",
  asr: "label-asr",
  maghrib: "label-maghrib",
  isha: "label-isha",
};

export function PrayerTimes() {
  const now = useMasjidClock();
  const { data: days, failed } = useSalaahDays();
  const today = days?.[0] && timesOf(days[0]);
  const tomorrow = days?.[1] && timesOf(days[1]);
  const scene = now && today ? computeScene(now, today, tomorrow) : null;
  const next = scene?.next ?? prayers[0];
  const show = (key: PrayerKey) => today?.[key] ?? "--:--";

  return (
    <>
      <div className="prayer-v2-head">
        <div>
          <div className="kicker">Daily worship</div>
          <h2>
            Follow the sun.
            <br />
            <span>Find your prayer.</span>
          </h2>
          <p className="prayer-sub">
            A visual guide to the rhythm of the day. The sky and sun follow the time in {salaahSettings.place}, with
            today&apos;s salaah times alongside.
          </p>
        </div>
        <a className="live-clock" href="/salaah-times" title="Open the Salaah Tracker and times board">
          <span className="live-dot" />
          <div>
            <small>LOCAL TIME · {salaahSettings.place.toUpperCase()}</small>
            <strong>{scene?.clock ?? (now ? `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}` : "--:--")}</strong>
            <span>
              {now ? formatDate(now.getTime(), { weekday: "long", day: "numeric", month: "long" }) : "Loading date"}
              {days?.[0] && ` · ${days[0].hijri.day} ${days[0].hijri.monthName}`}
            </span>
            <span className="live-link">Salaah Tracker &amp; times board ↗</span>
          </div>
        </a>
      </div>

      <div className="sun-scene">
        <div className="sky-layer" style={scene ? { background: scene.sky } : undefined}>
          <div className="sky-stars" style={scene ? { opacity: scene.starsOpacity } : undefined} />
          <div className="sky-cloud cloud-a" />
          <div className="sky-cloud cloud-b" />
          <div className="sky-horizon" />
          <div className="sun-track">
            <svg viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
              <path className="sun-arc" d="M70 310 Q500 -220 930 310" />
              <path className="sun-arc-dash" d="M70 310 Q500 -220 930 310" />
            </svg>
            <div className="sun-position" style={scene?.sun}>
              <div className="sun-core" />
              <div className="sun-rays" />
            </div>
            {prayers.map((p) => (
              <div key={p.key} className={`sun-label ${LABEL_CLASS[p.key]}`}>
                <b>{p.name.toUpperCase()}</b>
                <span>{show(p.key)}</span>
              </div>
            ))}
          </div>
          <div className="scene-caption">
            <span>{scene?.status ?? (failed ? "Salaah times couldn't be loaded" : "Loading today's times…")}</span>
            <span className="scene-current">
              <i />
              <span>{scene ? `Sun position follows ${salaahSettings.place} time` : "Awaiting current time"}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="prayer-dashboard">
        <div className="prayer-times-panel">
          <div className="panel-head">
            <strong>Today&apos;s salaah times</strong>
            <span className="small-tag">{salaahSettings.place.toUpperCase()} · START TIMES</span>
          </div>
          <div className="prayer-list">
            {prayers.map((p) => {
              const isActive = scene?.active === p.key;
              const isPast = !!scene && !isActive && scene.minutesOf[p.key] < scene.minutesNow;
              return (
                <div key={p.key} className={`prayer-item${isActive ? " active" : ""}${isPast ? " past" : ""}`}>
                  <span className="prayer-icon">{p.icon}</span>
                  <div>
                    <b>{p.name}</b>
                    <small>{p.key === "asr" ? (salaahSettings.asr === "hanafi" ? "Hanafi" : "Shafi'i") : p.hint}</small>
                  </div>
                  <time>{show(p.key)}</time>
                </div>
              );
            })}
          </div>
          <p className="time-note">
            {failed
              ? "Today's times couldn't be loaded. Please check your connection and try again."
              : `Start times for ${salaahSettings.place} from salaahtimes.co.za. Jamaat times are announced at the masjid.`}
          </p>
        </div>
        <div className="prayer-next-panel">
          <div className="next-prayer-kicker">UP NEXT</div>
          <strong>{next.name}</strong>
          <div className="next-prayer-time">{scene?.nextTime ?? "--:--"}</div>
          <p>{scene ? next.message : "The next prayer is approaching."}</p>
          <div className="countdown">
            <small>TIME REMAINING</small>
            <b>{scene?.countdown ?? "--:--:--"}</b>
          </div>
        </div>
      </div>
    </>
  );
}
