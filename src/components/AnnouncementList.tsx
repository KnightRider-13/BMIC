"use client";

import { useContent } from "@/lib/useContent";

/** Every current announcement from the dashboard, urgent ones first. */
export function AnnouncementList() {
  const { content, failed } = useContent();
  const items = content?.announcements;

  if (!items?.length) {
    return (
      <div className="announcementbox">
        <div className="announcementicon">📢</div>
        <div>
          <h3>Community notices</h3>
          <p>
            {items
              ? "There are no announcements right now. Programme changes and important notices will appear here."
              : failed
                ? "The announcements couldn't be loaded. Please try again in a few minutes."
                : "Loading announcements…"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="announcement-list">
      {items.map((a) => (
        <div key={a.id} className={`announcementbox${a.urgent ? " is-urgent" : ""}`}>
          <div className="announcementicon">{a.urgent ? "❗" : "📢"}</div>
          <div>
            <h3>{a.title}</h3>
            {a.details && <p>{a.details}</p>}
            <span className="until">
              Until{" "}
              {new Date(a.until).toLocaleDateString("en-GB", {
                weekday: "short",
                day: "numeric",
                month: "long",
                timeZone: "UTC",
              })}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
