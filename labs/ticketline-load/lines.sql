-- what do the lines between the shop and the database do now?
SELECT state, count(*)
FROM pg_stat_activity
WHERE client_addr IS NOT NULL      -- only programs that come over the network
GROUP BY state;
