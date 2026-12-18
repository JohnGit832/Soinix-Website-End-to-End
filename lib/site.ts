export const SITE = {
  name: 'Soinix Growth Technologies',
  legalName: 'Soinix Growth Technologies LLC',
  url: 'https://soinix.com',
  email: 'support@soinix.com',
  title: 'Modern Distribution for Financial Services & B2B | Soinix',
  description:
    'We help financial services, commercial insurance and B2B firms win new clients through paid advertising, direct outreach, SEO and AI search optimization.',
  bookHref: '/contact',
  bookLabel: 'Discuss Your Distribution Strategy',
  /** Used later, after the qualification flow on /book. Never link to it directly from navigation. */
  calendlyUrl: 'https://calendly.com/johngit/strategycall',
} as const

export type NavLink = {
  title: string
  description: string
  /** Metadata-only description for placeholder pages; never rendered in navigation or page copy. */
  seoDescription?: string
  href: string
  comingSoon?: boolean
}

export type NavGroup = {
  label: string
  description?: string
  links: NavLink[]
}

export type NavIntro = {
  eyebrow: string
  title: string
  body: string
  cta?: { label: string; href: string }
}

export type NavMenu = {
  id: string
  label: string
  intro: NavIntro
  groups: NavGroup[]
  /** Number rows continuously across groups (01, 02, ...). */
  numbered?: boolean
}

export type Capability = {
  slug: 'paid' | 'direct' | 'organic'
  title: string
  short: string
  href: string
  line: string
  role: string
  mechanisms: string[]
}

/** The three primary capabilities. Single source of truth for nav, homepage, footer and cross-links. */
export const CAPABILITIES: Capability[] = [
  {
    slug: 'paid',
    title: 'Paid Distribution',
    short: 'Paid',
    href: '/paid-distribution',
    line: 'Create demand and market presence at scale.',
    role: 'Paid creates demand.',
    mechanisms: ['Meta Ads', 'YouTube Ads', 'Google Ads'],
  },
  {
    slug: 'direct',
    title: 'Direct Distribution',
    short: 'Direct',
    href: '/direct-distribution',
    line: 'Create access to specific accounts and relationships.',
    role: 'Direct creates access.',
    mechanisms: ['Market Intelligence', 'Cold Email', 'Direct Outreach', 'Structured Follow-Up'],
  },
  {
    slug: 'organic',
    title: 'Organic Distribution',
    short: 'Organic',
    href: '/organic-distribution',
    line: 'Build discoverability, authority and inbound demand across AI and search.',
    role: 'Organic creates discovery.',
    mechanisms: ['AEO / AI Search', 'SEO', 'Content Authority', 'Digital PR'],
  },
]

export type Industry = { title: string; href: string; description: string }

/** Fixed priority order. */
export const INDUSTRIES: Industry[] = [
  {
    title: 'Financial Services',
    href: '/financial-services',
    description: 'Build authority, expand market presence and develop high-value client relationships across financial services.',
  },
  {
    title: 'Wealth Management & RIAs',
    href: '/financial-services/wealth-management',
    description: 'Strengthen firm authority and develop the relationships behind organic AUM growth.',
  },
  {
    title: 'Financial Advisors',
    href: '/financial-services/financial-advisors',
    description: 'Build your brand and market presence among the clients you want to serve.',
  },
  {
    title: 'B2B',
    href: '/b2b',
    description: 'Reach priority accounts and expand across relationship-driven markets.',
  },
  {
    title: 'Commercial Real Estate',
    href: '/commercial-real-estate',
    description: 'Develop market authority, strategic relationships and access to future transactions.',
  },
  {
    title: 'Commercial Insurance',
    href: '/insurance-agencies',
    description: 'Win new commercial accounts and uncover opportunities within your existing book.',
  },
]

