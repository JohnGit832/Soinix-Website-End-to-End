'use client'

import { useEffect, useState } from 'react'
import { Check, Link2, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { VideoSource } from '@/lib/blog'

export function ReadingProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById('article-body')
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      setP(total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-0.5">
      <div className="h-full origin-left bg-[#006258]" style={{ transform: `scaleX(${p})` }} />
    </div>
  )
}

export function TableOfContents({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px' },
    )
    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [items])

  const list = (
    <ol className="flex flex-col">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? 'location' : undefined}
            className={cn(
              'block border-l py-2 pl-4 text-[14px] leading-snug transition-colors',
              active === item.id ? 'border-background font-medium text-background' : 'border-background/15 text-background/55 hover:text-background',
            )}
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <>
      <details className="group rounded-[4px] border border-background/15 lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-background [&::-webkit-details-marker]:hidden">
          On this page
          <span aria-hidden="true" className="text-[16px] transition-transform group-open:rotate-45">+</span>
        </summary>
        <nav aria-label="Table of contents" className="px-4 pb-4">{list}</nav>
      </details>
      <nav aria-label="Table of contents" className="hidden flex-col gap-4 lg:flex">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-background/50">On this page</p>
        {list}
      </nav>
    </>
  )
}

export function ShareLink({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const url = window.location.href.split('#')[0]
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      await navigator.share({ title, url }).catch(() => {})
      return
    }
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-background/20 px-3.5 text-[13.5px] text-background transition-colors hover:border-background/60"
    >
      {copied ? <Check aria-hidden="true" className="size-4" /> : <Link2 aria-hidden="true" className="size-4" />}
      <span aria-live="polite">{copied ? 'Link copied' : 'Share'}</span>
    </button>
  )
}

/** Loads the player only after interaction so the page stays fast. */
export function VideoEmbed({ source, title, duration }: { source: VideoSource; title: string; duration?: string }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    const src =
      source.kind === 'youtube'
        ? `https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&rel=0`
        : source.kind === 'vimeo'
          ? `https://player.vimeo.com/video/${source.id}?autoplay=1`
          : null
    return (
      <div className="relative aspect-video overflow-hidden rounded-[4px] bg-[#004a42]">
        {src ? (
          <iframe src={src} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 size-full" />
        ) : (
          <video src={source.kind === 'file' ? source.src : undefined} controls autoPlay playsInline className="absolute inset-0 size-full">
            <track kind="captions" />
          </video>
        )}
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group/v relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[4px] bg-[#004a42] text-left"
    >
      {source.thumbnail ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={source.thumbnail} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-80 transition-opacity group-hover/v:opacity-95" />
      ) : (
        <span aria-hidden="true" className="absolute inset-0 bg-grid-dark" />
      )}
      <span className="relative flex items-center gap-3 rounded-[4px] bg-[#acff5f] px-5 py-3 text-[15px] font-medium text-[#004a42]">
        <Play aria-hidden="true" className="size-4 fill-current" />
        Play video guide
        {duration ? <span className="font-mono text-[12px] tabular-nums opacity-70">{duration}</span> : null}
      </span>
      <span className="sr-only">: {title}</span>
    </button>
  )
}

export function LeadMagnet({ title, benefit, format }: { title: string; benefit: string; format: string }) {
  const [sent, setSent] = useState(false)
  return (
    <aside aria-labelledby="lead-heading" className="surface-cream flex flex-col gap-6 rounded-[4px] p-6 md:p-8">
      <div className="flex flex-col gap-3">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-background/55">Companion resource / {format}</p>
        <h2 id="lead-heading" className="text-pretty text-[24px] font-medium leading-tight tracking-tight text-background">{title}</h2>
        <p className="text-pretty text-[15.5px] leading-relaxed text-background/70">{benefit}</p>
      </div>
      {sent ? (
        <p role="status" className="text-[15px] font-medium text-background">
          Thank you. Delivery is being set up and we will send this to you as soon as it is ready.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label className="flex-1">
            <span className="sr-only">Work email</span>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="Work email"
              className="h-12 w-full rounded-[4px] border border-background/25 bg-transparent px-4 text-[15px] text-background placeholder:text-background/45 focus:border-background focus:outline-none"
            />
          </label>
          <button type="submit" className="h-12 rounded-[4px] bg-background px-5 text-[15px] font-medium text-ink hover:opacity-90">
            Send it to me
          </button>
        </form>
      )}
    </aside>
  )
}
