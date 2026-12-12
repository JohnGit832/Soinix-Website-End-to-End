import type { Metadata } from 'next'
import { JsonLd, SurfaceCrumbs, breadcrumbSchema } from '@/components/distribution/kit'
import { IntelEyebrow, TechLabel } from '@/components/intel/primitives'
import { ContactForm } from '@/components/distribution/contact-form'
import { SITE } from '@/lib/site'

const TITLE = 'Contact Soinix | Discuss Your Distribution Strategy'
const DESCRIPTION =
  'Tell us about your firm, your market and your growth goals. We will recommend the paid, direct and organic distribution mix worth building first.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/contact' },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: '/contact' },
}

const NEXT_STEPS = [
  'We review your firm, market and goals.',
  'We reply within two business days.',
  'If there is a fit, we schedule a strategy conversation.',
]

export default function ContactPage() {
  return (
    <main className="surface-cream relative overflow-hidden">
      <JsonLd data={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }])} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-brand [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="container-site relative grid grid-cols-1 gap-14 pb-24 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-32 lg:pt-24">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SurfaceCrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
          <IntelEyebrow>Contact</IntelEyebrow>
          <h1 className="text-display-xl text-balance font-medium text-background">Discuss your distribution strategy.</h1>
          <p className="text-lede text-pretty text-background/70">
            Tell us about your firm, the market you want to grow in and how your buyers decide. We&apos;ll recommend the
            distribution mix worth building first.
          </p>
          <div className="flex flex-col gap-4 border-t border-background/15 pt-6">
            <TechLabel>What happens next</TechLabel>
            <ol className="flex flex-col gap-3">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="flex gap-4 text-[15.5px] leading-relaxed text-background/80">
                  <span className="font-mono text-[12px] tabular-nums text-background/50">{String(i + 1).padStart(2, '0')}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-2 border-t border-background/15 pt-6">
            <TechLabel>Email</TechLabel>
            <a href={`mailto:${SITE.email}`} className="self-start text-[18px] font-medium text-background underline-offset-4 hover:underline">
              {SITE.email}
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </main>
  )
}
