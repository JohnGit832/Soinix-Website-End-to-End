import { cn } from '@/lib/utils'
import { RESOURCE_TYPES, type ResourceSummary } from '@/lib/resources-taxonomy'

/**
 * Code-rendered cover in the Soinix resource-series style, so every resource has a
 * consistent thumbnail without a designed image. The last word of the title carries the signal.
 */
export function ResourceCover({
  resource,
  size = 'card',
  className,
}: {
  resource: Pick<ResourceSummary, 'shortTitle' | 'series' | 'coverItems' | 'resourceType'>
  size?: 'card' | 'hero'
  className?: string
}) {
  const words = resource.shortTitle.split(' ')
  const last = words.pop()
  const hero = size === 'hero'

  return (
    <div
      aria-hidden="true"
      className={cn(
        'surface-teal relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-[4px]',
        hero ? 'gap-8 p-8 md:p-10' : 'gap-5 p-5',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-dark" />
      <div className="relative flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4 border-b border-background/20 pb-3">
          <span className={cn('font-semibold tracking-[0.22em] text-background', hero ? 'text-[14px]' : 'text-[11px]')}>SOINIX</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-background/60">{RESOURCE_TYPES[resource.resourceType]}</span>
        </div>
        {resource.series ? (
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">{resource.series}</span>
        ) : null}
      </div>
      <p className={cn('relative font-semibold tracking-tight text-background', hero ? 'text-[44px] leading-[0.98] md:text-[52px]' : 'text-[28px] leading-[1.02]')}>
        {words.join(' ')} <span className="text-signal">{last}.</span>
      </p>
      {resource.coverItems.length ? (
        <ol className={cn('relative grid gap-1.5', hero ? 'grid-cols-5' : 'grid-cols-5')}>
          {resource.coverItems.slice(0, 5).map((item, i) => {
            const isLast = i === Math.min(resource.coverItems.length, 5) - 1
            return (
              <li
                key={item}
                className={cn(
                  'flex flex-col gap-1 rounded-[2px] border p-1.5',
                  isLast ? 'border-signal bg-signal text-ink' : 'border-background/30 text-background',
                )}
              >
                <span className={cn('font-mono tabular-nums', hero ? 'text-[13px]' : 'text-[10px]', isLast ? 'text-ink' : 'text-signal')}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {hero ? <span className="text-[11px] leading-tight">{item}</span> : null}
              </li>
            )
          })}
        </ol>
      ) : null}
    </div>
  )
}
