-- Two million example bookings, with the numbers 1001 to 2001000.
INSERT INTO booking (number, code)
SELECT n, lpad((random() * 9999)::int::text, 4, '0')
FROM generate_series(1001, 2001000) AS n;
