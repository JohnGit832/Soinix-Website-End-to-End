'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { TechLabel } from '@/components/intel/primitives'

const CHANNELS = [
  {
    id: 'meta',
    name: 'Meta Ads',
    role: 'Demand creation',
    buyerState: 'Not yet searching',
    summary:
      'Meta reaches people before they are actively looking. It is where awareness, interest and familiarity are built with the audiences a firm wants to be known by.',
    bestFor: ['Audience-led awareness', 'Lead generation with qualification', 'Event and content promotion', 'Retargeting site and video visitors'],
    matters: ['Audience definition', 'Creative that earns attention', 'Compliance-reviewed messaging', 'Qualification inside the form'],
  },
  {
    id: 'youtube',
    name: 'YouTube Ads',
    role: 'Education & familiarity',
    buyerState: 'Forming a view',
    summary:
      'YouTube deepens trust before a conversation. Longer-form video lets a firm explain its thinking, demonstrate expertise and become familiar to buyers with long decision cycles.',
    bestFor: ['Educational video', 'Category and expertise positioning', 'Remarketing to engaged viewers', 'Supporting long sales cycles'],
    matters: ['Hook in the first five seconds', 'Educational, not promotional', 'Sequenced viewing paths', 'Measuring view-through influence'],
  },
  {
    id: 'google',
    name: 'Google Ads',
    role: 'Intent capture',
    buyerState: 'Actively searching',
    summary:
      'Google captures demand that already exists. When a prospect searches for a service, a provider or a solution, it puts a firm in front of them at the moment of intent.',
    bestFor: ['High-intent service searches', 'Local and regional demand', 'Competitor and category terms', 'Bottom-of-funnel conversion'],
    matters: ['Keyword and intent mapping', 'Negative keyword discipline', 'Landing page alignment', 'Offline conversion tracking'],
  },
]

export function ChannelArchitecture() {
  const [active, setActive] = useState(0)
  const channel = CHANNELS[active]
  return (
    <div className="flex flex-col overflow-hidden rounded-[4px] border border-background/12">
      <div role="tablist" aria-label="Paid channels" className="grid grid-cols-3 border-b border-background/12">
        {CHANNELS.map((c, i) => {
          const selected = i === active
          return (
            <button
              key={c.id}
              id={`tab-${c.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${c.id}`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') setActive((active + 1) % CHANNELS.length)
                if (e.key === 'ArrowLeft') setActive((active + CHANNELS.length - 1) % CHANNELS.length)
              }}
              tabIndex={selected ? 0 : -1}
              className={cn(
                'relative flex flex-col items-start gap-1.5 px-4 py-5 text-left transition-colors md:px-6',
                i > 0 && 'border-l border-background/12',
                selected ? 'bg-background/[0.06]' : 'hover:bg-background/[0.03]',
              )}
            >
              <span
                aria-hidden="true"
                className={cn('absolute inset-x-0 top-0 h-0.5 bg-signal transition-transform duration-300', selected ? 'scale-x-100' : 'scale-x-0')}
              />
              <span className="text-[16px] font-medium tracking-tight text-background md:text-[19px]">{c.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-background/55 md:text-[10.5px]">{c.role}</span>
            </button>
          )
        })}
      </div>
      <div
        id={`panel-${channel.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${channel.id}`}
        className="grid grid-cols-1 gap-8 p-6 md:grid-cols-12 md:p-8"
      >
        <div className="flex flex-col gap-5 md:col-span-5">
          <div className="flex items-center gap-3">
            <TechLabel>Buyer state</TechLabel>
            <span className="rounded-[3px] border border-signal/50 px-2 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-signal">
              {channel.buyerState}
            </span>
          </div>
          <p className="text-pretty text-[17px] leading-relaxed text-background/80">{channel.summary}</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-7">
          {[
            { label: 'Best used for', items: channel.bestFor },
            { label: 'What matters', items: channel.matters },
          ].map((block) => (
            <div key={block.label} className="flex flex-col gap-3">
              <TechLabel tone="bright">{block.label}</TechLabel>
              <ul className="flex flex-col border-t border-background/12">
                {block.items.map((item) => (
                  <li key={item} className="border-b border-background/10 py-2.5 text-[14.5px] text-background/80">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
