import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Gift, ExternalLink } from "lucide-react";

import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { MagneticButton } from "@/components/ui-motion/magnetic-button";
import { listGiveaways, listProfileCards } from "@/lib/data/marketplace";
import { formatKolkata } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Community giveaways",
  "Discover creator and brand giveaways. Enter directly on the host's official social post. Free to list and open to the CIRCLE community.",
  "/giveaways",
);

export default function GiveawaysPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* Editorial Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <StatementLine
            indexLabel="COMMUNITY GIVEAWAYS //"
            statement="Creator and brand giveaways entered directly on verified social posts."
            highlightWord="verified"
            subline="Free to list for verified members. CIRCLE does not hold prize funds or operate lucky draws."
          />
        </div>
        <div className="shrink-0">
          <MagneticButton href="/giveaways/new">
            List a giveaway
          </MagneticButton>
        </div>
      </div>

      {/* Giveaway Rules Bento Grid */}
      <section className="mt-12">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface p-5">
            <span className="text-xs font-mono uppercase text-lime">Rule 01 //</span>
            <h3 className="font-display mt-2 text-base font-bold uppercase text-white">Direct Social Entry</h3>
            <p className="mt-1.5 text-xs text-silver leading-relaxed">
              You participate directly on the host&apos;s live YouTube video or Instagram post.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5">
            <span className="text-xs font-mono uppercase text-lime">Rule 02 //</span>
            <h3 className="font-display mt-2 text-base font-bold uppercase text-white">Zero Passwords or Fees</h3>
            <p className="mt-1.5 text-xs text-silver leading-relaxed">
              Never pay an entry fee or provide account passwords. CIRCLE never asks for login credentials.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5">
            <span className="text-xs font-mono uppercase text-lime">Rule 03 //</span>
            <h3 className="font-display mt-2 text-base font-bold uppercase text-white">Transparent Terms</h3>
            <p className="mt-1.5 text-xs text-silver leading-relaxed">
              Hosts must clearly declare prize value, shipping coverage, and exact draw dates on their posts.
            </p>
          </div>
        </div>
      </section>

      {/* Live Giveaways Feed */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-lime">Active Opportunities</p>
            <h2 className="font-display mt-1 text-2xl font-bold uppercase text-white sm:text-3xl">
              Live community giveaways
            </h2>
          </div>
        </div>

        <Suspense fallback={<GiveawaySkeleton />}>
          <GiveawayList />
        </Suspense>
      </section>

      {/* List a Giveaway Section */}
      <section className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-bold uppercase text-white sm:text-2xl">
              Host a giveaway for the community?
            </h2>
            <p className="mt-2 text-sm text-silver leading-relaxed">
              Distribute gear, software licenses, or creator merchandise to emerging creators, clippers, and editors across India.
            </p>
          </div>
          <MagneticButton href="/giveaways/new">
            List your giveaway
          </MagneticButton>
        </div>
      </section>
    </Container>
  );
}

async function GiveawayList() {
  const [{ rows, error }, cardsResult] = await Promise.all([listGiveaways(), listProfileCards()]);
  const profileMap = new Map(cardsResult.rows.map((row) => [row.id, row]));

  if (error) {
    return <p className="mt-10 font-mono text-sm text-silver">{error}</p>;
  }

  if (rows.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface/50 p-8 text-center sm:p-12">
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-border bg-surface text-lime">
          <Gift className="size-6" />
        </div>
        <h3 className="font-display mt-4 text-lg font-bold text-white uppercase">
          No active giveaways listed yet
        </h3>
        <p className="mx-auto mt-2 max-w-md text-xs text-silver leading-relaxed">
          Be the first creator or brand to list a community giveaway, or subscribe below to receive alerts when new gear drops.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/giveaways/new"
            className="inline-flex min-h-11 items-center rounded-full bg-lime px-5 text-xs font-bold text-bg uppercase"
          >
            List a giveaway
          </Link>
          <Link
            href="/collabs"
            className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-5 text-xs font-medium text-silver hover:text-white"
          >
            Browse collabs
          </Link>
        </div>

        <div className="mx-auto mt-10 max-w-md border-t border-border pt-8 text-left">
          <p className="text-xs font-mono uppercase tracking-wider text-silver">Get giveaway alerts</p>
          <div className="mt-3">
            <NewsletterForm source="giveaways_page" tone="lime" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map((row) => {
        const host = profileMap.get(row.owner_id);
        const isVerified = host?.follower_status === "verified";
        const hasValidUrl = row.social_url.startsWith("https://");

        return (
          <article
            key={row.id}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-lime/40"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-xs font-semibold text-lime">
                  Prize: {row.prize}
                </span>
                {row.ends_at ? (
                  <span className="font-mono text-xs text-silver">
                    Ends {formatKolkata(row.ends_at)}
                  </span>
                ) : (
                  <span className="font-mono text-xs text-silver">Ongoing</span>
                )}
              </div>

              <h3 className="font-display mt-4 text-base font-bold uppercase text-white group-hover:text-lime transition-colors">
                <Link href={`/giveaways/${row.id}`} className="focus:outline-none focus:underline">
                  {row.title}
                </Link>
              </h3>

              <p className="mt-2 line-clamp-3 text-xs text-silver whitespace-pre-wrap leading-relaxed">
                {row.summary}
              </p>
            </div>

            <div className="mt-6 border-t border-border/70 pt-4">
              <div className="flex items-center justify-between text-xs text-silver font-mono">
                <span className="truncate">
                  Host: <strong className="text-white">{host?.display_name ?? "Community Member"}</strong>
                  {isVerified ? <span className="ml-1 text-lime">✓</span> : null}
                </span>
                {host?.city ? <span className="shrink-0">{host.city}</span> : null}
              </div>

              <div className="mt-4 flex items-center gap-3">
                {hasValidUrl ? (
                  <a
                    href={row.social_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-lime px-4 text-xs font-bold text-bg uppercase hover:opacity-95"
                  >
                    <span>Enter on post</span>
                    <ExternalLink className="ml-1.5 size-3.5" />
                  </a>
                ) : null}
                <Link
                  href={`/giveaways/${row.id}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-4 text-xs font-medium text-silver hover:text-white"
                >
                  Details
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function GiveawaySkeleton() {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="animate-pulse rounded-2xl border border-border bg-surface p-6">
          <div className="flex justify-between">
            <div className="h-6 w-24 rounded-full bg-border" />
            <div className="h-4 w-16 rounded bg-border" />
          </div>
          <div className="mt-4 h-6 w-3/4 rounded bg-border" />
          <div className="mt-3 space-y-2">
            <div className="h-4 w-full rounded bg-border" />
            <div className="h-4 w-5/6 rounded bg-border" />
          </div>
          <div className="mt-8 flex gap-3">
            <div className="h-11 flex-1 rounded-full bg-border" />
            <div className="h-11 w-20 rounded-full bg-border" />
          </div>
        </div>
      ))}
    </div>
  );
}
