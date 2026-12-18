import type { Metadata } from 'next'
import { LatestIntelligence } from '@/components/blog/latest-intelligence'
import {
  CrossCapabilities,
  DistCta,
  DistFaq,
  DistHero,
  DistSection,
  IndustryApplications,
  JsonLd,
  StageGrid,
  breadcrumbSchema,
  serviceSchema,
} from '@/components/distribution/kit'
import { DiagramFrame, OrganicDiscoveryDiagram } from '@/components/distribution/diagrams'
import { LayerStack } from '@/components/industry/layer-stack'

const TITLE = 'Organic Distribution: AEO, AI Search & SEO | Soinix'
const DESCRIPTION =
  'We build discoverability for financial services and B2B firms through answer engine optimization (AEO), AI search visibility, SEO and digital PR.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/organic-distribution' },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: '/organic-distribution' },
}

const CRUMBS = [{ label: 'Home', href: '/' }, { label: 'Capabilities' }, { label: 'Organic Distribution' }]

const AEO_LAYERS = [
  { name: 'Entity clarity', body: 'AI systems and search engines need an unambiguous understanding of who the firm is, what it does and who it serves.', items: ['Consistent naming', 'Organization schema', 'Profiles & listings'] },
  { name: 'Answer-focused content', body: 'Pages that answer the specific questions prospects ask, directly and accurately, in language an answer engine can extract.', items: ['Question mapping', 'Direct answers', 'FAQ structure'] },
  { name: 'Structured information', body: 'Markup and page structure that make services, people, locations and expertise machine-readable.', items: ['Schema markup', 'Clean architecture', 'Internal linking'] },
  { name: 'Authority signals', body: 'Evidence of expertise: credentialed authors, depth of coverage and consistency across the topics the firm wants to own.', items: ['Author credentials', 'Topic depth', 'Freshness'] },
  { name: 'Third-party references', body: 'Mentions and citations on sources AI systems trust: publications, directories, associations and partners.', items: ['Digital PR', 'Directories', 'Industry citations'] },
]

const FAQ = [
  {
    q: 'What is answer engine optimization (AEO)?',
    a: 'Answer engine optimization is the practice of making a firm clear, credible and citable to AI systems such as ChatGPT, Gemini, Perplexity and Google AI Overviews. It focuses on entity clarity, answer-focused content, structured information and third-party authority so the firm is more likely to be referenced when prospects ask questions.',
  },
  {
    q: 'How is AEO different from SEO?',
    a: 'SEO helps pages rank in search results. AEO helps a firm be understood and cited in AI-generated answers. They share foundations, such as technical health, quality content and authority, and work best together.',
  },
  {
    q: 'Can you guarantee our firm will appear in ChatGPT or AI Overviews?',
    a: 'No. No one can guarantee placement in AI answers or search rankings. What we can do is make the firm significantly clearer, more credible and easier to cite, which improves the likelihood of being referenced.',
  },
  {
    q: 'Does SEO still matter for financial services firms?',
    a: 'Yes. Prospects still search for advisors, specialists and services by need and location. SEO captures that demand, and the same foundations support AI visibility.',
  },
  {
    q: 'How long does organic distribution take to work?',
    a: 'Organic distribution compounds over months, not weeks. Technical and entity improvements can show early effects, while content and authority build durable discoverability over time.',
  },
]

