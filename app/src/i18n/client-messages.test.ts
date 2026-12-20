import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import en from '@/messages/en.json';
import { HOME_CLIENT_NAMESPACES, pickMessages, SHARED_CLIENT_NAMESPACES } from './client-messages';

const SRC = fileURLToPath(new URL('..', import.meta.url));

function usages(): { file: string; namespace: string }[] {
  return readdirSync(SRC, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.tsx'))
    .flatMap((file) =>
      Array.from(
        readFileSync(join(SRC, file), 'utf8').matchAll(/useTranslations\(\s*(?:['"]([^'"]+)['"])?/g),
        (m) => ({ file, namespace: (m[1] ?? '').split('.')[0] }),
      ),
    );
}

describe('client message namespaces', () => {
  // A namespace left out renders as "reading.title" in production.
  it('covers every useTranslations call', () => {
    const found = usages();
    expect(found.length).toBeGreaterThan(10);
    for (const { file, namespace } of found) {
      const allowed: readonly string[] = file.includes('HomeLanding')
        ? HOME_CLIENT_NAMESPACES
        : SHARED_CLIENT_NAMESPACES;
      expect(allowed, `${file} uses "${namespace}"`).toContain(namespace);
    }
  });

  it('picks only the namespaces asked for', () => {
    expect(Object.keys(pickMessages(en, SHARED_CLIENT_NAMESPACES)).sort()).toEqual(
      [...SHARED_CLIENT_NAMESPACES].sort(),
    );
  });
});
