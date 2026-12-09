CREATE TABLE admins (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'MANAGER' CHECK (role IN ('SUPREME', 'MANAGER')),
  key_hash TEXT,
  link_hash TEXT UNIQUE,
  link_expires INTEGER
);

CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  admin_id INTEGER NOT NULL REFERENCES admins (id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);

-- Recent sign-in attempts, to slow down password guessing.
CREATE TABLE attempts (ip TEXT NOT NULL, email TEXT NOT NULL, at INTEGER NOT NULL);

-- The salaah times the masjid has set itself, as one JSON object.
CREATE TABLE salaah_times (id INTEGER PRIMARY KEY CHECK (id = 1), times TEXT NOT NULL);

CREATE TABLE events (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  venue TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT ''
);

CREATE TABLE classes (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  audience TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL,
  days TEXT NOT NULL,
  time TEXT NOT NULL,
  teacher TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT ''
);

-- Uploaded event photos: JPEG, as base64.
CREATE TABLE images (id TEXT PRIMARY KEY, data TEXT NOT NULL);

INSERT INTO events (title, date, time, venue, image) VALUES
  ('Jumu''ah Bayaan', '2026-12-11', 'After Jumu''ah', 'Main Musallah', '/images/jumuah.webp'),
  ('Seerah Programme', '2026-12-13', 'After Maghrib', 'Lecture Hall', '/images/seerah.webp'),
  ('Community Programme', '2026-12-19', '09:00 – 12:00', 'Masjid Grounds', '/images/community.webp');

INSERT INTO classes (title, audience, icon, days, time, teacher, phone) VALUES
  ('Qur''an Classes', 'All Ages', 'quran', 'Mon – Thur', 'To be confirmed', 'To be added', ''),
  ('Arabic Classes', 'Beginners & Intermediate', 'arabic', 'To be confirmed', 'To be confirmed', 'To be added', ''),
  ('Islamic Studies', 'Adults', 'learning', 'To be confirmed', 'To be confirmed', 'To be added', '');
