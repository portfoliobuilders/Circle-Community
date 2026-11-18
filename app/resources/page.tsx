import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Calculator, ShieldCheck, Scissors, Camera, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { BentoGrid, BentoCard } from "@/components/ui-motion/bento-grid";
import { MagneticButton } from "@/components/ui-motion/magnetic-button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Resources",
  "Downloadable brief templates, rate calculators, ASCI disclosure guides, and clipping frameworks for CIRCLE members.",
  "/resources",
);

const toolkits = [
  {
    icon: FileText,
    category: "Brief Templates",
    title: "Standardized Collab Outlines",
    summary: "Production-ready brief templates for Fixed Deliverables, Open Bids, and Barter agreements with milestone definitions.",
    items: ["Fixed Deliverable Brief (.md / .pdf)", "Barter Agreement Checklist", "Deliverable Sign-off Sheet"],
    actionUrl: "/guides/how-to-pitch-collabs",
    actionLabel: "Read pitch guide",
  },
  {
    icon: Calculator,
    category: "Commercial Benchmarks",
    title: "Creator Rate Reference Tiers",
    summary: "Marketplace reference pricing benchmarks across Indian creator categories, usage rights terms, and revision limits.",
    items: ["Nano (1K–10K) Pricing Benchmarks", "Micro (10K–100K) Fee Structures", "Commercial Usage Rights Multipliers"],
    actionUrl: "/guides/rate-benchmarks-2026",
    actionLabel: "View rate guide",
  },
  {
    icon: ShieldCheck,
    category: "Regulatory Compliance",
    title: "ASCI Disclosure Framework",
    summary: "Mandatory compliance checklists for #ad and #collab tags on YouTube Shorts, Instagram Reels, and podcasts under Indian consumer law.",
    items: ["Video Overlay Visibility Specs", "Audio Disclosure Script Templates", "Affiliate Tagging Rules"],
    actionUrl: "/guidelines",
    actionLabel: "Read guidelines",
  },
  {
    icon: Scissors,
    category: "Short-Form Production",
    title: "Clipping & Retention Playbook",
    summary: "Structural pacing templates, 3-second hook frameworks, and caption typography standards optimized for algorithmic retention.",
    items: ["Hook Pacing Checklist", "Dynamic Caption Style Preset", "View Milestone Verification Guide"],
    actionUrl: "/clipping",
    actionLabel: "Explore clipping",
  },
  {
    icon: Camera,
    category: "Facilities & Gear",
    title: "Production Space Checklist",
    summary: "Acoustic isolation benchmarks, 3-point lighting setups, and member partner discount directories in Kochi, Bengaluru, and Mumbai.",
    items: ["Sound Floor Room Treatment Guide", "Creator Rental Checklist", "Partner Studio Directory"],
    actionUrl: "/partners",
    actionLabel: "Explore partners",
  },
];

export default function ResourcesPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* Editorial Header */}
      <div className="max-w-4xl">
        <StatementLine
          indexLabel="MEMBER TOOLKIT //"
          statement="Downloadable briefs, rate benchmarks, and compliance frameworks."
          highlightWord="briefs"
          subline="Battle-tested templates and reference documentation built for Indian creators and brands."
        />
      </div>

      {/* Toolkit Categories Bento Grid */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-lime">Active Documents</p>
            <h2 className="font-display mt-1 text-2xl font-bold uppercase text-white sm:text-3xl">
              Creator toolkit
            </h2>
          </div>
          <MagneticButton href="/guides" className="hidden sm:inline-flex">
            Browse all guides
          </MagneticButton>
        </div>

        <BentoGrid className="mt-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {toolkits.map((kit, i) => {
            const Icon = kit.icon;
            return (
              <BentoCard key={kit.category} spanCol={i === 0 ? "col-span-1 md:col-span-2 lg:col-span-2" : "col-span-1"} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface-raised text-lime">
                    <Icon className="size-5" />
                  </div>
                  <span className="text-[11px] font-mono text-silver uppercase">{kit.category}</span>
                </div>
                <h3 className="font-display mt-4 text-lg font-bold uppercase text-white">
                  {kit.title}
                </h3>
                <p className="mt-2 text-xs text-silver leading-relaxed">{kit.summary}</p>
                
                <div className="mt-5 border-t border-border/70 pt-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-silver">Key Components:</p>
                  <ul className="mt-2 space-y-1.5">
                    {kit.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-silver">
                        <span className="size-1 rounded-full bg-lime shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={kit.actionUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-lime hover:underline"
                  >
                    <span>{kit.actionLabel}</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </BentoCard>
            );
          })}
        </BentoGrid>
      </section>

      {/* Cross Links to Academy & Journal */}
      <section className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold uppercase text-white sm:text-2xl">
              Learn workflows in live masterclasses
            </h2>
            <p className="mt-2 max-w-xl text-sm text-silver leading-relaxed">
              Join peer creators in weekly workshops on pitch scripts, video retention editing, and escrow deliverable management.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="/learn">
              Explore masterclasses
            </MagneticButton>
            <Link
              href="/journal"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-5 text-sm font-medium text-silver hover:border-silver/40 hover:text-white transition-colors"
            >
              Read journal
            </Link>
          </div>
        </div>
      </section>
    </Container>
  );
}
