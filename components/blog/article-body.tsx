import type { BlogBlock } from '@/lib/blog'

export function TableOfContents({ headings }: { headings: { id: string; text: string }[] }) {
  return (
    <nav aria-labelledby="toc-heading" className="flex flex-col gap-4 lg:sticky lg:top-28">
      <h2 id="toc-heading" className="font-mono text-[11px] uppercase tracking-[0.18em] text-background/55">
        In this article
      </h2>
      <ol className="flex flex-col gap-2.5 border-l border-background/15">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className="-ml-px block border-l border-transparent pl-4 text-[14px] leading-snug text-background/65 transition-colors hover:border-background hover:text-background"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="flex flex-col gap-6 text-pretty text-[17.5px] leading-relaxed text-background/80">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={i} id={block.id} className="mt-8 scroll-mt-28 text-balance text-[28px] font-medium leading-tight tracking-tight text-background">
                {block.text}
              </h2>
            )
          case 'h3':
            return (
              <h3 key={i} className="mt-4 text-[21px] font-medium tracking-tight text-background">
                {block.text}
              </h3>
            )
          case 'list':
            return (
              <ul key={i} className="flex flex-col gap-2.5 pl-1">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-signal ring-1 ring-background/25" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )
          case 'quote':
            return (
              <blockquote key={i} className="my-4 border-l-2 border-background py-1 pl-6 text-[22px] font-medium leading-snug tracking-tight text-background">
                {block.text}
              </blockquote>
            )
          default:
            return <p key={i}>{block.text}</p>
        }
      })}
    </div>
  )
}
