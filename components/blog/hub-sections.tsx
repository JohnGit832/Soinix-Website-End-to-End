import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { INDUSTRIES } from '@/lib/site'
import { getCategory, type BlogPost } from '@/lib/blog'
import { IntelEyebrow } from '@/components/intel/primitives'
import { SectionLabel, SurfaceCrumbs } from '@/components/distribution/kit'
import { PostMeta, UNDERLINE } from '@/components/blog/article-card'

export function BlogHero() {
  return (
    <section aria-labelledby="hero-heading" className="surface-cream relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-brand [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="container-site relative grid grid-cols-1 gap-10 pb-16 pt-14 md:pt-20 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-20 lg:pt-24">
        <div className="flex flex-col gap-7 lg:col-span-8">
          <SurfaceCrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
          <IntelEyebrow>Insights</IntelEyebrow>
          <h1 id="hero-heading" className="text-display-xl text-balance font-medium text-background">
            Ideas on Modern Distribution, Growth & Market Access.
          </h1>
        </div>
        <p className="text-pretty text-[17px] leading-relaxed text-background/70 lg:col-span-4">
          We break down how financial services and B2B companies can create demand, build stronger market access and
          become more discoverable across AI, search and modern buying journeys.
        </p>
      </div>
    </section>
  )
}

export function FeaturedArticle({ post }: { post: BlogPost }) {
  const category = getCategory(post.category)
  return (
    <section aria-labelledby="featured-heading" className="surface-cream pb-20 md:pb-28">
      <div className="container-site">
        <article className="group relative grid grid-cols-1 overflow-hidden border border-background/15 lg:grid-cols-12">
          <div
            aria-hidden="true"
            className="relative min-h-48 overflow-hidden border-b border-background/15 bg-grid-fine lg:col-span-5 lg:border-b-0 lg:border-r"
          >
            <div className="absolute inset-0 origin-left scale-x-100 bg-background/[0.04] transition-transform duration-700 ease-out group-hover:scale-x-0" />
            <span className="absolute bottom-6 left-6 font-mono text-[11px] uppercase tracking-[0.18em] text-background/55">
              Featured / {category?.title}
            </span>
          </div>
          <div className="flex flex-col gap-6 p-8 md:p-12 lg:col-span-7">
            <SectionLabel>Featured Article</SectionLabel>
            <h2 id="featured-heading" className="text-display text-balance font-medium text-background">
              <Link href={`/blog/${post.slug}`} className="outline-none">
                <span className={UNDERLINE}>{post.title}</span>
                <span aria-hidden="true" className="absolute inset-0" />
              </Link>
            </h2>
            <p className="text-pretty text-[17px] leading-relaxed text-background/70">{post.description}</p>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-background/15 pt-5">
              <p className="text-[14px] text-background/75">{post.author.name}</p>
              <PostMeta post={post} />
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

export function IndustryInsights({ posts }: { posts: BlogPost[] }) {
  return (
    <section aria-labelledby="industries-heading" className="surface-cream py-20 md:py-28">
      <div className="container-site flex flex-col gap-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionLabel>Industry Insights</SectionLabel>
            <h2 id="industries-heading" className="text-display text-balance font-medium text-background">
              Explore by market.
            </h2>
          </div>
          <p className="text-pretty text-[16px] leading-relaxed text-background/65 lg:col-span-7 lg:pt-10">
            Every market reaches buyers differently. Start with the one you serve to see how we think about distribution
            there.
          </p>
        </div>
        <ul className="grid grid-cols-1 border-t border-background/15 md:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => {
            const count = posts.filter((post) => post.industries.includes(industry.href)).length
            return (
              <li key={industry.href} className="border-b border-background/15 md:odd:border-r lg:border-r lg:last:border-r-0">
                <Link href={industry.href} className="group flex h-full flex-col gap-4 p-6 transition-colors hover:bg-background/[0.04]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-background/55">
                    {count > 0 ? `${count} ${count === 1 ? 'article' : 'articles'}` : 'Industry'}
                  </span>
                  <span className="text-[20px] font-medium tracking-tight text-background">
                    <span className={UNDERLINE}>{industry.title}</span>
                  </span>
                  <span className="text-pretty text-[14.5px] leading-relaxed text-background/65">{industry.description}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-auto size-4 text-background transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
