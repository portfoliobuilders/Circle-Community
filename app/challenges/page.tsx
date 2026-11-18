import type { Metadata } from "next"
import { Suspense } from "react"

import { Container } from "@/components/site/container"
import { listChallenges, type ChallengeRow } from "@/lib/data/marketplace"
import { pageMetadata } from "@/lib/seo"
import { MagneticButton } from "@/components/ui-motion/magnetic-button"
import { Trophy, ArrowRight } from "lucide-react"

export const metadata: Metadata = pageMetadata(
  "Challenges",
  "Complete creative tasks and collab milestones to earn verified CIRCLE points and leaderboard badges.",
  "/challenges",
)

export const instant = false

const audienceLabel: Record<string, string> = {
  creator: "Creators Only",
  brand: "Brands Only",
  anyone: "Open to All",
}

export default function ChallengesPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* 1. Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-8">
        <div>
          <p className="text-small tracking-[0.18em] text-silver uppercase font-mono">Challenges // 07</p>
          <h1 className="font-display mt-3 text-display-sm font-medium tracking-tight uppercase text-white">
            Community challenges
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-silver">
            Complete verified creative tasks and milestone briefs. Points are credited upon moderation review and determine monthly rankings.
          </p>
        </div>
        <div>
          <MagneticButton href="/leaderboard" variant="primary">
            View leaderboard
          </MagneticButton>
        </div>
      </div>

      {/* 2. Active Challenges Grid */}
      <div className="mt-12">
        <Suspense fallback={<ChallengesLoadingSkeleton />}>
          <ChallengeList />
        </Suspense>
      </div>
    </Container>
  )
}

async function ChallengeList() {
  const { rows, error } = await listChallenges()

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center text-silver">
        <p>{error}</p>
      </div>
    )
  }

  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 sm:p-14 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-surface border border-border text-lime">
          <Trophy className="size-6" />
        </div>
        <h3 className="font-display mt-4 text-xl font-medium text-white uppercase">
          New Challenges Coming Soon
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-silver max-w-md mx-auto leading-relaxed">
          Monthly challenges open on the 1st of each month. Check back soon for new briefs, editing contests, and bonus point bounties.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {rows.map((row: ChallengeRow) => (
        <div
          key={row.id}
          className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 transition-colors hover:border-silver"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-lime/30 bg-lime/10 px-2.5 py-0.5 text-xs font-mono font-medium text-lime">
                {audienceLabel[row.audience] || row.audience}
              </span>
              <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-mono text-silver">
                Active Bounty
              </span>
            </div>

            <h2 className="font-display mt-4 text-xl sm:text-2xl font-medium tracking-tight text-white group-hover:text-lime transition-colors">
              {row.title}
            </h2>

            <p className="mt-3 text-xs sm:text-sm text-silver whitespace-pre-wrap leading-relaxed">
              {row.summary}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs font-mono">
            <span className="text-silver">Moderation review required</span>
            <span className="text-lime font-medium group-hover:underline inline-flex items-center gap-1">
              <span>Submit entry</span>
              <ArrowRight className="size-3" />
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function ChallengesLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-56 rounded-2xl border border-border bg-card animate-pulse" />
      ))}
    </div>
  )
}
