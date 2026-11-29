import { describe, expect, it } from 'vitest';
import { FREE_READING_ARTICLES, articlePlainText } from './article-copy';

describe('free reading article', () => {
  it('gives English and Farsi more than 800 words and the three internal links', () => {
    for (const locale of ['en', 'fa'] as const) {
      const article = FREE_READING_ARTICLES[locale];
      const words = articlePlainText(article).split(/\s+/).filter(Boolean);
      expect(words.length).toBeGreaterThanOrEqual(800);

      const hrefs = new Set<string>();
      for (const section of article.sections) {
        for (const paragraph of section.paragraphs) {
          for (const part of paragraph) {
            if (typeof part !== 'string') hrefs.add(part.href);
          }
        }
      }
      expect(hrefs).toEqual(new Set(['/love-tarot', '/yes-or-no', '/career-tarot']));
      expect(article.faq.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('builds FAQ answers from the same strings the page renders', () => {
    for (const locale of ['en', 'fa'] as const) {
      for (const item of FREE_READING_ARTICLES[locale].faq) {
        expect(item.question.trim().length).toBeGreaterThan(0);
        expect(item.answer.trim().length).toBeGreaterThan(0);
        expect(articlePlainText(FREE_READING_ARTICLES[locale])).toContain(item.question);
        expect(articlePlainText(FREE_READING_ARTICLES[locale])).toContain(item.answer);
      }
    }
  });
});
