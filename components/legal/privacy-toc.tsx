'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type TocItem = { id: string; number: string; title: string }

export function PrivacyToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px' },
    )
    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [items])

  const list = (
    <ol className="flex flex-col">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? 'location' : undefined}
            className={cn(
              'flex gap-3 border-l py-1.5 pl-4 text-[13.5px] leading-snug transition-colors',
              active === item.id
                ? 'border-brand font-medium text-ink'
                : 'border-line text-muted-foreground hover:text-ink',
            )}
          >
            <span className="w-5 shrink-0 font-mono text-[11.5px] leading-5 text-muted-foreground">{item.number}</span>
            <span>{item.title}</span>
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <>
      <details className="group rounded-[4px] border border-line bg-background lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink [&::-webkit-details-marker]:hidden">
          Contents
          <span aria-hidden="true" className="text-[16px] transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <nav aria-label="Privacy Policy contents" className="px-4 pb-4">
          {list}
        </nav>
      </details>
      <nav aria-label="Privacy Policy contents" className="hidden flex-col gap-4 lg:flex">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">Contents</p>
        {list}
      </nav>
    </>
  )
}
