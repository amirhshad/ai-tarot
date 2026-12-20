import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createClient, type Client } from '@libsql/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const ORIGINAL = process.env.TURSO_DATABASE_URL;
let dir: string;
let raw: Client;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'tarot-schema-'));
  process.env.TURSO_DATABASE_URL = `file:${join(dir, 'test.db')}`;
  raw = createClient({ url: process.env.TURSO_DATABASE_URL });
});
afterEach(() => {
  raw.close();
  rmSync(dir, { recursive: true, force: true });
  if (ORIGINAL === undefined) delete process.env.TURSO_DATABASE_URL;
  else process.env.TURSO_DATABASE_URL = ORIGINAL;
});

/** A fresh server instance. Returns how many calls it made to the database. */
async function coldStart(): Promise<number> {
  vi.resetModules();
  const { ensureSchema, getDb } = await import('./sqlite');
  const db = getDb();
  const execute = vi.spyOn(db, 'execute');
  const multiple = vi.spyOn(db, 'executeMultiple');
  await Promise.all([ensureSchema(), ensureSchema()]);
  return execute.mock.calls.length + multiple.mock.calls.length;
}

async function columns(table: string): Promise<string[]> {
  return (await raw.execute(`PRAGMA table_info(${table})`)).rows.map((r) => String(r.name));
}

describe('ensureSchema', () => {
  // card_content is created after the ALTERs that extend it, so an empty
  // database needs a second pass. It must not be marked current before that.
  it('finishes an empty database on the second cold start, then does two calls', async () => {
    await coldStart();
    expect(await columns('card_content')).not.toContain('name_ar');
    await coldStart();
    expect(await columns('card_content')).toContain('name_ar');
    expect(await columns('profiles')).toContain('email_verified');
    expect(await coldStart()).toBe(2);
  });

  it('migrates again when the recorded schema is a different one', async () => {
    await coldStart();
    await coldStart();
    await raw.execute(`UPDATE schema_state SET fingerprint = 'older'`);
    await raw.execute(`DROP TABLE waitlist`);
    expect(await coldStart()).toBeGreaterThan(50);
    expect(await columns('waitlist')).toContain('email');
  });

  it('still marks existing users verified once the schema is current', async () => {
    await coldStart();
    await coldStart();
    await raw.execute(
      `INSERT INTO profiles (id, email, password_hash, auth_provider) VALUES ('u1', 'a@example.com', 'x', 'email')`,
    );
    await coldStart();
    const { rows } = await raw.execute(`SELECT email_verified FROM profiles WHERE id = 'u1'`);
    expect(Number(rows[0].email_verified)).toBe(1);
  });
});
