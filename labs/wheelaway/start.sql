CREATE TABLE booking (
    number integer PRIMARY KEY,
    code   text NOT NULL
);

INSERT INTO booking (number, code)
VALUES (1, '2093'), (2, '4417'), (3, '8850');
