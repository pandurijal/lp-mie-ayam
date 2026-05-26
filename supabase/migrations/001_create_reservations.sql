-- Buat tabel reservasi
CREATE TABLE reservations (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  guests INTEGER NOT NULL DEFAULT 2,
  notes TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- Izinkan siapa saja (anon) untuk INSERT reservasi
CREATE POLICY "Anyone can insert reservations"
  ON reservations FOR INSERT
  TO anon
  WITH CHECK (true);

-- Hanya user authenticated (admin) yang bisa lihat data
CREATE POLICY "Only authenticated can view reservations"
  ON reservations FOR SELECT
  TO authenticated
  USING (true);

-- Hanya user authenticated yang bisa update status
CREATE POLICY "Only authenticated can update reservations"
  ON reservations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);
