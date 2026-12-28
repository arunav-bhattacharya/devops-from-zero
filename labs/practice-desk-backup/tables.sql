-- All patients and all medicines here are inventions.
CREATE TABLE medicine (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  patient    text NOT NULL,
  name       text NOT NULL,
  written_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX medicine_patient ON medicine (patient);

CREATE TABLE appointment (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  patient    text NOT NULL,
  day        date NOT NULL,
  written_at timestamptz NOT NULL DEFAULT now()
);

-- restore-test.sh writes one line here at each test
CREATE TABLE restore_mark (
  mark text PRIMARY KEY,
  at   timestamptz NOT NULL DEFAULT now()
);

-- 1,000 patients, and 8 different medicines
INSERT INTO medicine (patient, name)
SELECT 'patient-' || lpad(n::text, 4, '0'),
       (ARRAY['Ibuprofen', 'Metformin', 'Cetirizine', 'Insulin',
              'Amoxicillin', 'Omeprazole', 'Salbutamol', 'Vitamin D'])[1 + n % 8]
FROM generate_series(1, 1000) AS n;
