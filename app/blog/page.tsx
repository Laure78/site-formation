import { BlogIndexPage } from '@/components/blog/BlogIndexPage';
import { getBlogIndexMetadata } from '@/lib/blog-metadata';
import type { BlogCategoryId } from '@/lib/blog';
import { BLOG_CATEGORIES } from '@/lib/blog';

export const revalidate = 3600;

export const metadata = getBlogIndexMetadata('/blog', 1);

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categorie?: string }>;
}) {
  const { categorie } = await searchParams;
  const valid =
    categorie && categorie in BLOG_CATEGORIES
      ? (categorie as BlogCategoryId)
      : undefined;

  return <BlogIndexPage canonicalPath="/blog" categorie={valid} />;
}
