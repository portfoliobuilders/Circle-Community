import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

import { Container } from "@/components/site/container"
import { listBrandOpportunity, listPointTotals, listProfileCards } from "@/lib/data/marketplace"
import { pageMetadata } from "@/lib/seo"
import { NumberTicker } from "@/components/ui-motion/number-ticker"
import { Trophy, Medal, ShieldCheck } from "lucide-react"

export const metadata: Metadata = pageMetadata(
  "Leaderboard",
  "Monthly creator and brand rankings based on verified collab completions and active campaign briefs.",
  "/leaderboard",
)

export const instant = false

export default function LeaderboardPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* 1. Header */}
      <div className="border-b border-border pb-8">
        <p className="text-small tracking-[0.18em] text-silver uppercase font-mono">Rankings // 08</p>
        <h1 className="font-display mt-3 text-display-sm font-medium tracking-tight uppercase text-white">
          Monthly community leaderboard
        </h1>
        <p className="mt-3 max-w-2xl text-lead text-silver">
          Creator rankings reflect points from completed collabs, clipping milestones, and approved challenges. Brands rank by verified briefs.
        </p>
      </div>

      {/* 2. Leaderboard Feed */}
      <div className="mt-12">
        <Suspense fallback={<LeaderboardLoadingSkeleton />}>
          <Boards />
        </Suspense>
      </div>

      {/* 3. Policy Note */}
      <section className="mt-16 rounded-2xl border border-border bg-surface/40 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <ShieldCheck className="size-5 text-lime shrink-0 mt-0.5" />
          <div className="text-xs text-silver leading-relaxed">
            <span className="font-semibold text-white">Verification Standard: </span>
            Leaderboard standings calculate strictly from completed milestone escrow disbursements and audited view snapshots. Likes, followers, or profile visits carry zero ranking weight. Points have no monetary cash value.
          </div>
        </div>
      </section>
    </Container>
  )
}

async function Boards() {
  const [points, brands, cards] = await Promise.all([
    listPointTotals(),
    listBrandOpportunity(),
    listProfileCards(),
  ])
  const names = new Map(cards.rows.map((row) => [row.id, row.display_name]))

  const top3Creators = points.rows.slice(0, 3)

  return (
    <div className="space-y-16">
      {/* Top 3 Podium Cards (if creators exist) */}
      {top3Creators.length > 0 && (
        <section>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime block mb-4">
            Podium Leaders
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            {/* Rank 2 */}
            {top3Creators[1] && (
              <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between order-2 md:order-1 h-56">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-silver">Rank #2</span>
                    <Medal className="size-5 text-silver" />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-medium text-white truncate">
                    <Link href={`/directory/${top3Creators[1].profile_id}`} className="hover:text-lime transition-colors">
                      {names.get(top3Creators[1].profile_id) ?? "Member"}
                    </Link>
                  </h3>
                </div>
                <div className="pt-4 border-t border-border flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold text-white">
                    <NumberTicker value={top3Creators[1].points} />
                  </span>
                  <span className="text-xs font-mono text-silver">pts</span>
                </div>
              </div>
            )}

            {/* Rank 1 (Gold / Lime Spotlight) */}
            {top3Creators[0] && (
              <div className="rounded-2xl border-2 border-lime/40 bg-card p-8 flex flex-col justify-between order-1 md:order-2 h-64 shadow-lg shadow-lime/5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-lime/10 border border-lime/30 px-3 py-0.5 text-xs font-mono font-bold text-lime uppercase">
                      Champion #1
                    </span>
                    <Trophy className="size-6 text-lime" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-bold text-white truncate">
                    <Link href={`/directory/${top3Creators[0].profile_id}`} className="hover:text-lime transition-colors">
                      {names.get(top3Creators[0].profile_id) ?? "Member"}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs text-silver font-mono">Monthly Community Lead</p>
                </div>
                <div className="pt-4 border-t border-border flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-lime">
                    <NumberTicker value={top3Creators[0].points} />
                  </span>
                  <span className="text-xs font-mono text-silver">pts</span>
                </div>
              </div>
            )}

            {/* Rank 3 */}
            {top3Creators[2] && (
              <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between order-3 h-52">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-silver">Rank #3</span>
                    <Medal className="size-5 text-amber-600/80" />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-medium text-white truncate">
                    <Link href={`/directory/${top3Creators[2].profile_id}`} className="hover:text-lime transition-colors">
                      {names.get(top3Creators[2].profile_id) ?? "Member"}
                    </Link>
                  </h3>
                </div>
                <div className="pt-4 border-t border-border flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold text-white">
                    <NumberTicker value={top3Creators[2].points} />
                  </span>
                  <span className="text-xs font-mono text-silver">pts</span>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Two Column Tables: Creators vs Brands */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Creators Table */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-medium text-white uppercase">
              Top Creators
            </h2>
            <span className="text-xs font-mono text-silver">By verified points</span>
          </div>

          {points.error ? <p className="text-xs text-silver">{points.error}</p> : null}
          {!points.error && points.rows.length === 0 ? (
            <p className="text-xs text-silver py-6 text-center">No points awarded yet this cycle.</p>
          ) : null}

          <ol className="divide-y divide-border">
            {points.rows.map((row, index) => (
              <li key={row.profile_id} className="flex items-center justify-between py-3.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-silver w-6">
                    #{index + 1}
                  </span>
                  <Link
                    href={`/directory/${row.profile_id}`}
                    className="font-medium text-sm text-white hover:text-lime transition-colors truncate max-w-[200px]"
                  >
                    {names.get(row.profile_id) ?? "Member"}
                  </Link>
                </div>
                <div className="flex items-baseline gap-1 font-mono text-xs">
                  <span className="font-semibold text-lime">{row.points.toLocaleString("en-IN")}</span>
                  <span className="text-silver">pts</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Brands Table */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-medium text-white uppercase">
              Active Brands
            </h2>
            <span className="text-xs font-mono text-silver">By published briefs</span>
          </div>

          {brands.error ? <p className="text-xs text-silver">{brands.error}</p> : null}
          {!brands.error && brands.rows.length === 0 ? (
            <p className="text-xs text-silver py-6 text-center">No collabs posted yet this cycle.</p>
          ) : null}

          <ol className="divide-y divide-border">
            {brands.rows.map((row, index) => (
              <li key={row.brand_id} className="flex items-center justify-between py-3.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-silver w-6">
                    #{index + 1}
                  </span>
                  <Link
                    href={`/directory/${row.brand_id}`}
                    className="font-medium text-sm text-white hover:text-lime transition-colors truncate max-w-[200px]"
                  >
                    {names.get(row.brand_id) ?? "Brand"}
                  </Link>
                </div>
                <div className="flex items-baseline gap-1 font-mono text-xs">
                  <span className="font-semibold text-white">{row.collabs}</span>
                  <span className="text-silver">{row.collabs === 1 ? "collab" : "collabs"}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

function LeaderboardLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
      <div className="h-64 rounded-2xl border border-border bg-card" />
      <div className="h-64 rounded-2xl border border-border bg-card" />
    </div>
  )
}
