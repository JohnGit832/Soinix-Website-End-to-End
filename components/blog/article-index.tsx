'use client'

import { useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { BLOG_CATEGORIES, type BlogPost } from '@/lib/blog'
import { SITE } from '@/lib/site'
import { ArticleCard } from '@/components/blog/article-card'
import { SectionLabel } from '@/components/distribution/kit'

export function ArticleIndex({ posts, hasPublished }: { posts: BlogPost[]; hasPublished: boolean }) {
  const [active, setActive] = useState<string>('all')
  const visible = active === 'all' ? posts : posts.filter((post) => post.category === active)
  const filters = [{ slug: 'all', title: 'All Topics' }, ...BLOG_CATEGORIES]

  return (
    <section id="latest" aria-labelledby="latest-heading" className="surface-white scroll-mt-20 py-20 md:py-28">
      <div className="container-site flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <SectionLabel>Topics</SectionLabel>
          <h2 id="latest-heading" className="text-display text-balance font-medium text-background">
            Latest articles
          </h2>
        </div>

        <div role="group" aria-label="Filter articles by topic" className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const selected = active === filter.slug
            return (
              <button
                key={filter.slug}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(filter.slug)}
                className={cn(
                  'h-9 border px-3.5 text-[13.5px] font-medium transition-colors duration-300',
                  selected
                    ? 'border-background bg-background text-foreground'
                    : 'border-background/20 text-background/75 hover:border-background/50 hover:text-background',
                )}
              >
                {filter.title}
              </button>
            )
          })}
        </div>

        {visible.length > 0 ? (
          <div key={active} className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((post, i) => (
              <ArticleCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        ) : (
          <div
            key={active}
            className="flex flex-col gap-4 border border-dashed border-background/25 px-6 py-14 text-center animate-in fade-in duration-500 md:px-12"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-background/55">
              {!hasPublished ? 'First articles in progress' : 'Nothing in this topic yet'}
            </p>
            <p className="mx-auto max-w-xl text-pretty text-[16px] leading-relaxed text-background/70">
              {posts.length === 0
                ? 'We are writing our first articles on modern distribution, AEO and client acquisition. They will appear here as soon as they are reviewed and published.'
                : 'We have not published in this topic yet. Try another topic or browse all articles.'}
            </p>
            {!hasPublished ? (
              <p className="text-[14.5px] text-background/60">
                Have a specific question in the meantime?{' '}
                <Link href={SITE.bookHref} className="font-medium text-background underline underline-offset-4">
                  Ask us directly
                </Link>
                .
              </p>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}
