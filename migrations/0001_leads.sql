-- One row per form submission. Columns a form does not collect stay NULL.
CREATE TABLE leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  form TEXT NOT NULL CHECK (form IN ('contact', 'audit')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT,
  business TEXT,
  task TEXT,
  hours TEXT,
  source TEXT
);

-- The audit confirmation email checks for an earlier send to the same address.
CREATE INDEX leads_email_created ON leads (email, created_at);
