'use client';

import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/lib/i18n';
import type { CategoryCount, PostMeta } from '@/types';
import { useQueryParam } from '@/lib/use-query-param';
import PostCard from '@/components/home/PostCard';

export default function PostsExplorer({
  locale,
  dict,
  posts,
  categories,
}: {
  locale: Locale;
  dict: Dictionary;
  posts: PostMeta[];
  categories: CategoryCount[];
}) {
  const [requested, setCategory] = useQueryParam('category');
  const active =
    requested && categories.some((c) => c.category === requested)
      ? requested
      : 'all';
  const filtered =
    active === 'all' ? posts : posts.filter((post) => post.category === active);

  const selectCategory = (category: string) => {
    setCategory(category === 'all' ? null : category);
  };

  const renderPill = (
    key: string,
    label: string,
    count: number,
    isActive: boolean,
  ) => (
    <button
      key={key}
      type="button"
      aria-pressed={isActive}
      onClick={() => selectCategory(key)}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
        isActive
          ? 'border-ink bg-ink text-bg'
          : 'border-line bg-surface text-muted hover:border-accent hover:text-ink'
      }`}
    >
      {label}
      <span
        className={`font-mono text-[11px] ${isActive ? 'text-bg/70' : 'text-faint'}`}
      >
        {count}
      </span>
    </button>
  );

  return (
    <div className="max-w-content mx-auto px-[18px] py-8 md:px-[34px]">
      <header className="mb-6">
        <p className="text-accent mb-2 font-mono text-[12px] tracking-[0.16em] uppercase">
          {dict.posts.title}
        </p>
        <h1 className="text-ink text-[clamp(24px,3vw,32px)] font-extrabold tracking-tight">
          {dict.posts.title}
        </h1>
        <p className="text-muted mt-2 text-[15px]">{dict.posts.subtitle}</p>
      </header>

      <div
        role="group"
        aria-label={dict.posts.filterByCategory}
        className="mb-4 flex flex-wrap gap-2"
      >
        {renderPill('all', dict.posts.all, posts.length, active === 'all')}
        {categories.map((cat) =>
          renderPill(
            cat.category,
            cat.category,
            cat.count,
            active === cat.category,
          ),
        )}
      </div>

      <div className="flex flex-col">
        {filtered.map((post, index) => (
          <PostCard
            key={post.slug}
            post={post}
            locale={locale}
            dict={dict}
            eager={index === 0}
          />
        ))}
      </div>
    </div>
  );
}
