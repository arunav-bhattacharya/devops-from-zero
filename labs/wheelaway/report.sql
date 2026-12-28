-- A long report. The 20 seconds of sleep stand for the work with the numbers.
BEGIN;
SELECT count(*) AS bookings FROM booking;
SELECT pg_sleep(20);
COMMIT;