export const NAV: NavMenu[] = [
  {
    id: 'capabilities',
    label: 'Capabilities',
    numbered: true,
    intro: {
      eyebrow: 'Modern Distribution',
      title: 'Three paths into the market.',
      body: 'Paid creates demand. Direct creates access. Organic creates discovery. We recommend the mix your market actually needs.',
      cta: { label: 'How the three work together', href: '/#distribution-mix' },
    },
    groups: [
      {
        label: 'Distribution Capabilities',
        links: CAPABILITIES.map((c) => ({
          title: c.title,
          description: `${c.line} ${c.mechanisms.slice(0, 3).join(' · ')}.`,
          href: c.href,
        })),
      },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    numbered: true,
    intro: {
      eyebrow: 'Industries',
      title: 'Built around the markets we serve.',
      body: 'Financial services is our deepest specialization. B2B extends the same distribution discipline to relationship-led companies.',
    },
    groups: [
      {
        label: 'Who We Serve',
        links: INDUSTRIES.map(({ title, href, description }) => ({ title, href, description })),
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    intro: {
      eyebrow: 'Resources',
      title: 'Research, frameworks and tools.',
      body: 'Our thinking on paid, direct and organic distribution for financial services and B2B.',
      cta: { label: 'All resources', href: '/resources' },
    },
    groups: [
      {
        label: 'Research & Insights',
        links: [
          {
            title: 'Insights',
            description: 'Analysis on distribution, AEO and client acquisition.',
            seoDescription:
              'We’re preparing analysis for financial services and B2B firms on how AI search and answer engine optimization (AEO) shape client acquisition.',
            href: '/resources/insights',
            comingSoon: true,
          },
          {
            title: 'Guides and Playbooks',
            description: 'Practical distribution strategies firms can implement.',
            seoDescription:
              'We’re developing practical guides for financial services and B2B firms on using paid advertising, direct outreach and organic search to reach new clients.',
            href: '/resources/guides',
            comingSoon: true,
          },
          {
            title: 'Frameworks Library',
            description: 'How we think about channel mix and market access.',
            seoDescription:
              'We’re building a library of frameworks to help financial services and B2B firms choose the right mix of paid, direct and organic distribution channels.',
            href: '/resources/library',
            comingSoon: true,
          },
        ],
      },
      {
        label: 'Free AI Resources',
        links: [
          {
            title: 'AI Resource Library',
            description: 'Free guides, toolkits and checklists for AI agents and Claude.',
            href: '/resources/ai',
          },
        ],
      },
      {
        label: 'Tools',
        links: [
          {
            title: 'Assessments',
            description: 'Find where your distribution has gaps.',
            href: '/resources/assessments',
            seoDescription:
              'We\u2019re developing assessments to help you identify gaps in your organic, direct and paid distribution and decide where to focus your efforts first.',
            comingSoon: true,
          },
          {
            title: 'Calculators',
            description: 'Model market size and channel economics.',
            href: '/resources/calculators',
            seoDescription:
              'We\u2019re building calculators to help you estimate campaign costs, compare distribution channels and plan your budget for reaching prospective clients.',
            comingSoon: true,
          },
          {
            title: 'Templates',
            description: 'Working materials for growth teams.',
            href: '/resources/templates',
            seoDescription:
              'We\u2019re preparing templates to help you plan educational content, organize outreach and follow up with prospective clients across your priority markets.',
            comingSoon: true,
          },
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'About',
    intro: {
      eyebrow: 'About Soinix',
      title: 'The infrastructure behind modern distribution.',
      body: 'We design distribution around the market first, not around whichever channel an agency happens to sell.',
    },
    groups: [
      {
        label: 'Company',
        links: [
          {
            title: 'About',
            description: 'Our thesis, our approach and how we work.',
            href: '/about',
          },
          {
            title: 'Contact',
            description: 'Tell us about the market you want to win.',
            href: '/contact',
          },
          {
            title: 'Blog',
            description: 'Analysis on modern distribution, AEO and client acquisition.',
            href: '/blog',
          },
        ],
      },
    ],
  },
]

export const FOOTER_COLUMNS: { label: string; links: { title: string; href: string }[] }[] = [
  {
    label: 'Capabilities',
    links: CAPABILITIES.map(({ title, href }) => ({ title, href })),
  },
  {
    label: 'Industries',
    links: INDUSTRIES.map(({ title, href }) => ({ title, href })),
  },
  {
    label: 'Resources',
    links: [
      { title: 'All Resources', href: '/resources' },
      { title: 'Free AI Resources', href: '/resources/ai' },
      { title: 'Insights', href: '/resources/insights' },
      { title: 'Guides and Playbooks', href: '/resources/guides' },
    ],
  },
  {
    label: 'Company',
    links: [
      { title: 'About', href: '/about' },
      { title: 'Contact', href: '/contact' },
      { title: 'Blog', href: '/blog' },
    ],
  },
]
