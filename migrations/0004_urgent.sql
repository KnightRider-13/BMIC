-- Urgent announcements, such as a janazah, are shown before the others.
ALTER TABLE announcements ADD COLUMN urgent INTEGER NOT NULL DEFAULT 0;
