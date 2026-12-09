-- A class can now have a photo instead of an icon, so it keeps the picture's path.
ALTER TABLE classes RENAME COLUMN icon TO image;
UPDATE classes SET image = '/icons/' || image || '.webp';

-- Shown on the home page up to and including the day in "until".
CREATE TABLE announcements (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  until TEXT NOT NULL
);
