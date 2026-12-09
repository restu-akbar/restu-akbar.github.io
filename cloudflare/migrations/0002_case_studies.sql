-- Featured case studies (Context -> Problem -> What I built -> How it runs -> Outcome).
-- Additive: creates one new table, touches nothing that exists.
CREATE TABLE IF NOT EXISTS case_studies (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  title      TEXT NOT NULL,
  tag        TEXT NOT NULL DEFAULT '',
  badges     TEXT NOT NULL DEFAULT '[]',
  context    TEXT NOT NULL DEFAULT '',
  problem    TEXT NOT NULL DEFAULT '',
  built      TEXT NOT NULL DEFAULT '[]',
  runs       TEXT NOT NULL DEFAULT '[]',
  outcome    TEXT NOT NULL DEFAULT '[]',
  tech       TEXT NOT NULL DEFAULT '[]',
  status     TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Separates education from work in the Experience section. Existing rows default to 'work'.
-- Run once (SQLite cannot ADD COLUMN IF NOT EXISTS).
ALTER TABLE experience ADD COLUMN kind TEXT NOT NULL DEFAULT 'work';
