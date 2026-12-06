import Link from 'next/link';
import { getDictionary, resolveLocale } from '@/lib/i18n';
import {
  getAllPosts,
  getCategoryCounts,
  getPopularPosts,
  getTagCounts,
} from '@/lib/posts';
import { siteConfig } from '@/lib/site';
import { localePath } from '@/lib/routes';
import { blogJsonLd, websiteJsonLd } from '@/lib/jsonld';
import JsonLd from '@/components/JsonLd';
import Hero from '@/components/home/Hero';
import PostCard from '@/components/home/PostCard';
import Sidebar from '@/components/home/Sidebar';

type LangParams = Promise<{ lang: string }>;

export default async function HomePage({ params }: { params: LangParams }) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = getDictionary(locale);

  const posts = getAllPosts(locale);
  const recent = posts.slice(0, 6);
  const categories = getCategoryCounts(posts);
  const tags = getTagCounts(posts).slice(0, 14);
  const popular = getPopularPosts(posts, 5);

  return (
    <>
      <JsonLd data={websiteJsonLd(locale, dict)} />
      <JsonLd data={blogJsonLd(posts, locale, dict)} />
      <Hero
        dict={dict}
        stats={{
          posts: posts.length,
          categories: categories.length,
          since: siteConfig.since,
        }}
      />
      <div className="max-w-deck mx-auto grid grid-cols-1 gap-10 px-[18px] py-8 md:px-[34px] lg:grid-cols-[1fr_300px]">
        <section aria-labelledby="recent-heading">
          <div className="mb-1.5 flex items-baseline justify-between">
            <h2
              id="recent-heading"
              className="text-muted font-mono text-[14px] font-semibold tracking-wide uppercase"
            >
              {dict.home.recentPosts}
            </h2>
            <Link
              href={localePath(locale, '/posts')}
              className="text-accent font-mono text-[12px] hover:underline"
            >
              {dict.home.viewAll}
            </Link>
          </div>
          <div className="flex flex-col">
            {recent.map((post, index) => (
              <PostCard
                key={post.slug}
                post={post}
                locale={locale}
                dict={dict}
                eager={index === 0}
              />
            ))}
          </div>
        </section>

        <Sidebar
          locale={locale}
          dict={dict}
          popular={popular}
          categories={categories}
          tags={tags}
        />
      </div>
    </>
  );
}
