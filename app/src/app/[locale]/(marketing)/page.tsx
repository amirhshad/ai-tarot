import { Metadata } from 'next';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { buildAlternates } from '@/lib/seo/alternates';
import IntlProvider from '@/components/i18n/IntlProvider';
import { HOME_CLIENT_NAMESPACES, pickMessages } from '@/i18n/client-messages';
import { toLocale } from '@/i18n/locales';
import HomeLanding from './HomeLanding';

/**
 * Server wrapper for the landing page.
 * The landing UI itself is a client component ('use client'), which cannot
 * export metadata — so the canonical + hreflang tags live here.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: buildAlternates('/', locale),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('landing');
  const faqs = [
    { q: t('faqQ1'), a: t('faqA1') },
    { q: t('faqQ2'), a: t('faqA2') },
    { q: t('faqQ3'), a: t('faqA3') },
    { q: t('faqQ4'), a: t('faqA4') },
    { q: t('faqQ5'), a: t('faqA5') },
  ];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* `landing` is only used here, so no other page carries it. A nested
          provider replaces the outer messages, hence the shared ones too. */}
      <IntlProvider
        locale={toLocale(locale)}
        messages={pickMessages(await getMessages(), HOME_CLIENT_NAMESPACES)}
      >
        <HomeLanding />
      </IntlProvider>
    </>
  );
}
