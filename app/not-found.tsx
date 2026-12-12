import Link from 'next/link'
import { CAPABILITIES } from '@/lib/site'
import { Eyebrow } from '@/components/site/primitives'

export default function NotFound() {
  return (
    <main className="border-b border-line">
      <div className="container-site flex min-h-[70vh] flex-col justify-center gap-8 pb-24 pt-40 lg:pt-48">
        <Eyebrow>404</Eyebrow>
        <h1 className="max-w-3xl text-balance text-5xl font-medium leading-[1.05] tracking-tight text-ink md:text-6xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="max-w-2xl text-lede text-pretty text-muted-foreground">
          The address may have changed. These are the main areas of the site.
        </p>
        <nav aria-label="Main pages">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
            <li>
              <Link href="/" className="text-ink underline-offset-4 hover:underline">
                Home
              </Link>
            </li>
            {CAPABILITIES.map((capability) => (
              <li key={capability.href}>
                <Link href={capability.href} className="text-ink underline-offset-4 hover:underline">
                  {capability.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" className="text-ink underline-offset-4 hover:underline">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-ink underline-offset-4 hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </main>
  )
}
