import { createElement, type ComponentProps } from 'react';
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

const navigation = createNavigation(routing);

export const { redirect, usePathname, useRouter, getPathname } = navigation;

/**
 * Locale-aware link that does not prefetch unless asked.
 *
 * Next prefetches every link that scrolls into view, and for a static page
 * that is the full payload. The card hub alone has 78. Pass `prefetch={null}`
 * to restore Next's default for a link most visitors will follow.
 */
export function Link(props: ComponentProps<typeof navigation.Link>) {
  return createElement(navigation.Link, { prefetch: false, ...props });
}
