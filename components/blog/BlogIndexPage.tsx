import { Suspense } from 'react';
import { Poppins, IBM_Plex_Mono } from 'next/font/google';
import { JsonLd } from '@/components/JsonLd';
import { getAllArticles, type BlogCategoryId } from '@/lib/blog';
import {
  buildBlogIndexCards,
  getBlogCategoryFilterOptions,
} from '@/lib/blog-index-card';
import { buildBlogListingJsonLd, getBlogIndexLastModifiedIso } from '@/lib/blog-index-schema';
import { getFAQSchema } from '@/lib/seo';
import { FAQ_BLOG } from '@/lib/faq';
import { BlogHero } from '@/components/blog/BlogHero';
import {
  BlogIndexCategoryChips,
  BlogIndexCategoryChipsFallback,
} from '@/components/blog/BlogIndexCategoryChips';
import { BlogListingClient } from '@/components/blog/BlogListingClient';
import '@/components/blog/blog-index.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
  variable: '--font-blog-poppins',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['500'],
  display: 'swap',
  variable: '--font-blog-mono',
});

function parseCategoryParam(
  raw: string | undefined,
  validIds: BlogCategoryId[]
): BlogCategoryId | null {
  if (!raw) return null;
  return validIds.includes(raw as BlogCategoryId) ? (raw as BlogCategoryId) : null;
}

export function BlogIndexPage({
  canonicalPath = '/blog',
  categorie,
}: {
  canonicalPath?: string;
  categorie?: string;
}) {
  const cards = buildBlogIndexCards(getAllArticles());
  const categories = getBlogCategoryFilterOptions(cards);
  const validIds = categories.map((c) => c.id);
  const initialCategory = parseCategoryParam(categorie, validIds);

  const listingLd = buildBlogListingJsonLd({
    canonicalPath,
    dateModifiedIso: getBlogIndexLastModifiedIso(),
  });
  const faqSchema = getFAQSchema(FAQ_BLOG);

  return (
    <div className={`blog-index ${poppins.variable} ${ibmPlexMono.variable}`}>
      <JsonLd id="schema-blog-listing" schema={listingLd} />
      {faqSchema ? <JsonLd id="schema-blog-faq" schema={faqSchema} /> : null}

      <BlogHero>
        <Suspense
          fallback={
            <BlogIndexCategoryChipsFallback
              categories={categories}
              initialCategory={initialCategory}
            />
          }
        >
          <BlogIndexCategoryChips
            categories={categories}
            initialCategory={initialCategory}
          />
        </Suspense>
      </BlogHero>

      <Suspense
        fallback={
          <BlogListingClient
            cards={cards}
            categories={categories}
            initialCategory={initialCategory}
          />
        }
      >
        <BlogListingClient
          cards={cards}
          categories={categories}
          initialCategory={initialCategory}
        />
      </Suspense>
    </div>
  );
}
