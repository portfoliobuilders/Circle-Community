import type { Metadata } from "next"
import Link from "next/link"

import { Container } from "@/components/site/container"
import { guides, type Guide } from "@/lib/content/guides"
import { pageMetadata } from "@/lib/seo"
import { Clock, ArrowRight } from "lucide-react"

export const metadata: Metadata = pageMetadata(
  "Guides",
  "Guides for creators and brands on finding people, reading a price, giveaways, affiliates, and ad disclosure.",
  "/guides",
)

const guideCategories: Record<string, string> = {
  "find-a-creator": "Marketplace",
  "read-a-price": "Commercial Rates",
  "giveaways": "Community",
  "affiliates": "Partnerships",
  "ad-disclosure": "ASCI Legal",
}

export default function GuidesPage() {
  const [featured, ...remainingGuides] = guides

  return (
    <Container className="py-16 sm:py-24">
      {/* 1. Header */}
      <div className="border-b border-border pb-8">
        <p className="text-small tracking-[0.18em] text-silver uppercase font-mono">Knowledge Base // 04</p>
        <h1 className="font-display mt-3 text-display-sm font-medium tracking-tight uppercase text-white">
          Guides for everyone
        </h1>
        <p className="mt-3 max-w-2xl text-lead text-silver">
          Practical documentation on collab brief creation, rate cards, giveaways, and ASCI ad disclosure compliance.
        </p>
      </div>

      {/* 2. Featured Essential Guide */}
      {featured && (
        <section className="mt-12">
          <Link
            href={`/guides/${featured.slug}`}
            className="group block rounded-2xl border border-border bg-card p-6 sm:p-10 transition-colors hover:border-silver focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-lime/30 bg-lime/10 px-3 py-0.5 text-xs font-mono font-medium text-lime">
                  Essential Guide
                </span>
                <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-mono text-silver">
                  {guideCategories[featured.slug] || "Guide"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-silver">
                <Clock className="size-3.5" />
                <span>3 min read · Updated {featured.updated}</span>
              </div>
            </div>

            <h2 className="font-display mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-white group-hover:text-lime transition-colors">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm sm:text-base text-silver leading-relaxed">
              {featured.summary}
            </p>

            <div className="mt-6 pt-4 border-t border-border flex items-center text-xs font-mono font-medium text-lime">
              <span>Read complete guide</span>
              <ArrowRight className="size-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </section>
      )}

      {/* 3. Indexed Guides Grid */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-medium text-white uppercase tracking-tight mb-6">
          Core Reference Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {remainingGuides.map((guide: Guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-silver focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-mono text-silver uppercase">
                    {guideCategories[guide.slug] || "Guide"}
                  </span>
                  <span className="text-[11px] font-mono text-silver">
                    {guide.updated.split(" ")[1]} {guide.updated.split(" ")[2]}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-medium text-white group-hover:text-lime transition-colors">
                  {guide.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-silver line-clamp-2 leading-relaxed">
                  {guide.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs font-mono text-silver">
                <span>3 min read</span>
                <span className="text-lime group-hover:underline inline-flex items-center gap-1 font-medium">
                  Read guide →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Cross-Links to Blog & Changelog */}
      <section className="mt-20 rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
              Editorial Shelf
            </span>
            <h3 className="font-display mt-2 text-xl font-medium tracking-tight text-white uppercase">
              Looking for Longer Essays or Product Updates?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-silver max-w-xl leading-relaxed">
              Longer operational notes are published on the <Link className="text-white underline hover:text-lime" href="/blog">Blog</Link>, product announcements on <Link className="text-white underline hover:text-lime" href="/news">News</Link>, and platform revisions in <Link className="text-white underline hover:text-lime" href="/updates">Updates</Link>.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/journal"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-card px-5 text-xs font-mono text-white hover:border-lime transition-colors"
            >
              Browse Journal
            </Link>
          </div>
        </div>
      </section>
    </Container>
  )
}
