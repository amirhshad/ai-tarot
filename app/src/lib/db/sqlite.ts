import { createClient, type Client } from '@libsql/client';
import { CREDIT_LEDGER_DDL } from '@/lib/credits/schema';

let _client: Client | null = null;
let _ready: Promise<void> | null = null;

export function getDb(): Client {
  if (!_client) {
    _client = createClient({
      url: process.env.TURSO_DATABASE_URL || 'file:data/tarot.db',
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }
  return _client;
}

const CORE_DDL = `
  CREATE TABLE IF NOT EXISTS profiles (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    display_name TEXT,
    language TEXT NOT NULL DEFAULT 'en',
    tier TEXT NOT NULL DEFAULT 'free',
    stripe_customer_id TEXT UNIQUE,
    stripe_subscription_id TEXT UNIQUE,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS readings (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    spread_type TEXT NOT NULL,
    question TEXT,
    cards TEXT NOT NULL,
    interpretation TEXT,
    model_used TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    tokens_used INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS follow_ups (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    reading_id TEXT NOT NULL REFERENCES readings(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL,
    tokens_used INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS usage (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    week_start TEXT NOT NULL,
    single_count INTEGER DEFAULT 0,
    three_card_count INTEGER DEFAULT 0,
    celtic_cross_count INTEGER DEFAULT 0,
    UNIQUE (user_id, week_start)
  );

  CREATE TABLE IF NOT EXISTS waitlist (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    email TEXT NOT NULL UNIQUE,
    language TEXT DEFAULT 'en',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE INDEX IF NOT EXISTS idx_readings_user ON readings(user_id);
  CREATE INDEX IF NOT EXISTS idx_readings_created ON readings(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_follow_ups_reading ON follow_ups(reading_id);
  CREATE INDEX IF NOT EXISTS idx_usage_user_week ON usage(user_id, week_start);
`;

/** Reading feedback (for both anonymous and authenticated readings). */
const FEEDBACK_DDL = `
  CREATE TABLE IF NOT EXISTS reading_feedback (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    reading_id TEXT REFERENCES readings(id) ON DELETE CASCADE,
    helpful INTEGER NOT NULL CHECK (helpful IN (0, 1)),
    source TEXT NOT NULL DEFAULT 'authenticated' CHECK (source IN ('anonymous', 'authenticated')),
    created_at TEXT DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_reading_feedback_reading ON reading_feedback(reading_id);
`;

/** Rate limiting for anonymous free readings. */
const RATE_LIMIT_DDL = `
  CREATE TABLE IF NOT EXISTS free_reading_rate_limits (
    ip TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_free_rate_ip_time ON free_reading_rate_limits(ip, created_at);
`;

/** New columns. SQLite lacks ADD COLUMN IF NOT EXISTS, so reruns must fail harmlessly. */
const COLUMN_MIGRATIONS = [
  `ALTER TABLE readings ADD COLUMN share_token TEXT`,
  `ALTER TABLE profiles ADD COLUMN auth_provider TEXT DEFAULT 'email'`,
  `ALTER TABLE profiles ADD COLUMN google_id TEXT`,
  `ALTER TABLE readings ADD COLUMN feedback INTEGER`,
  `ALTER TABLE readings ADD COLUMN topic TEXT`,
  `ALTER TABLE usage ADD COLUMN horseshoe_count INTEGER DEFAULT 0`,
  `ALTER TABLE card_content ADD COLUMN as_feelings TEXT`,
  `ALTER TABLE card_content ADD COLUMN how_someone_sees_you TEXT`,
  `ALTER TABLE card_content ADD COLUMN advice TEXT`,
  // Farsi content columns
  `ALTER TABLE card_content ADD COLUMN name_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN upright_keywords_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN reversed_keywords_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN featured_snippet_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN upright_meaning_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN reversed_meaning_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN love_relationships_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN career_finances_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN as_feelings_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN how_someone_sees_you_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN advice_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN yes_or_no_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN combinations_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN faq_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN meta_title_fa TEXT`,
  `ALTER TABLE card_content ADD COLUMN meta_description_fa TEXT`,
  // Arabic card content (Phase 2). Mirrors the `_fa` block above rather than
  // restructuring to locale-keyed rows — additive, so the Farsi pages that
  // actually earn clicks are untouched. The locale-keyed migration the Phase 2
  // spec describes is deferred, not cancelled; `rowToRichCard` now resolves
  // the suffix from the locale, so a fourth locale costs 17 ALTERs, not a
  // rewrite of the mapper.
  `ALTER TABLE card_content ADD COLUMN name_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN upright_keywords_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN reversed_keywords_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN featured_snippet_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN upright_meaning_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN reversed_meaning_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN love_relationships_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN career_finances_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN as_feelings_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN how_someone_sees_you_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN advice_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN yes_or_no_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN combinations_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN faq_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN meta_title_ar TEXT`,
  `ALTER TABLE card_content ADD COLUMN meta_description_ar TEXT`,
  // Indexation experiment: per-card deep sections (see execution/deepen-cards-kimi.mjs).
  // deep_sections is an ordered JSON array of { id, heading, body } so each card
  // can carry a different set of sections without a column per section.
  `ALTER TABLE card_content ADD COLUMN deep_sections TEXT`,
  `ALTER TABLE card_content ADD COLUMN deep_faq TEXT`,
  `ALTER TABLE card_content ADD COLUMN deepened_at TEXT`,
  `ALTER TABLE card_content ADD COLUMN deepened_model TEXT`,
  `ALTER TABLE profiles ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE profiles ADD COLUMN verification_token TEXT DEFAULT NULL`,
  `ALTER TABLE profiles ADD COLUMN verification_token_expires_at TEXT DEFAULT NULL`,
];

/**
 * Grandfather real users, freeze bot accounts. Bots: Gmail addresses with 3+
 * dots in the local part (dot-trick pattern).
 *
 * Data, not schema: this runs on every cold start, including when the schema is
 * current, because accounts created since the last one are matched by it too.
 */
const VERIFY_EXISTING_USERS = `
  UPDATE profiles
  SET email_verified = 1
  WHERE auth_provider IN ('google', 'email+google');

  UPDATE profiles
  SET email_verified = 1
  WHERE auth_provider = 'email'
    AND email NOT GLOB '*.*.*.*@gmail.com';

  UPDATE profiles
  SET email_verified = 1
  WHERE auth_provider = 'email'
    AND email NOT LIKE '%gmail.com';
`;

/** Indexes on columns that COLUMN_MIGRATIONS adds. */
const COLUMN_INDEXES = [
  `CREATE INDEX IF NOT EXISTS idx_readings_share_token ON readings(share_token)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_google_id ON profiles(google_id)`,
];

/** SEO content tables for programmatic pages. */
const CARD_CONTENT_DDL = `
  CREATE TABLE IF NOT EXISTS card_content (
    slug TEXT PRIMARY KEY,
    card_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    arcana TEXT NOT NULL,
    suit TEXT,
    number INTEGER NOT NULL,
    element TEXT,
    zodiac TEXT,
    upright_keywords TEXT NOT NULL,
    reversed_keywords TEXT NOT NULL,
    featured_snippet TEXT NOT NULL,
    upright_meaning TEXT NOT NULL,
    reversed_meaning TEXT NOT NULL,
    love_relationships TEXT NOT NULL,
    career_finances TEXT NOT NULL,
    yes_or_no TEXT NOT NULL,
    yes_or_no_verdict TEXT NOT NULL,
    combinations TEXT NOT NULL,
    faq TEXT NOT NULL,
    related_cards TEXT NOT NULL,
    meta_title TEXT NOT NULL,
    meta_description TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_card_content_arcana ON card_content(arcana);
  CREATE INDEX IF NOT EXISTS idx_card_content_suit ON card_content(suit);
`;

/**
 * Change detection, not security (FNV-1a plus length). node:crypto is not an
 * option: the edge route /api/og/reading imports this module.
 */
function fingerprint(text: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  }
  return `${text.length}-${(hash >>> 0).toString(16)}`;
}

/** Identifies this exact schema. Editing any statement above changes it, so there is no version to bump. */
const SCHEMA_FINGERPRINT = fingerprint(
  JSON.stringify([
    CORE_DDL, FEEDBACK_DDL, RATE_LIMIT_DDL, CREDIT_LEDGER_DDL,
    COLUMN_MIGRATIONS, COLUMN_INDEXES, CARD_CONTENT_DDL,
  ]),
);

async function isSchemaCurrent(db: Client): Promise<boolean> {
  try {
    const result = await db.execute({
      sql: `SELECT 1 FROM schema_state WHERE fingerprint = ?`,
      args: [SCHEMA_FINGERPRINT],
    });
    return result.rows.length > 0;
  } catch {
    return false; // no schema_state table yet
  }
}

/**
 * Create or migrate the schema, once per server instance.
 *
 * This is the first thing every cold start does, and each statement is an HTTP
 * round trip to Turso. Running all ~75 each time dominated the CPU cost of
 * cheap routes, so a database that already has this schema is recognised with
 * one query.
 */
export function ensureSchema(): Promise<void> {
  if (!_ready) {
    _ready = initSchema().catch((err) => {
      _ready = null; // let the next request retry
      throw err;
    });
  }
  return _ready;
}

async function initSchema(): Promise<void> {
  const db = getDb();
  const current = await isSchemaCurrent(db);
  const migrated = current || (await applySchema(db));
  await db.executeMultiple(VERIFY_EXISTING_USERS).catch(() => {});
  if (!current && migrated) await recordSchema(db);
}

/** Returns false if a statement failed for a reason other than already being applied. */
async function applySchema(db: Client): Promise<boolean> {
  await db.executeMultiple(CORE_DDL);
  await db.executeMultiple(FEEDBACK_DDL);
  await db.executeMultiple(RATE_LIMIT_DDL);
  // Credit ledger — append-only entitlement store (replaces the `usage` table).
  await db.executeMultiple(CREDIT_LEDGER_DDL);

  let complete = true;
  for (const sql of [...COLUMN_MIGRATIONS, ...COLUMN_INDEXES]) {
    try {
      await db.execute(sql);
    } catch (err) {
      // On an empty database the card_content columns fail here because the
      // table is created below; the next cold start adds them.
      if (!/duplicate column name/i.test(String(err))) complete = false;
    }
  }

  await db.executeMultiple(CARD_CONTENT_DDL);
  return complete;
}

/** Best effort: if this fails, the next cold start repeats the migrations. */
async function recordSchema(db: Client): Promise<void> {
  try {
    await db.execute(`CREATE TABLE IF NOT EXISTS schema_state (
      fingerprint TEXT PRIMARY KEY,
      applied_at TEXT DEFAULT (datetime('now'))
    )`);
    await db.execute({
      sql: `INSERT OR IGNORE INTO schema_state (fingerprint) VALUES (?)`,
      args: [SCHEMA_FINGERPRINT],
    });
  } catch (err) {
    console.error('Could not record schema state', err);
  }
}
