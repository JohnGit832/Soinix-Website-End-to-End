import Link from 'next/link'
import { ArrowUpRight, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  CONTENT_TYPES,
  DISTRIBUTIONS,
  INDUSTRY_TAXONOMY,
  formatPostDate,
  postHref,
  timeLabel,
  type PostSummary,
} from '@/lib/blog-taxonomy'

export function PostLabels({ post, className }: { post: PostSummary; className?: string }) {
  return (
    <p className={cn('flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/55', className)}>
      <span className="text-background">{DISTRIBUTIONS[post.distribution].short}</span>
      <span aria-hidden="true">/</span>
      <span>{INDUSTRY_TAXONOMY[post.industry].short}</span>
      <span aria-hidden="true">/</span>
      <span>{CONTENT_TYPES[post.contentType]}</span>
    </p>
  )
}

function PostMeta({ post }: { post: PostSummary }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 font-mono text-[11px] tabular-nums text-background/50">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden="true" className="size-1 bg-background/30" />
      <span className="flex items-center gap-1.5">
        {post.contentType === 'video-guide' ? <Play aria-hidden="true" className="size-3" /> : null}
        {timeLabel(post)}
      </span>
    </p>
  )
}

/** Text-led card. Editorial content leads; imagery is optional. */
export function ArticleCard({ post, className }: { post: PostSummary; className?: string }) {
  return (
    <article className={cn('group/card relative flex h-full flex-col gap-5 border-t border-background/20 pt-5', className)}>
      <PostLabels post={post} />
      <h3 className="text-pretty text-[20px] font-medium leading-snug tracking-tight text-background">
        <Link href={postHref(post.slug)} className="after:absolute after:inset-0 focus-visible:outline-none">
          {post.title}
        </Link>
      </h3>
      <p className="line-clamp-3 text-pretty text-[15px] leading-relaxed text-background/65">{post.description}</p>
      <div className="mt-auto flex items-center justify-between gap-4 pt-2">
        <PostMeta post={post} />
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 text-background/40 transition-transform duration-200 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-background"
        />
      </div>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-background transition-transform duration-300 group-hover/card:scale-x-100 group-has-[:focus-visible]/card:scale-x-100" />
    </article>
  )
}

/** Wide lead card for the featured slot. */
export function FeatureCard({ post }: { post: PostSummary }) {
  return (
    <article className="group/card relative grid grid-cols-1 gap-8 overflow-hidden rounded-[4px] border border-background/15 bg-background/[0.03] p-6 md:p-10 lg:grid-cols-12 lg:gap-12">
      <div className="flex flex-col gap-6 lg:col-span-7">
        <PostLabels post={post} />
        <h3 className="text-balance text-3xl font-medium leading-[1.08] tracking-tight text-background md:text-[44px]">
          <Link href={postHref(post.slug)} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </h3>
        <p className="max-w-2xl text-pretty text-[17px] leading-relaxed text-background/70">{post.standfirst}</p>
      </div>
      <div className="flex flex-col justify-between gap-8 border-t border-background/15 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <dl className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-1.5">
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/45">Published</dt>
            <dd className="text-[15px] text-background">{formatPostDate(post.date)}</dd>
          </div>
          <div className="flex flex-col gap-1.5">
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/45">Format</dt>
            <dd className="text-[15px] text-background">{timeLabel(post)}</dd>
          </div>
        </dl>
        <span className="inline-flex items-center gap-2 text-[15px] font-medium text-background">
          {post.contentType === 'video-guide' ? 'Watch the guide' : 'Read the analysis'}
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" />
        </span>
      </div>
    </article>
  )
}

/** Row format for dense lists and in-page intelligence modules. */
export function ArticleRow({ post }: { post: PostSummary }) {
  return (
    <li>
      <Link
        href={postHref(post.slug)}
        className="group/row grid grid-cols-1 gap-3 border-b border-background/15 py-6 transition-colors hover:bg-background/[0.03] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)_auto] md:items-baseline md:gap-8"
      >
        <PostLabels post={post} />
        <span className="flex flex-col gap-2">
          <span className="text-pretty text-[19px] font-medium leading-snug tracking-tight text-background">{post.title}</span>
          <span className="line-clamp-2 text-pretty text-[15px] leading-relaxed text-background/60">{post.description}</span>
        </span>
        <span className="flex items-center gap-3 md:justify-end">
          <PostMeta post={post} />
          <ArrowUpRight aria-hidden="true" className="size-4 text-background/40 transition-transform group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-background" />
        </span>
      </Link>
    </li>
  )
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-[4px] border border-dashed border-background/25 p-8 md:p-10">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-background/50">In preparation</p>
      <p className="max-w-xl text-pretty text-[20px] font-medium leading-snug tracking-tight text-background">{title}</p>
      <p className="max-w-xl text-pretty text-[15px] leading-relaxed text-background/60">{body}</p>
      {action}
    </div>
  )
}
