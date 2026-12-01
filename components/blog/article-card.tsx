import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatDate, getCategory, readingMinutes, type BlogPost } from '@/lib/blog'

export const UNDERLINE =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out group-hover:bg-[length:100%_1px] group-focus-visible:bg-[length:100%_1px]'

export function PostMeta({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <p className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-background/55', className)}>
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      <span aria-hidden="true">/</span>
      <span>{readingMinutes(post)} min read</span>
    </p>
  )
}

export function ArticleCard({ post, index = 0 }: { post: BlogPost; index?: number }) {
  const category = getCategory(post.category)
  return (
    <article
      className="group relative flex h-full flex-col gap-6 border-t border-background/15 pt-6 animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-500"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-background/60">{category?.title}</p>
      <h3 className="text-balance text-[22px] font-medium leading-snug tracking-tight text-background">
        <Link href={`/blog/${post.slug}`} className="outline-none">
          <span className={UNDERLINE}>{post.title}</span>
          <span aria-hidden="true" className="absolute inset-0" />
        </Link>
      </h3>
      <p className="text-pretty text-[15px] leading-relaxed text-background/65">{post.description}</p>
      <div className="mt-auto flex items-center justify-between gap-4">
        <PostMeta post={post} />
        <span className="flex items-center gap-1.5 text-[13.5px] font-medium text-background">
          Read Article
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}
