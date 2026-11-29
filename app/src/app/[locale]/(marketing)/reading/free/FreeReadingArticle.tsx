import { Link } from '@/i18n/navigation';
import {
  FREE_READING_ARTICLES,
  type FreeReadingArticle as Article,
  type Inline,
} from './article-copy';

function Paragraph({ parts }: { parts: Inline[] }) {
  return (
    <p className="font-body text-base font-medium text-stone-300 leading-relaxed">
      {parts.map((part, index) =>
        typeof part === 'string' ? (
          <span key={index}>{part}</span>
        ) : (
          <Link
            key={index}
            href={part.href}
            className="text-gold-400 underline decoration-gold-400/40 underline-offset-2 hover:text-gold-300"
          >
            {part.label}
          </Link>
        ),
      )}
    </p>
  );
}

function faqJsonLd(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** Visible article plus FAQ schema built from the same strings. */
export default function FreeReadingArticle({ locale }: { locale: 'en' | 'fa' }) {
  const article = FREE_READING_ARTICLES[locale];

  return (
    <div className="max-w-2xl mx-auto pt-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(article)) }}
      />
      {article.sections.map((section) => (
        <section key={section.heading} className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-white">{section.heading}</h2>
          {section.paragraphs.map((paragraph, index) => (
            <Paragraph key={index} parts={paragraph} />
          ))}
        </section>
      ))}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-semibold text-white">
          {locale === 'fa' ? 'پرسش‌های رایج' : 'Common questions'}
        </h2>
        {article.faq.map((item) => (
          <div key={item.question} className="space-y-2">
            <h3 className="font-display text-lg font-medium text-white">{item.question}</h3>
            <p className="font-body text-base font-medium text-stone-300 leading-relaxed">{item.answer}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
