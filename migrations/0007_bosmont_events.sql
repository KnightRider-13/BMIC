-- The masjid's own events, from its previous website, in place of the samples in 0001.
DELETE FROM events WHERE
  (title = 'Jumu''ah Bayaan' AND date = '2026-12-11') OR
  (title = 'Seerah Programme' AND date = '2026-12-13') OR
  (title = 'Community Programme' AND date = '2026-12-19');

INSERT INTO events (title, date, time, venue, image, details) VALUES
  ('Opening of the Bosmont Palestinian Information Centre', '2026-12-12', '16:00', 'Bosmont Masjid', '/images/hero-palestine.webp',
   'An initiative for awareness, education, community and solidarity, in support of Palestine and humanity.'),
  ('Annual Pre-Ramadaan Fete', '2027-01-30,2027-01-31', 'To be confirmed', '', '/images/community.webp',
   'Where friends meet. Save the date! Stall bookings open on 15 December 2026.');
