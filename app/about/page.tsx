import type { Metadata } from 'next'
import { CrossCapabilities, DistCta, DistHero, DistSection, JsonLd, StageGrid, breadcrumbSchema } from '@/components/distribution/kit'
import { APPROACH_STEPS, WhoWeServe } from '@/components/home-intel/sections'

const TITLE = 'About Soinix | Modern Distribution Infrastructure'
const DESCRIPTION =
  'Soinix Growth Technologies builds and operates modern distribution across paid, direct and organic channels for financial services and B2B firms.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/about' },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: '/about' },
}

const CRUMBS = [{ label: 'Home', href: '/' }, { label: 'About' }]

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }])} />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="About Soinix"
        title="We Build the Infrastructure Behind Modern Distribution."
        line="Market first. Channel second."
      >
        <p>
          Soinix Growth Technologies builds and operates distribution for financial services and B2B firms across paid,
          direct and organic channels.
        </p>
        <p>We exist because most firms are sold channels, when what they need is a way into their market.</p>
      </DistHero>

      <DistSection
        id="thesis"
        number="01"
        eyebrow="Our Thesis"
        title="Growth is a distribution problem."
        message="Firms rarely lack expertise. They lack a reliable, repeatable way to reach the people who need it."
        tone="white"
      >
        <p>
          Agencies sell the channel they specialize in. Ad agencies sell ads, outbound shops sell email and SEO firms sell
          content. Each can be good at its craft and still miss what the market actually requires.
        </p>
        <p>We start with the market, then build the specific combination of paid, direct and organic distribution it needs.</p>
      </DistSection>

      <CrossCapabilities
        title="Paid creates demand. Direct creates access. Organic creates discovery."
        body="Three distinct paths into a market, each a full capability, recommended in the mix that fits how your buyers actually move."
      />

      <StageGrid
        id="approach"
        tone="cream"
        eyebrow="Our Approach"
        title="From market to qualified conversation."
        stages={APPROACH_STEPS.map((s, i) => ({ number: String(i + 1).padStart(2, '0'), title: s.title, body: s.body }))}
      />

      <StageGrid
        id="how-we-work"
        tone="white"
        eyebrow="How We Work"
        title="Principles we operate by."
        stages={[
          { number: '01', title: 'We operate, not just advise', body: 'We build the infrastructure and run it, so distribution does not depend on your team finding extra hours.' },
          { number: '02', title: 'Conversations over vanity metrics', body: 'We measure qualified conversations and pipeline, not impressions, clicks or open rates on their own.' },
          { number: '03', title: 'Compliance built in', body: 'For regulated firms, messaging, claims and approvals are designed for review from the start.' },
          { number: '04', title: 'Your brand, your relationships', body: 'Distribution runs in your name and the relationships it creates belong to your firm.' },
          { number: '05', title: 'Honest recommendations', body: 'If a channel is wrong for your market, we will say so, even when it is one we offer.' },
          { number: '06', title: 'Selective by design', body: 'We work with a limited number of firms so each distribution system gets the attention it requires.' },
        ]}
      />

      <WhoWeServe />

      <DistCta
        title="Let's talk about the market you want to win."
        body="Tell us who you serve and where you want to grow. We'll show you how we would approach it."
      />
    </main>
  )
}
