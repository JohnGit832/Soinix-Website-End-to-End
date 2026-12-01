'use client'

import { useState } from 'react'
import { SectionLabel } from '@/components/distribution/kit'

/** UI only. Not connected to an email service yet, so it does not collect or store addresses. */
export function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section aria-labelledby="newsletter-heading" className="surface-white py-20 md:py-24">
      <div className="container-site grid grid-cols-1 gap-10 border-t border-background/15 pt-12 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <SectionLabel>Updates</SectionLabel>
          <h2 id="newsletter-heading" className="text-balance text-[26px] font-medium leading-snug tracking-tight text-background md:text-[30px]">
            Get our latest thinking on modern distribution, AI search and client acquisition.
          </h2>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-6 lg:pt-9">
          {submitted ? (
            <p role="status" className="text-pretty text-[15.5px] leading-relaxed text-background/75">
              {"Email updates aren't live yet, so we haven't saved your address. Check back here for new articles."}
            </p>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                setSubmitted(true)
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Work email
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@firm.com"
                className="h-12 flex-1 border border-background/25 bg-transparent px-4 text-[15px] text-background placeholder:text-background/40 focus-visible:border-background focus-visible:outline-none"
              />
              <button
                type="submit"
                className="h-12 bg-background px-6 text-[14.5px] font-medium text-foreground transition-opacity hover:opacity-90"
              >
                Notify Me
              </button>
            </form>
          )}
          <p className="text-[13px] text-background/50">Email updates are launching soon. No spam, unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  )
}