export default function OrganicDistributionPage() {
  return (
    <main>
      <JsonLd
        data={[
          serviceSchema({ name: 'Organic Distribution', description: DESCRIPTION, href: '/organic-distribution', serviceType: ['Answer Engine Optimization', 'AI Search Optimization', 'Search Engine Optimization', 'Content Strategy', 'Digital PR'] }),
          breadcrumbSchema(CRUMBS.map((c) => (c.label === 'Organic Distribution' ? { ...c, href: '/organic-distribution' } : c))),
        ]}
      />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="Organic Distribution"
        title="Organic Distribution: AEO, AI Search & SEO"
        line="Become easier to find, understand, trust and choose across AI and search."
        secondary={{ label: 'How AEO works', href: '#aeo' }}
        visual={
          <DiagramFrame
            label="Organic Discovery Flow"
            meta="Question → Entity"
            steps={['A prospect asks a question', 'AI answers, search, content and third-party authority', 'Your entity: clear, credible, cited', 'Qualified discovery']}
          >
            <OrganicDiscoveryDiagram />
          </DiagramFrame>
        }
      >
        <p>
          We build discoverability, authority and inbound demand across AI and search through AEO, AI Search Visibility,
          SEO, content authority and digital authority.
        </p>
        <p>
          Prospects increasingly research through AI systems and search before they ever speak with a firm. We build the
          entity clarity, content, authority and technical foundation that make a firm more discoverable and more
          credible in that research.
        </p>
      </DistHero>

      <DistSection
        id="discovery"
        number="02"
        eyebrow="Discovery Has Changed"
        title="The first conversation now happens without you."
        message="Before a prospect calls, they ask AI and search who to trust. The firm that is clearest and most credible gets considered."
        tone="white"
        scope={['ChatGPT', 'Gemini', 'Perplexity', 'Google AI Overviews', 'Google Search']}
        scopeLabel="Where discovery happens"
      >
        <p>
          Prospects ask who specializes in their situation, what questions they should consider and which firms are
          credible. If the firm is unclear or absent in those answers, it is invisible at the moment preferences form.
        </p>
      </DistSection>

      <DistSection
        id="aeo"
        number="03"
        eyebrow="AEO & AI Search Visibility"
        title="Answer engine optimization makes a firm clear, credible and citable."
        message="AEO is the practice of structuring a firm's information and authority so AI systems can understand it and are more likely to reference it."
        tone="teal"
        visual={<LayerStack layers={AEO_LAYERS} dark />}
        note="No one can guarantee placement in AI answers or search rankings. We improve the clarity, credibility and authority that increase the likelihood of being referenced."
      />

      <StageGrid
        id="search"
        tone="cream"
        eyebrow="Entity & Search Foundation"
        title="Clarity first, then reach."
        stages={[
          { number: '04', title: 'Entity & Knowledge Clarity', body: 'One consistent understanding of the firm across its website, profiles, listings and the wider web.', items: ['Entity audit', 'Schema', 'Profile consistency'] },
          { number: '05', title: 'Search Opportunity Mapping', body: 'The questions, services and locations prospects actually search, ranked by commercial value.', items: ['Query research', 'Intent mapping', 'Opportunity sizing'] },
          { number: '06', title: 'SEO', body: 'On-page optimization and content that earns visibility for the searches that lead to conversations.', items: ['On-page SEO', 'Content optimization', 'Internal linking'] },
          { number: '07', title: 'Technical Foundation', body: 'Fast, crawlable, well-structured pages that search engines and AI systems can read reliably.', items: ['Site performance', 'Crawlability', 'Structured data'] },
        ]}
      />

      <StageGrid
        id="authority"
        tone="white"
        eyebrow="Authority"
        title="Authority is earned on and off the site."
        stages={[
          { number: '08', title: 'Commercial Pages', body: 'Service, industry and location pages built to answer buyer questions and convert discovery into inquiry.', items: ['Service pages', 'Industry pages', 'Location pages'] },
          { number: '09', title: 'Content & Topic Authority', body: 'Depth on the topics the firm wants to be known for, written by or with credentialed experts and reviewed for compliance.', items: ['Topic clusters', 'Expert content', 'Compliance review'] },
          { number: '10', title: 'Digital PR & Third-Party Authority', body: 'Mentions, citations and contributions on the publications and sources AI systems and buyers trust.', items: ['Media placements', 'Industry citations', 'Partner references'] },
          { number: '11', title: 'Local Search', body: 'Visibility for regional and near-me searches through profiles, reviews and location relevance.', items: ['Business profiles', 'Local citations', 'Review strategy'] },
        ]}
      />

      <StageGrid
        id="conversion"
        tone="deep"
        eyebrow="Conversion & Intelligence"
        title="Discovery only matters if it converts."
        stages={[
          { number: '12', title: 'Organic Conversion', body: 'Clear paths from discovery to conversation: offers, booking and qualification built into organic pages.', items: ['Conversion paths', 'Qualification', 'Booking'] },
          { number: '13', title: 'Search & Pipeline Intelligence', body: 'Visibility across search and AI answers, tracked alongside the inquiries and conversations organic produces.', items: ['AI visibility tracking', 'Rank tracking', 'Pipeline reporting'] },
        ]}
      />

      <LatestIntelligence distribution="organic" title="Organic distribution intelligence" />
      <CrossCapabilities
        current="organic"
        title="Organic makes every other channel more credible."
        body="Paid and direct prospects look the firm up before they respond. Organic distribution makes sure what they find is clear, authoritative and consistent."
      />

      <IndustryApplications
        title="Organic distribution, applied to the markets we serve."
        items={[
          { industry: 'Financial Services', href: '/financial-services', body: 'Authority where financial decisions begin, across AI search, Google and educational video.' },
          { industry: 'Wealth Management & RIAs', href: '/financial-services/wealth-management', body: 'Become the cited answer for the planning questions business owners, executives and families ask.' },
          { industry: 'Financial Advisors', href: '/financial-services/financial-advisors', body: 'Build a discoverable personal brand around a defined niche and location.' },
          { industry: 'Commercial Insurance', href: '/insurance-agencies', body: 'Own the industry and coverage questions commercial buyers research before they request a quote.' },
          { industry: 'B2B', href: '/b2b', body: 'Category authority and AI visibility for the problems your buyers research during long sales cycles.' },
          { industry: 'Commercial Real Estate', href: '/commercial-real-estate', body: 'Market and asset-class authority for the questions owners and investors ask before choosing a broker.' },
        ]}
      />

      <DistFaq title="Organic distribution and AEO, answered." items={FAQ} />

      <DistCta
        title="Become the firm prospects find, understand and trust."
        body="We'll assess how clearly your firm appears across AI and search today and where organic distribution could create the most discoverability."
      />
    </main>
  )
}
