-- What the More Info button on an event or class shows.
ALTER TABLE events ADD COLUMN details TEXT NOT NULL DEFAULT '';
ALTER TABLE classes ADD COLUMN details TEXT NOT NULL DEFAULT '';

-- Bosmont's starting events and classes.
UPDATE events SET details = 'Join us for our weekly reminder and congregational gathering.' WHERE title = 'Jumu''ah Bayaan';
UPDATE events SET details = 'An evening reflecting on the life and teachings of Rasulullah ﷺ.' WHERE title = 'Seerah Programme';
UPDATE events SET details = 'Spend time together and take part in uplifting community activities.' WHERE title = 'Community Programme';
UPDATE classes SET details = 'Build confidence in recitation, memorisation and understanding.' WHERE title = 'Qur''an Classes';
UPDATE classes SET details = 'Learn Arabic through a structured programme for different levels.' WHERE title = 'Arabic Classes';
UPDATE classes SET details = 'Essential knowledge, lessons and guidance for daily life.' WHERE title = 'Islamic Studies';
