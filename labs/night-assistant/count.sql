SELECT application_name, count(*)
FROM pg_stat_activity
WHERE application_name <> ''
GROUP BY application_name
ORDER BY count(*) DESC;
