import { Fse2027BlogArticle } from '@/components/blog/Fse2027BlogArticle';
import { JsonLd } from '@/components/JsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { blogArticleFse2027FormationIaBtp } from '@/lib/blog-fse-2027-article';
import { BLOG_FSE_2027_JSON_LD } from '@/lib/blog-fse-2027-schema';
import { buildBlogArticleOgImageAlt } from '@/lib/image-alt';
import { LINKS } from '@/lib/internal-links';
import { ARTICLE_SECTION_GEO, createPageMetadata, siteAbsoluteUrl } from '@/lib/seo';
import { SITE } from '@/lib/site-config';

const PATH = LINKS.blogFse2027FormationIaBtp;
const META_TITLE = 'FSE+ 2026-2027 : financer une formation IA dans le BTP | Laure Olivié';

export const metadata = createPageMetadata({
  title: 'FSE+ 2026-2027 : financer une formation IA dans le BTP',
  titleAbsolute: META_TITLE,
  description: blogArticleFse2027FormationIaBtp.description,
  descriptionFinal: true,
  path: PATH,
  keywords: blogArticleFse2027FormationIaBtp.keywords,
  appendAuthorSuffix: false,
  openGraphTitle: 'FSE+ 2026-2027 : financer une formation IA dans le BTP',
  openGraphDescription: blogArticleFse2027FormationIaBtp.description,
  openGraphType: 'article',
  article: {
    publishedTime: '2026-11-29',
    modifiedTime: '2026-11-29',
    author: SITE.marque,
    section: ARTICLE_SECTION_GEO,
  },
  image: {
    url: '/images/financement-constructys-formation-ia-btp-hero.webp',
    width: 1200,
    height: 630,
    alt: buildBlogArticleOgImageAlt(blogArticleFse2027FormationIaBtp.seoTitle ?? ''),
  },
});

export default function BlogFse2027FormationIaBtpPage() {
  const breadcrumbItems = [
    { name: 'Accueil', url: siteAbsoluteUrl(LINKS.home) },
    { name: 'Blog', url: siteAbsoluteUrl(LINKS.blog) },
    { name: 'Financement', url: siteAbsoluteUrl(LINKS.financement) },
    { name: 'FSE+ 2026-2027 et BTP', url: siteAbsoluteUrl(PATH) },
  ];

  return (
    <>
      <JsonLd id="schema-fse-2027-article-faq" schema={BLOG_FSE_2027_JSON_LD} />
      <BreadcrumbJsonLd id="schema-fse-2027-breadcrumb" items={breadcrumbItems} />
      <article className="bg-white">
        <Fse2027BlogArticle />
      </article>
    </>
  );
}