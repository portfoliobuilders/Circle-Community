import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, CheckCircle2 } from "lucide-react";

import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { StepSequence, type StepItemData } from "@/components/visual/step-sequence";
import { MagneticButton } from "@/components/ui-motion/magnetic-button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Promoters",
  "Creators with 1,000+ followers can be verified as CIRCLE Promoters. Review requirements, directory badge perks, and bio verification.",
  "/promoters",
);

const verificationSteps: StepItemData[] = [
  {
    number: "01 //",
    title: "Declare Profile Follower Count",
    description: "Submit your social links and follower count in your dashboard profile. The count remains marked self-reported initially.",
  },
  {
    number: "02 //",
    title: "Add Bio Security Token",
    description: "Temporarily insert your unique verification hash into your public Instagram, YouTube, or LinkedIn bio to confirm account ownership. We never ask for your password.",
  },
  {
    number: "03 //",
    title: "Review & Badge Activation",
    description: "Our moderation team audits account authentic engagement and locks in your verified Promoter badge on the public directory.",
  },
];

export default function PromotersPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* Editorial Header */}
      <div className="max-w-4xl">
        <StatementLine
          indexLabel="PROMOTER RECOGNITION //"
          statement="Verified creators with 1,000+ authentic followers."
          highlightWord="1,000+"
          subline="Earn community promoter status, priority collab discovery, and direct media accreditation."
        />
      </div>

      {/* Badge Showcase & Criteria Bento */}
      <section className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        {/* Mockup Badge Card */}
        <div className="rounded-2xl border border-lime/30 bg-surface p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 size-32 bg-lime/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-lime">COMMUNITY BADGE {"//"}</span>
            <span className="rounded-full border border-lime/40 bg-lime/10 px-3 py-1 font-mono text-[11px] font-semibold text-lime">
              Active Tier
            </span>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-lime/40 bg-lime/10 text-lime">
              <BadgeCheck className="size-8" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                CIRCLE Promoter
              </h3>
              <p className="font-mono text-xs text-silver">Minimum: 1,000+ Verified Followers</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-silver leading-relaxed">
            The Promoter badge signals to brands that your audience reach is authentic, actively verified, and eligible for higher-tier fixed collab budgets.
          </p>
          <div className="mt-6 border-t border-border pt-4 flex items-center justify-between font-mono text-xs text-silver">
            <span>Passes bot audit</span>
            <span className="text-lime font-medium">Zero password risk</span>
          </div>
        </div>

        {/* Criteria Bento Card */}
        <div className="space-y-4">
          <p className="text-xs font-mono uppercase tracking-wider text-lime">Qualification Standards</p>
          <h2 className="font-display text-2xl font-bold uppercase text-white sm:text-3xl">
            Promoter perks & rights
          </h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lime" />
              <div>
                <p className="text-sm font-bold text-white">Directory Filter Priority</p>
                <p className="mt-0.5 text-xs text-silver">Promoters appear under dedicated brand shortlist filters on the public directory.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lime" />
              <div>
                <p className="text-sm font-bold text-white">Fixed Collab Eligibility</p>
                <p className="mt-0.5 text-xs text-silver">Eligible to apply for higher budget fixed-deliverable brand briefs and product seeding.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lime" />
              <div>
                <p className="text-sm font-bold text-white">No Guaranteed Payouts</p>
                <p className="mt-0.5 text-xs text-silver">Promoter status is recognition of reach; commercial collab terms remain strictly between the brand and creator.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Verification Roadmap */}
      <section className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider text-lime">Verification Process</p>
          <h2 className="font-display mt-2 text-2xl font-bold uppercase text-white sm:text-3xl">
            How to verify your promoter status
          </h2>
          <p className="mt-2 text-sm text-silver leading-relaxed">
            Follow the three-step identity check to get your promoter badge activated without sharing login credentials.
          </p>
        </div>

        <div className="mt-10">
          <StepSequence steps={verificationSteps} orientation="horizontal" />
        </div>
      </section>

      {/* Actions Section */}
      <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase text-white sm:text-3xl">
            Meet verified promoters
          </h2>
          <p className="mt-2 max-w-xl text-sm text-silver">
            Discover creators with 1,000+ followers ready for verified brand collabs, product reviews, and masterclasses.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton href="/directory">
            Browse promoter profiles
          </MagneticButton>
          <Link
            href="/dashboard"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-6 text-sm font-medium text-silver hover:border-silver/40 hover:text-white transition-colors"
          >
            Update your profile
          </Link>
        </div>
      </section>
    </Container>
  );
}
