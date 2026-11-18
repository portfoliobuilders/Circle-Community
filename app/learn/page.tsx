import type { Metadata } from "next"
import Link from "next/link"

import { Container } from "@/components/site/container"
import { pageMetadata } from "@/lib/seo"
import { learnSessions } from "@/lib/site"
import { BentoGrid, BentoCard } from "@/components/ui-motion/bento-grid"
import { MagneticButton } from "@/components/ui-motion/magnetic-button"
import { ArrowRight, Clock } from "lucide-react"

export const metadata: Metadata = pageMetadata(
  "Learn",
  "Free CIRCLE webinars and bootcamps on AI tools, earning from home, becoming a creator, and running collabs.",
  "/learn",
)

const tracks = [
  {
    number: "01",
    title: "AI & Workflow Tools",
    description: "Automated kinetic captioning, B-roll generators, and prompt workflows for high-volume editing.",
    tag: "Production",
  },
  {
    number: "02",
    title: "Video Clipping & Retention",
    description: "3-second hook architecture, vertical pacing, and Day 7 view snapshot verification mechanics.",
    tag: "Performance",
  },
  {
    number: "03",
    title: "Collab Pitching & Rates",
    description: "Commercial rate card formulation, deliverable scoping, and mandatory ASCI #ad disclosure tags.",
    tag: "Monetisation",
  },
  {
    number: "04",
    title: "Earning & Escrow Safety",
    description: "Milestone payment protection, contract terms, dispute prevention, and weekly bank UPI payouts.",
    tag: "Financials",
  },
]

export default function LearnPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* 1. Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-8">
        <div>
          <p className="text-small tracking-[0.18em] text-silver uppercase font-mono">Academy // 03</p>
          <h1 className="font-display mt-3 text-display-sm font-medium tracking-tight uppercase text-white">
            Free webinars and bootcamps
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-silver">
            Learning on CIRCLE is free. Practical tracks cover short-form video editing, creator rate cards, AI tools, and collab pitch workflows.
          </p>
        </div>
        <div>
          <MagneticButton href="/events" variant="primary">
            Join next webinar
          </MagneticButton>
        </div>
      </div>

      {/* 2. Core Curriculum Tracks Bento */}
      <section className="mt-16">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
            Curriculum Foundation
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white uppercase">
            Four Core Tracks
          </h2>
          <p className="mt-2 text-sm text-silver">
            Developed with professional creators and editors to teach practical commercial skills.
          </p>
        </div>

        <BentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {tracks.map((track) => (
            <BentoCard key={track.number} spanCol="col-span-1" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-lime">Track {track.number}</span>
                  <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-mono text-silver uppercase">
                    {track.tag}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-lg font-medium text-white uppercase">
                  {track.title}
                </h3>
                <p className="mt-2 text-xs text-silver leading-relaxed">
                  {track.description}
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-border flex items-center justify-between text-[11px] font-mono text-silver">
                <span>Free Enrollment</span>
                <span className="text-lime">100% Online</span>
              </div>
            </BentoCard>
          ))}
        </BentoGrid>
      </section>

      {/* 3. Upcoming Scheduled Sessions */}
      <section className="mt-20 border-t border-border pt-16">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
            Schedule & Enrollment
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white uppercase">
            Upcoming Community Sessions
          </h2>
          <p className="mt-2 text-sm text-silver">
            Live interactive workshops with Q&A. Sessions are recorded and shared with registered members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {learnSessions.map((session, idx) => (
            <div
              key={`${session.title}-${idx}`}
              className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between transition-colors hover:border-silver"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-mono text-silver uppercase">
                    {session.kind}
                  </span>
                  <span className="rounded-full border border-lime/30 bg-lime/10 px-2.5 py-0.5 text-xs font-mono font-medium text-lime">
                    Free Access
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl font-medium tracking-tight text-white uppercase">
                  {session.title.replace("[PLACEHOLDER] ", "")}
                </h3>
                <div className="mt-3 flex items-center gap-2 text-xs font-mono text-silver">
                  <Clock className="size-3.5 text-silver" />
                  <span>{session.when} · Live virtual classroom</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                <span className="text-xs text-silver font-mono">RSVP required</span>
                <Link
                  href="/events"
                  className="text-xs font-mono font-medium text-lime hover:underline inline-flex items-center gap-1"
                >
                  <span>Reserve seat</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Closing CTA */}
      <section className="mt-20 rounded-2xl border border-border bg-surface p-8 sm:p-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
              Next Masterclass
            </span>
            <h3 className="font-display mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white uppercase">
              Join the Next Community Workshop
            </h3>
            <p className="mt-2 text-sm text-silver leading-relaxed">
              Sessions run weekly. Gain practical knowledge on viral vertical edits, collab brief creation, and rate negotiation.
            </p>
          </div>
          <div>
            <MagneticButton href="/events" variant="primary">
              Join next webinar
            </MagneticButton>
          </div>
        </div>
      </section>
    </Container>
  )
}
