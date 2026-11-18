import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

import { Container } from "@/components/site/container"
import { listPointTotals, listProfileCards } from "@/lib/data/marketplace"
import { pageMetadata } from "@/lib/seo"
import { BentoGrid, BentoCard } from "@/components/ui-motion/bento-grid"
import { MagneticButton } from "@/components/ui-motion/magnetic-button"
import { ShieldCheck, Check } from "lucide-react"

export const metadata: Metadata = pageMetadata(
  "Recognition",
  "Points come only from completed collabs, clipping milestones, attended events, and admin-approved tasks.",
  "/recognition",
)

export const instant = false

const pointRules = [
  {
    title: "Completed Collabs",
    points: "+500 Points",
    description: "Awarded automatically upon milestone delivery approval and escrow release.",
    tag: "Milestone",
  },
  {
    title: "Clipping Verification",
    points: "+250 Points",
    description: "Awarded on Day 7 view snapshot lock for verified vertical shorts.",
    tag: "Performance",
  },
  {
    title: "Workshop Attendance",
    points: "+100 Points",
    description: "Awarded to members attending live virtual masterclasses and meetups.",
    tag: "Community",
  },
]

export default function RecognitionPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* 1. Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-8">
        <div>
          <p className="text-small tracking-[0.18em] text-silver uppercase font-mono">Ecosystem // 06</p>
          <h1 className="font-display mt-3 text-display-sm font-medium tracking-tight uppercase text-white">
            Points & Badges
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-silver">
            Points come strictly from completed collabs, clipping milestones, and attended workshops. Logins and likes do not count. Points have no cash value.
          </p>
        </div>
        <div>
          <MagneticButton href="/leaderboard" variant="primary">
            View leaderboard
          </MagneticButton>
        </div>
      </div>

      {/* 2. Verifiable Rules Bento */}
      <section className="mt-16">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
            Verification Rules
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white uppercase">
            How Points Accrue
          </h2>
          <p className="mt-2 text-sm text-silver">
            Audited system actions only. Zero points are generated through automated activity or social metrics.
          </p>
        </div>

        <BentoGrid className="grid-cols-1 md:grid-cols-3">
          {pointRules.map((rule) => (
            <BentoCard key={rule.title} spanCol="col-span-1" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-lime">{rule.points}</span>
                  <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-mono text-silver uppercase">
                    {rule.tag}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-lg font-medium text-white uppercase">
                  {rule.title}
                </h3>
                <p className="mt-2 text-xs text-silver leading-relaxed">
                  {rule.description}
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-border flex items-center gap-1.5 text-[11px] font-mono text-silver">
                <Check className="size-3 text-lime" />
                <span>Audited on database lock</span>
              </div>
            </BentoCard>
          ))}
        </BentoGrid>
      </section>

      {/* 3. Points Standings Roster */}
      <section className="mt-20 border-t border-border pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
              Member Standings
            </span>
            <h2 className="font-display mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white uppercase">
              Current Point Totals
            </h2>
          </div>
          <Link
            href="/leaderboard"
            className="text-xs font-mono text-lime hover:underline inline-flex items-center gap-1 font-medium"
          >
            <span>Full monthly leaderboard ranking →</span>
          </Link>
        </div>

        <Suspense fallback={<PointsLoadingSkeleton />}>
          <PointList />
        </Suspense>
      </section>

      {/* 4. Zero Cash Value Disclaimer */}
      <section className="mt-16 rounded-2xl border border-border bg-surface/50 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <ShieldCheck className="size-5 text-lime shrink-0 mt-0.5" />
          <div className="text-xs text-silver leading-relaxed">
            <span className="font-semibold text-white">Zero Cash Value Policy: </span>
            CIRCLE points represent community contributions and verified activity milestones only. Points cannot be redeemed for fiat currency, transferred between accounts, or exchanged for cash balances. Monthly rankings determine badge eligibility and feature placement.
          </div>
        </div>
      </section>
    </Container>
  )
}

async function PointList() {
  const [{ rows, error }, cards] = await Promise.all([listPointTotals(), listProfileCards()])
  const names = new Map(cards.rows.map((row) => [row.id, row.display_name]))

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center text-silver">
        <p>{error}</p>
      </div>
    )
  }

  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 text-center">
        <p className="text-sm text-silver">
          No points awarded yet this cycle. Points disburse upon collab milestone approvals and clipping audits.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <ul className="divide-y divide-border">
        {rows.slice(0, 10).map((row, index) => (
          <li key={row.profile_id} className="flex items-center justify-between px-6 py-4 hover:bg-surface/40 transition-colors">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-silver w-6">
                #{index + 1}
              </span>
              <span className="font-medium text-white text-sm">
                {names.get(row.profile_id) ?? "Community Member"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-semibold text-lime">
                {row.points.toLocaleString("en-IN")}
              </span>
              <span className="text-[11px] font-mono text-silver">pts</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PointsLoadingSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 animate-pulse space-y-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="h-10 rounded-lg bg-surface" />
      ))}
    </div>
  )
}
