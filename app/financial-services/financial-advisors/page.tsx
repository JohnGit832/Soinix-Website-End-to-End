import type { Metadata } from 'next'
import { LatestIntelligence } from '@/components/blog/latest-intelligence'
import { DistCta, DistFaq, DistHero, DistSection, JsonLd, breadcrumbSchema, industryServiceSchema } from '@/components/distribution/kit'
import { DistributionApplication, InlineLink, RelatedIndustries } from '@/components/industry/modern'
import { JourneyExplorer } from '@/components/industry/journey-explorer'
import { ContentEngine } from '@/components/industry/content-engine'

const TITLE = 'Financial Advisor Marketing & AI Visibility | Soinix'
const DESCRIPTION =
  'We help financial advisors reach niche markets, prospects and COIs through paid, direct and organic channels that create qualified client conversations.'
const HREF = '/financial-services/financial-advisors'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: HREF },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: HREF },
}

const CRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Financial Services', href: '/financial-services' },
  { label: 'Financial Advisors' },
]

const FAQ = [
  {
    q: 'Can you work with advisors at national firms?',
    a: 'Yes. Many advisors work under a larger institutional brand. We focus on your individual professional presence and work within your firm’s marketing and communication guidelines.',
  },
  {
    q: 'How can I become more visible in AI search?',
    a: 'Answer the questions your clients ask, consistently and accurately, in content that carries your name, and keep your professional information consistent across your firm biography, LinkedIn and other profiles. This improves the likelihood of being referenced. No one can guarantee inclusion in AI answers.',
  },
  {
    q: 'Can you help develop my professional positioning?',
    a: 'Yes. We help define your specialization, client education philosophy and areas of expertise, then reflect them in your biography, LinkedIn profile and educational content.',
  },
  {
    q: 'Do I need to write or edit content myself?',
    a: 'No. You share your expertise, usually through short recorded conversations. We handle question research, planning, editing, transcription, article development, publishing and distribution. You review and approve before anything is published.',
  },
  {
    q: 'Can I focus on one client segment?',
    a: 'Yes, and it usually works better. A clear focus, such as business owners, physicians or families approaching retirement, makes content, relationships and campaigns more relevant.',
  },
  {
    q: 'How does this work with my firm’s approval process?',
    a: 'We build your firm’s review steps into the workflow. Content, profiles and campaigns are prepared for approval before publishing, and we keep a record of what was approved.',
  },
  {
    q: 'Can I begin with Organic Distribution?',
    a: 'Yes. Many advisors start with organic distribution to build a body of educational content and a clear professional presence, then add direct or paid distribution later.',
  },
]

const DISCOVERY = [
  {
    id: 'ai',
    tab: 'AI search',
    steps: [
      { label: 'Question asked in an AI assistant', phase: 'Discoverability' },
      { label: 'Relevant expertise referenced', phase: 'Discoverability' },
      { label: 'Educational resources read', phase: 'Evaluation' },
      { label: 'Firm biography and background', phase: 'Evaluation' },
      { label: 'LinkedIn profile reviewed', phase: 'Evaluation' },
      { label: 'Introductory conversation', phase: 'Conversation' },
    ],
    explanation:
      'AI assistants draw on published, consistent information. Educational content under your name makes your expertise easier to reference. Your biography and profile then help the prospect evaluate whether you are the right fit.',
  },
  {
    id: 'google',
    tab: 'Google Search',
    steps: [
      { label: 'Search for a specialist or local advisor', phase: 'Discoverability' },
      { label: 'Article, FAQ or video found', phase: 'Discoverability' },
      { label: 'Areas of expertise compared', phase: 'Evaluation' },
      { label: 'Professional background checked', phase: 'Evaluation' },
      { label: 'LinkedIn profile reviewed', phase: 'Evaluation' },
      { label: 'Introductory conversation', phase: 'Conversation' },
    ],
    explanation:
      'Search rewards specific, useful answers. A prospect who finds your explanation of their exact situation arrives at your profile already understanding how you think.',
  },
  {
    id: 'introduction',
    tab: 'Professional introduction',
    steps: [
      { label: 'Referral from a CPA or attorney', phase: 'Discoverability' },
      { label: 'Name searched online', phase: 'Evaluation' },
      { label: 'Firm biography and background', phase: 'Evaluation' },
      { label: 'Educational resources read', phase: 'Evaluation' },
      { label: 'LinkedIn profile reviewed', phase: 'Evaluation' },
      { label: 'Introductory conversation', phase: 'Conversation' },
    ],
    explanation:
      'Even a warm introduction is followed by research. What the prospect finds when they search your name determines how confident they feel before the first meeting.',
  },
  {
    id: 'content',
    tab: 'Educational content',
    steps: [
      { label: 'Video or article encountered', phase: 'Discoverability' },
      { label: 'More of your content explored', phase: 'Discoverability' },
      { label: 'Relevant expertise recognized', phase: 'Evaluation' },
      { label: 'Professional background checked', phase: 'Evaluation' },
      { label: 'LinkedIn profile reviewed', phase: 'Evaluation' },
      { label: 'Introductory conversation', phase: 'Conversation' },
    ],
    explanation:
      'Educational content lets prospects learn from you before they meet you. A consistent body of work builds familiarity across many small encounters.',
  },
]

