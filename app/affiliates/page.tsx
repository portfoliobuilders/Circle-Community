import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ExternalLink, Tag, Info, ArrowUpRight } from "lucide-react";

import { AffiliateForm } from "@/components/affiliates/affiliate-form";
import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { MagneticButton } from "@/components/ui-motion/magnetic-button";
import { listAffiliates, listProfileCards } from "@/lib/data/marketplace";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Affiliate offers",
  "Verified brand affiliate products with transparent commission terms. Review scopes, tracking links, and ASCI compliance requirements.",
  "/affiliates",
);

export default function AffiliatesPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* Editorial Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <StatementLine
            indexLabel="AFFILIATE OPPORTUNITIES //"
            statement="Verified brand affiliate programs with visible commission terms."
            highlightWord="commission"
            subline="Review tracking links, commission rules, and mandatory ASCI disclosure requirements."
          />
        </div>
        <div className="shrink-0">
          <MagneticButton href="#submit-offer">
            Submit affiliate offer
          </MagneticButton>
        </div>
      </div>

      {/* Compliance Notice Banner */}
      <div className="mt-10 rounded-2xl border border-border bg-surface p-5 text-xs text-silver leading-relaxed sm:text-sm">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 size-4 shrink-0 text-lime" />
          <div>
            <strong className="text-white">ASCI Compliance Requirement:</strong> All affiliate promotions on YouTube, Instagram, or blogs must explicitly carry the <code className="font-mono text-lime">#ad</code> or <code className="font-mono text-lime">#affiliate</code> disclosure tag. Commission terms are set and settled directly by the listing brand.
          </div>
        </div>
      </div>

      {/* Live Offers Section */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-lime">Live Marketplace</p>
            <h2 className="font-display mt-1 text-2xl font-bold uppercase text-white sm:text-3xl">
              Active affiliate offers
            </h2>
          </div>
          <Link
            href="/directory?fit=affiliate"
            className="text-xs font-mono text-lime hover:underline inline-flex items-center gap-1"
          >
            <span>Filter affiliate creators in directory</span>
            <ArrowUpRight className="size-3" />
          </Link>
        </div>

        <Suspense fallback={<p className="mt-8 font-mono text-sm text-silver">Loading offers...</p>}>
          <OfferList />
        </Suspense>
      </section>

      {/* Submit Offer Section */}
      <section id="submit-offer" className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-10 scroll-mt-24">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider text-lime">Brand Portal</p>
          <h2 className="font-display mt-2 text-2xl font-bold uppercase text-white sm:text-3xl">
            List an affiliate offer
          </h2>
          <p className="mt-2 text-sm text-silver leading-relaxed">
            Brand accounts only. Specify product description, conversion commission percentage, and verified tracking URLs.
          </p>
        </div>
        <div className="mt-8">
          <AffiliateForm />
        </div>
      </section>
    </Container>
  );
}

async function OfferList() {
  const [{ rows, error }, cards] = await Promise.all([listAffiliates(), listProfileCards()]);
  const names = new Map(cards.rows.map((row) => [row.id, row.display_name]));

  if (error) {
    return <p className="mt-8 text-sm text-silver">{error}</p>;
  }

  if (rows.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface/50 p-8 text-center sm:p-12">
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-border bg-surface text-silver">
          <Tag className="size-5" />
        </div>
        <h3 className="font-display mt-4 text-lg font-bold text-white uppercase">
          No affiliate offers listed yet
        </h3>
        <p className="mx-auto mt-2 max-w-md text-xs text-silver">
          Brands publish affiliate campaigns here. Verified creators can also pitch customized collab packages directly through the directory.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <a
            href="#submit-offer"
            className="inline-flex min-h-11 items-center rounded-full bg-lime px-5 text-xs font-bold text-bg uppercase"
          >
            List an offer
          </a>
          <Link
            href="/collabs"
            className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-5 text-xs font-medium text-silver hover:text-white"
          >
            Browse collabs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2">
      {rows.map((row) => (
        <div key={row.id} className="rounded-2xl border border-border bg-surface p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-lime">Affiliate Offer</span>
              <span className="text-xs font-mono text-silver">{names.get(row.brand_id) ?? "Verified Brand"}</span>
            </div>
            <h3 className="font-display mt-3 text-lg font-bold text-white uppercase">{row.title}</h3>
            <p className="mt-2 text-xs text-silver whitespace-pre-wrap leading-relaxed">{row.summary}</p>
            <div className="mt-4 rounded-xl border border-border/70 bg-surface-raised p-3 text-xs text-silver">
              <strong className="text-white font-mono">Terms:</strong> {row.terms}
            </div>
          </div>
          {row.destination_url.startsWith("https://") ? (
            <div className="mt-6 border-t border-border pt-4">
              <a
                href={row.destination_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-lime hover:underline"
              >
                <span>Open offer tracking link</span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
