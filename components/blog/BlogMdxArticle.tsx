import Link from 'next/link';
import { BlogArticleEnBref } from '@/components/blog/BlogArticleEnBref';
import { BlogArticleSchemas } from '@/components/blog/BlogArticleSchemas';
import { ArticleAuthorBio } from '@/components/blog/ArticleAuthorBio';
import { RelatedArticles } from '@/components/blog/RelatedArticles';
import { SommaireAncre } from '@/components/readability/SommaireAncre';
import { shouldShowSommaireAncre } from '@/lib/sommaire-ancre';
import {
  compileMdxBlogPostCached,
  resolveMdxCoverUrl,
  readMdxBlogRaw,
  shouldShowMdxInlineCover,
} from '@/lib/blog-mdx';
import matter from 'gray-matter';
import { buildMdxBlogHowToSchema } from '@/lib/blog-mdx-howto';
import { getBlogArticleCanonicalPathFromMdx } from '@/lib/blog-article-path';
import { BLOG_CATEGORIES, getArticleCategory, getRelatedArticlesForDisplay } from '@/lib/blog';
import { mdxFrontmatterToBlogArticle } from '@/lib/blog-mdx';
import { getBlogArticleContentUpdatedAt, formatContentUpdatedLabel } from '@/lib/content-updated-at';
import { normalizeEnBref } from '@/lib/blog-en-bref';
import { SITE_CONFIG } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import { shouldShowSkillLeadMagnetCta } from '@/lib/lead-magnet-skill-ia';
import { BlogCTA } from '@/components/BlogCTA';
import { LeadMagnetCTA } from '@/components/LeadMagnetCTA';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { BlogMdxCover } from '@/components/blog/BlogMdxCover';
import {
  OFC_EDITORIAL,
  OFC_PAGE_ARTICLE_NARROW,
  OFC_PAGE_ARTICLE_WIDE,
} from '@/lib/ofc-page-classes';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';

type Props = { slug: string; showTrustLogosBand?: boolean };

export async function BlogMdxArticle({ slug, showTrustLogosBand = true }: Props) {
  const compiled = await compileMdxBlogPostCached(slug);
  if (!compiled) return null;
  const { content, frontmatter, toc, wordCount } = compiled;
  const schemaImage = resolveMdxCoverUrl(frontmatter.cover);
  const canonicalPath = getBlogArticleCanonicalPathFromMdx(frontmatter);
  const legacyArticle = mdxFrontmatterToBlogArticle(frontmatter);
  const related = getRelatedArticlesForDisplay(slug, 6, frontmatter.relatedSlugs);
  const enBrefSentences = normalizeEnBref(frontmatter.enBref);
  const contentUpdatedAt = getBlogArticleContentUpdatedAt(
    frontmatter.publishedAt,
    frontmatter.updatedAt
  );
  const sommaireItems = toc
    .filter((entry) => entry.depth === 2)
    .map((entry) => ({ label: entry.text, anchor: entry.id }));
  const showSommaire = shouldShowSommaireAncre(sommaireItems);

  const raw = readMdxBlogRaw(slug);
  const markdownBody = raw ? matter(raw).content : '';
  const howToSchema =
    markdownBody.length > 0
      ? buildMdxBlogHowToSchema({
          title: frontmatter.title,
          description: frontmatter.description,
          path: canonicalPath,
          markdownBody,
        })
      : null;

  return (
    <div
      className={
        showSommaire ? OFC_PAGE_ARTICLE_WIDE : OFC_PAGE_ARTICLE_NARROW
      }
    >
      <BlogArticleSchemas
        slug={slug}
        canonicalPath={canonicalPath}
        legacyArticle={legacyArticle}
        howToSchema={howToSchema}
        article={{
          id: 'schema-blog-mdx-article',
          title: frontmatter.title,
          headline: frontmatter.seoTitle ?? frontmatter.title,
          description: frontmatter.description,
          slug,
          path: canonicalPath,
          datePublished: frontmatter.publishedAt,
          dateModified: frontmatter.updatedAt ?? frontmatter.publishedAt,
          imageUrl: schemaImage,
          keywords: frontmatter.keywords,
          wordCount,
        }}
      />
      {showTrustLogosBand ? (
        <div className="relative left-1/2 mt-2 w-screen max-w-[100vw] -translate-x-1/2">
          <TrustLogosBand />
        </div>
      ) : null}

      <div
        className={
          showSommaire
            ? 'mt-8 lg:grid lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)] lg:items-start lg:gap-8 xl:gap-10'
            : 'mt-8'
        }
      >
        {showSommaire ? (
          <div className="mb-8 lg:mb-0">
            <SommaireAncre
              items={sommaireItems}
              instanceId={`blog-${slug}`}
              heading="Dans cet article"
            />
          </div>
        ) : null}

        <article
          className={
            showSommaire
              ? `min-w-0 max-w-3xl ${OFC_EDITORIAL}`
              : OFC_EDITORIAL
          }
        >
        <p className="text-xs text-slate-400 sm:text-sm">
          <time dateTime={contentUpdatedAt}>{formatContentUpdatedLabel(contentUpdatedAt)}</time>
        </p>
        <div className="mt-2 flex flex-col gap-1 text-sm text-slate-500 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              Publié le{' '}
              <time dateTime={frontmatter.publishedAt}>
                {new Date(frontmatter.publishedAt).toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
            </span>
            <span aria-hidden className="hidden sm:inline">
              ·
            </span>
            <address className="not-italic">
              Par{' '}
              <Link
                href="/a-propos"
                className={`${OFC_LINK} text-slate-700`}
                rel="author"
              >
                {SITE_CONFIG.name}
              </Link>
            </address>
            {frontmatter.readingTime ? (
              <>
                <span aria-hidden className="hidden sm:inline">
                  ·
                </span>
                <span className="text-xs text-slate-400 sm:text-sm">
                  Temps de lecture : {frontmatter.readingTime}
                </span>
              </>
            ) : null}
          </div>
        </div>

        {frontmatter.showCategoryBadge ? (
          <p className="mt-4 text-xs font-bold uppercase tracking-wide text-[#377CF3]">
            Blog IA BTP · {BLOG_CATEGORIES[getArticleCategory(slug)]}
          </p>
        ) : null}
        <h1
          className={`font-display text-2xl font-bold tracking-tight text-slate-900 md:text-[1.75rem] ${
            frontmatter.showCategoryBadge ? 'mt-2' : 'mt-4'
          }`}
        >
          {frontmatter.title}
        </h1>
        {enBrefSentences ? <BlogArticleEnBref sentences={enBrefSentences} /> : null}
        {frontmatter.heroLayout !== 'split' ? (
          <p className="mt-4 text-lg text-slate-600">{frontmatter.description}</p>
        ) : null}

        {shouldShowMdxInlineCover(slug) ? (
          <BlogMdxCover src={frontmatter.cover} alt={frontmatter.coverAlt} priority />
        ) : null}

        <div className="article-mdx mt-8 max-w-none">{content}</div>

        {frontmatter.hideEndCta ? null : (
          <BlogCTA articleSlug={slug} idSuffix="end" className="mt-12" />
        )}

        {shouldShowSkillLeadMagnetCta(slug) ? (
          <LeadMagnetCTA href={LINKS.skillIaConducteurTravaux} />
        ) : null}

        <ArticleAuthorBio />

        <RelatedArticles articles={related} className="mt-16" />
        </article>
      </div>
    </div>
  );
}
