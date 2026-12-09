-- What the donations section asks for, up to and including the day in "until".
-- After that it goes back to normal donations.
CREATE TABLE appeal (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  title TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  reference TEXT NOT NULL,
  until TEXT NOT NULL
);
