-- one row for each ticket: 20,000 guests of the concert in the park
CREATE TABLE ticket (
  number integer PRIMARY KEY,
  place  text NOT NULL,
  seat   integer,
  code   text
);
INSERT INTO ticket (number, place) SELECT n, 'park' FROM generate_series(1, 20000) AS n;

-- it gives a different seat each time: 1, 2, 3 ...
CREATE SEQUENCE free_seat;
