-- An event can repeat: "daily", "weekly" or "fortnightly", from its date(s),
-- up to and including "until" if there is one.
ALTER TABLE events ADD COLUMN repeat TEXT NOT NULL DEFAULT '';
ALTER TABLE events ADD COLUMN until TEXT NOT NULL DEFAULT '';

-- One day of a repeating event that isn't as usual. An empty field keeps the
-- usual one; skip leaves the day out.
CREATE TABLE event_dates (
  event_id INTEGER NOT NULL,
  day TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  time TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  skip INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (event_id, day)
);
