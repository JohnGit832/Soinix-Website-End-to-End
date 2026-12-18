import type { Metadata } from 'next'
import { SITE } from '@/lib/site'
import { Eyebrow } from '@/components/site/primitives'
import { PrivacyToc } from '@/components/legal/privacy-toc'
import { ManageCookiesButton } from '@/components/legal/manage-cookies-button'
import { PRIVACY_SECTIONS } from '@/components/legal/privacy-sections'

const EFFECTIVE_DATE = 'December 17, 2026'
const LAST_UPDATED = 'December 17, 2026'
const PRIVACY_DESCRIPTION = `How ${SITE.legalName} collects, uses, shares and protects personal information, how long we keep it, and your privacy rights and choices.`

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: PRIVACY_DESCRIPTION,
  alternates: { canonical: '/privacy' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Privacy Policy | Soinix',
    description: PRIVACY_DESCRIPTION,
    url: '/privacy',
  },
}

const numbered = PRIVACY_SECTIONS.map((section, i) => ({
  ...section,
  number: String(i + 1).padStart(2, '0'),
}))

export default function PrivacyPage() {
  return (
    <main>
      <section className="border-b border-line bg-cream">
        <div className="container-site flex flex-col gap-8 pb-14 pt-36 lg:pb-20 lg:pt-44">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="max-w-4xl text-balance text-5xl font-medium leading-[1.05] tracking-tight text-ink md:text-7xl">
            Privacy Policy
          </h1>
          <p className="max-w-2xl text-lede text-pretty text-ink/75">
            How {SITE.legalName} collects, uses and protects personal information, and the choices you have.
          </p>
          <div className="flex flex-col gap-6 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <dl className="flex flex-wrap gap-x-10 gap-y-3 font-mono text-[12px] uppercase tracking-[0.12em]">
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Effective date</dt>
                <dd className="text-ink">{EFFECTIVE_DATE}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Last updated</dt>
                <dd className="text-ink">{LAST_UPDATED}</dd>
              </div>
            </dl>
            <ManageCookiesButton />
          </div>
        </div>
      </section>

      <div className="container-site flex flex-col gap-10 py-14 lg:flex-row lg:gap-16 lg:py-20">
        <aside className="lg:w-72 lg:shrink-0">
          <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pb-6">
            <PrivacyToc items={numbered.map(({ id, number, title }) => ({ id, number, title }))} />
          </div>
        </aside>

        <article className="flex min-w-0 max-w-3xl flex-1 flex-col">
          {numbered.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="flex scroll-mt-28 flex-col gap-5 border-b border-line py-10 first:pt-0 last:border-b-0"
            >
              <h2 id={`${section.id}-heading`} className="flex items-baseline gap-4 text-balance text-2xl font-medium tracking-tight text-ink md:text-[28px]">
                <span className="font-mono text-[13px] font-normal tracking-[0.08em] text-brand">{section.number}</span>
                <span>{section.title}</span>
              </h2>
              {section.body}
            </section>
          ))}
        </article>
      </div>
    </main>
  )
}
