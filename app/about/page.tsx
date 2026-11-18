import type { Metadata } from "next";
import Link from "next/link";
import { Building2, ShieldCheck, Sparkles, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { PhotoSlot } from "@/components/visual/photo-slot";
import { BentoGrid, BentoCard } from "@/components/ui-motion/bento-grid";
import { MagneticButton } from "@/components/ui-motion/magnetic-button";
import { pageMetadata } from "@/lib/seo";
import { site, values } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "About",
  "CIRCLE is a free community run by Portfolix Enterprise Pvt Ltd in Kochi, connecting creators, service providers, and brands.",
  "/about",
);

export default function AboutPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* Editorial Header */}
      <div className="max-w-4xl">
        <StatementLine
          indexLabel="ABOUT CIRCLE //"
          statement="Connecting creators, clippers, and brands with transparent terms and zero membership paywalls."
          highlightWord="zero"
          subline="Operated by Portfolix Enterprise Pvt Ltd in Kochi, Kerala."
        />
      </div>

      {/* Operator Card */}
      <section className="mt-12 rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-lime uppercase">
              <Building2 className="size-4" />
              <span>Verified Operator</span>
            </div>
            <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
              Portfolix Enterprise Pvt Ltd
            </h2>
            <p className="mt-4 text-base text-silver leading-relaxed">
              CIRCLE is developed and operated by Portfolix Enterprise Pvt Ltd, an incorporated technology and creative operations studio based in Kochi. We operate the platform at{" "}
              <span className="font-mono text-white">{site.domain}</span> to provide creators and brands with verified identity, structured briefs, and clear escrow settlement.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-silver font-mono">
              <span className="rounded-md border border-border bg-surface-raised px-3 py-1">HQ: Kochi, Kerala</span>
              <span className="rounded-md border border-border bg-surface-raised px-3 py-1">Reg: India</span>
              <span className="rounded-md border border-border bg-surface-raised px-3 py-1">Contact: {site.email}</span>
            </div>
          </div>
          <div className="shrink-0 rounded-xl border border-border/70 bg-surface-raised p-5 lg:w-72">
            <p className="text-xs font-mono uppercase tracking-wider text-silver">Statutory Governance</p>
            <p className="mt-2 text-sm text-silver">
              Compliant with IT Rules 2021, ASCI advertising guidelines, and the Digital Personal Data Protection Act, 2023.
            </p>
            <Link
              href="/legal/terms"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-lime hover:underline"
            >
              <span>View legal terms</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Core Values Bento Grid */}
      <section className="mt-16">
        <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-silver uppercase">
          <Sparkles className="size-4 text-lime" />
          <span>Operating Principles</span>
        </div>
        <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
          Core values
        </h2>
        <BentoGrid className="mt-8 grid-cols-1 md:grid-cols-3">
          {values.map((value, i) => (
            <BentoCard key={value.title} spanCol="col-span-1" className="p-6">
              <span className="font-mono text-xs text-lime">0{i + 1} {"//"}</span>
              <h3 className="font-display mt-2 text-lg font-bold text-white uppercase">
                {value.title}
              </h3>
              <p className="mt-3 text-sm text-silver leading-relaxed">
                {value.body}
              </p>
            </BentoCard>
          ))}
        </BentoGrid>
      </section>

      {/* Transparent Fee Model Section */}
      <section className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-lime uppercase">
          <ShieldCheck className="size-4" />
          <span>Economics & Governance</span>
        </div>
        <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
          Free membership · Transparent fees
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-border/80 bg-surface-raised p-5">
            <p className="text-xs font-mono uppercase tracking-wider text-lime">Community</p>
            <p className="font-display mt-2 text-xl font-bold text-white">100% Free</p>
            <p className="mt-2 text-xs text-silver">Joining, creating verified profiles, browsing briefs, and community events.</p>
          </div>
          <div className="rounded-xl border border-border/80 bg-surface-raised p-5">
            <p className="text-xs font-mono uppercase tracking-wider text-lime">Collabs</p>
            <p className="font-display mt-2 text-xl font-bold text-white">10% Platform Fee</p>
            <p className="mt-2 text-xs text-silver">Deducted from completed brand payout disbursements to verify deliverables and manage escrow.</p>
          </div>
          <div className="rounded-xl border border-border/80 bg-surface-raised p-5">
            <p className="text-xs font-mono uppercase tracking-wider text-lime">Video Clipping</p>
            <p className="font-display mt-2 text-xl font-bold text-white">10% Performance Fee</p>
            <p className="mt-2 text-xs text-silver">10% on clipper earnings + 10% campaign service fee for tracking retention metrics and milestone payouts.</p>
          </div>
        </div>
      </section>

      {/* Community Visual Slot */}
      <section className="mt-16">
        <PhotoSlot
          label="[PHOTO: Creator Gathering & Masterclass, Kochi]"
          caption="Verified creators, clippers, and brand leaders at an in-person CIRCLE community session in Kochi."
          aspectRatio="wide"
        />
      </section>

      {/* Primary Action Section */}
      <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase text-white sm:text-3xl">
            Join the community
          </h2>
          <p className="mt-2 max-w-xl text-sm text-silver">
            Create your profile, showcase your services, and connect with verified creators and brands across India.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton href="/directory">
            Explore the community
          </MagneticButton>
          <Link
            href="/membership"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-6 text-sm font-medium text-silver hover:border-silver/40 hover:text-white transition-colors"
          >
            Membership terms
          </Link>
        </div>
      </section>
    </Container>
  );
}
