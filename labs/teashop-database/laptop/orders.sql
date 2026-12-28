-- The table of the shop. The shop chooses the number of each order, and each number can come only one time.
CREATE TABLE orders (
    number integer PRIMARY KEY,
    tea    text NOT NULL
);
INSERT INTO orders VALUES (5001, 'Assam'), (5002, 'Sencha'), (5003, 'Rooibos');

-- db1 says "saved" only after db2 has the same line of the journal on its disk.
ALTER SYSTEM SET synchronous_standby_names = 'db2';