export default function FinancialAdvisorsPage() {
  return (
    <main>
      <JsonLd
        data={[
          industryServiceSchema({ name: 'Financial Advisor Distribution', description: DESCRIPTION, href: HREF, audience: 'Financial Advisors' }),
          breadcrumbSchema(CRUMBS.map((c) => (c.href ? c : { ...c, href: HREF }))),
        ]}
      />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="Financial Advisors"
        title="Modern Distribution for Financial Advisors"
        line="Build your name in the markets and client segments you want to serve."
        secondary={{ label: 'How advisors become discoverable', href: '#discovery' }}
      >
        <p>
          Your firm’s brand may already be recognized. Prospective clients still want to understand who you are, what
          you specialize in and how you approach the financial decisions that matter to them.
        </p>
        <p>
          We help you establish that presence across search, educational channels and professional relationships while
          protecting the time you spend with clients.
        </p>
      </DistHero>

      <DistSection
        id="differentiation"
        number="02"
        eyebrow="Professional differentiation"
        title="Your firm may be well known. What are you known for?"
        message="Clients choose an advisor, not only a firm. Your individual authority is what sets you apart under a shared brand."
        tone="white"
        scope={['Professional authority', 'Personal positioning', 'Areas of expertise', 'Client education', 'Professional values', 'Local recognition', 'New markets', 'Practice specialization']}
        scopeLabel="What builds an advisor’s market presence"
      >
        <p>
          Advisors at larger institutions often share a website, a brand and a set of services with many colleagues.
          What a prospect cannot find on the firm’s homepage is how you advise, who you serve best and why.
        </p>
      </DistSection>

      <DistSection
        id="discovery"
        number="03"
        eyebrow="Discovery journey"
        title="How a prospective client discovers an advisor."
        message="Being found and being chosen are different steps. Discoverability gets you considered. Professional evaluation gets you the meeting."
        tone="teal"
        visual={<JourneyExplorer label="Advisor discovery journey" scenarios={DISCOVERY} />}
      >
        <p>Select a starting point to follow an illustrative journey. Each step is labeled as discoverability, evaluation or conversation.</p>
      </DistSection>

      <DistSection
        id="authority"
        number="04"
        eyebrow="Building authority"
        title="Turn the questions you answer every day into a broader market presence."
        message="One recorded conversation can become a video, an article, an FAQ and a website resource."
        tone="cream"
        visual={<ContentEngine />}
        scope={['Question research', 'Content planning', 'Video preparation', 'Editing', 'Transcription', 'Article development', 'Publishing', 'Distribution', 'Performance measurement']}
        scopeLabel="What we handle"
      >
        <p>
          Ongoing educational production builds a useful body of expertise over time. You share what you know. We turn
          it into approved content and distribute it where your clients research.
        </p>
        <InlineLink href="/organic-distribution">Explore AI search visibility and Organic Distribution</InlineLink>
      </DistSection>

      <DistSection
        id="positioning"
        number="05"
        eyebrow="Personal positioning"
        title="Give prospective clients a clearer understanding of how you advise."
        message="Your professional profile is where discovery becomes evaluation."
        tone="white"
        scope={['Professional biography', 'LinkedIn headline', 'Banner', 'About section', 'Qualifications', 'Personal values', 'Client education philosophy', 'Areas of specialization']}
        scopeLabel="What we refine"
        note="A profile supports evaluation. Discoverability in search and AI comes from the broader body of content and consistent information around it."
      >
        <p>
          We help you describe your specialization, approach and values consistently across your biography and
          professional profiles, so a prospect who looks you up understands quickly whether you are the right fit.
        </p>
      </DistSection>

      <DistributionApplication
        number="06"
        tone="cream"
        title="Distribution built around your practice."
        intro={<p>You can begin with one capability and add others as your practice grows. Most advisors start with Organic.</p>}
        organic={{
          body: 'Become discoverable for the financial questions your priority clients ask, through educational video, articles, FAQs and AI search visibility.',
          items: ['AEO', 'GEO', 'SEO', 'Video', 'Articles', 'Local discoverability'],
          link: 'Explore AI search visibility and Organic Distribution',
        }}
        direct={{
          body: 'Develop relationships with priority client segments and strategic professional networks, such as CPAs and attorneys, through personalized email, LinkedIn and structured follow-up.',
          items: ['Segment research', 'COI relationships', 'LinkedIn', 'Personalized email', 'Follow-up'],
          link: 'See how we develop access to priority relationships',
        }}
        paid={{
          body: 'Reach defined audiences through approved educational campaigns on Meta, Google and YouTube that introduce your expertise and book introductory conversations.',
          items: ['Meta Ads', 'Google Ads', 'YouTube Ads', 'Landing pages', 'Booking'],
          link: 'Explore educational advertising and Paid Distribution',
        }}
        engagement="We follow up inquiries, qualify interest and book introductory conversations directly into your calendar, with context on what each prospect has read and asked."
      />

      <DistSection
        id="time"
        number="07"
        eyebrow="Time and execution"
        title="Keep your time focused on clients."
        message="We manage the work around your expertise. You review, approve and advise."
        tone="teal"
        scope={['Content production', 'Distribution', 'Market research', 'Initial engagement', 'Qualified follow-up', 'Calendar coordination']}
        scopeLabel="What we manage"
        note="We work within firm-level marketing and communication approvals. Advisors retain responsibility for advice and regulated communications."
      >
        <p>
          A typical commitment from you is a short recording session and review of drafts. Everything else, from
          research to publishing and follow-up, runs as a managed system.
        </p>
      </DistSection>

      <LatestIntelligence industry="financial-advisors" title="Financial advisor intelligence" />

      <DistFaq title="Financial advisor distribution, answered." items={FAQ} />

      <RelatedIndustries
        links={[
          { label: 'Financial Services', href: '/financial-services', body: 'How distribution applies across financial services.' },
          { label: 'Wealth Management & RIAs', href: '/financial-services/wealth-management', body: 'Organic AUM growth for firms and RIAs.' },
        ]}
      />

      <DistCta
        title="What do you want your practice to be known for?"
        body="Tell us about your clients, specialization and firm guidelines. We'll recommend where to start building your market presence."
      />
    </main>
  )
}
