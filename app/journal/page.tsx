import type { Metadata } from "next"
import Link from "next/link"

import { Container } from "@/components/site/container"
import { posts, type Post, postKinds } from "@/lib/content/posts"
import { pageMetadata } from "@/lib/seo"
import { BentoGrid, BentoCard } from "@/components/ui-motion/bento-grid"
import { NewsletterForm } from "@/components/forms/newsletter-form"
import { BookOpen, FileText, Bell, RefreshCw, Clock, ArrowRight } from "lucide-react"

export const metadata: Metadata = pageMetadata(
  "Journal",
  "CIRCLE guides, blog posts, product news, and the update log. Written by CIRCLE.",
  "/journal",
)

const shelves = [
  {
    href: "/guides",
    title: "Guides",
    body: "Tactical notes on brief creation, rates, giveaways, and ASCI disclosure.",
    tag: "Reference",
    icon: BookOpen,
  },
  {
    href: "/blog",
    title: "Blog",
    body: "Operational essays on collab formats, pricing tiers, and escrow mechanics.",
    tag: "Analysis",
    icon: FileText,
  },
  {
    href: "/news",
    title: "News",
    body: "Official announcements on verified milestones and feature releases.",
    tag: "Announcements",
    icon: Bell,
  },
  {
    href: "/updates",
    title: "Updates",
    body: "Chronological production changelog with zero marketing fluff.",
    tag: "Changelog",
    icon: RefreshCw,
  },
] as const

export default function JournalPage() {
  const latestPosts = [...posts].reverse().slice(0, 6)
  const [leadStory, ...secondaryStories] = latestPosts

  return (
    <Container className="py-16 sm:py-24">
      {/* 1. Header */}
      <div className="border-b border-border pb-8">
        <p className="text-small tracking-[0.18em] text-silver uppercase font-mono">Editorial // 05</p>
        <h1 className="font-display mt-3 text-display-sm font-medium tracking-tight uppercase text-white">
          Guides, blog, news, and updates
        </h1>
        <p className="mt-3 max-w-2xl text-lead text-silver">
          Authentic commentary, technical guides, product announcements, and platform release notes.
        </p>
      </div>

      {/* 2. Four Shelves Bento Grid */}
      <section className="mt-12">
        <BentoGrid className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {shelves.map((shelf) => {
            const Icon = shelf.icon
            return (
              <BentoCard key={shelf.href} spanCol="col-span-1" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-lime">
                      <Icon className="size-4" />
                    </div>
                    <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-mono text-silver uppercase">
                      {shelf.tag}
                    </span>
                  </div>
                  <h2 className="font-display mt-4 text-xl font-medium text-white uppercase">
                    {shelf.title}
                  </h2>
                  <p className="mt-2 text-xs text-silver leading-relaxed">
                    {shelf.body}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-border">
                  <Link
                    href={shelf.href}
                    className="text-xs font-mono font-medium text-lime hover:underline inline-flex items-center gap-1"
                  >
                    <span>Browse shelf</span>
                    <ArrowRight className="size-3" />
                  </Link>
                </div>
              </BentoCard>
            )
          })}
        </BentoGrid>
      </section>

      {/* 3. Featured Lead Story */}
      {leadStory && (
        <section className="mt-16">
          <Link
            href={`${postKinds[leadStory.kind]?.href || `/${leadStory.kind}`}/${leadStory.slug}`}
            className="group block rounded-2xl border border-border bg-card p-6 sm:p-10 transition-colors hover:border-silver focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-lime/30 bg-lime/10 px-3 py-0.5 text-xs font-mono font-medium text-lime uppercase">
                  Featured Story
                </span>
                <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-mono text-silver uppercase">
                  {postKinds[leadStory.kind]?.label || leadStory.kind}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-silver">
                <Clock className="size-3.5" />
                <span>4 min read · {leadStory.published}</span>
              </div>
            </div>

            <h2 className="font-display mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-white group-hover:text-lime transition-colors">
              {leadStory.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm sm:text-base text-silver leading-relaxed">
              {leadStory.summary}
            </p>

            <div className="mt-6 pt-4 border-t border-border flex items-center text-xs font-mono font-medium text-lime">
              <span>Read article</span>
              <ArrowRight className="size-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </section>
      )}

      {/* 4. Latest Articles Feed Grid */}
      <section className="mt-16">
        <h2 className="font-display text-xl font-medium text-white uppercase tracking-tight mb-6">
          Recent Articles & Notes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {secondaryStories.map((post: Post) => (
            <Link
              key={post.slug}
              href={`${postKinds[post.kind]?.href || `/${post.kind}`}/${post.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-silver focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-mono text-silver uppercase">
                    {postKinds[post.kind]?.label || post.kind}
                  </span>
                  <span className="text-[11px] font-mono text-silver">
                    {post.published.split(" ")[1]} {post.published.split(" ")[2]}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-medium text-white group-hover:text-lime transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-silver line-clamp-2 leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs font-mono text-silver">
                <span>3 min read</span>
                <span className="text-lime group-hover:underline inline-flex items-center gap-1 font-medium">
                  Read →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Newsletter Strip */}
      <section className="mt-20 rounded-2xl border border-border bg-surface p-8 sm:p-12">
        <div className="max-w-xl mx-auto text-center">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
            Direct Dispatch
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white uppercase">
            Receive New Releases & Guides
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-silver leading-relaxed">
            Delivered monthly to verified creators and brands. No promotional affiliate spam.
          </p>
          <div className="mt-6 max-w-md mx-auto">
            <NewsletterForm source="journal_page" tone="lime" />
          </div>
        </div>
      </section>
    </Container>
  )
}
