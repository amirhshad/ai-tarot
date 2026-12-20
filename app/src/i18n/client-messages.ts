import type { AbstractIntlMessages } from 'next-intl';

/**
 * Message namespaces sent to the browser.
 *
 * Only `useTranslations` needs these; `getTranslations` in a Server Component
 * reads the whole file. Sending everything added 75-110 KB to every page and
 * every prefetch. `client-messages.test.ts` fails if a component uses a
 * namespace that is missing here.
 */
export const SHARED_CLIENT_NAMESPACES = ['common', 'nav', 'footer', 'reading', 'settings'] as const;

/** The homepage body is a client component with its own copy. */
export const HOME_CLIENT_NAMESPACES = [...SHARED_CLIENT_NAMESPACES, 'landing'] as const;

export function pickMessages(
  messages: AbstractIntlMessages,
  namespaces: readonly string[],
): AbstractIntlMessages {
  return Object.fromEntries(
    namespaces.filter((ns) => ns in messages).map((ns) => [ns, messages[ns]]),
  );
}
