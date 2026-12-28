-- runs one time, when the database starts for the first time
CREATE TABLE orders (id int PRIMARY KEY, books int, customer text);
CREATE TABLE books  (shelf int, title text);
INSERT INTO books SELECT n % 60 + 1, 'book ' || n FROM generate_series(1, 7200) n;

CREATE ROLE shop   LOGIN PASSWORD 'practice-only';
CREATE ROLE report LOGIN PASSWORD 'practice-only';
GRANT SELECT, INSERT ON orders TO shop;
GRANT SELECT ON books TO report;

-- the sign-in of the assistant: it can count connections, and nothing more
CREATE ROLE assistant LOGIN PASSWORD 'practice-only' CONNECTION LIMIT 1;
GRANT pg_use_reserved_connections TO assistant;
