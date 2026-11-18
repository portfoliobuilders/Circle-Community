import type { Metadata } from "next";
import { Camera, Building, Laptop, Award, CheckCircle2, Ticket } from "lucide-react";

import { PartnerForm } from "@/components/partners/partner-form";
import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { BentoGrid, BentoCard } from "@/components/ui-motion/bento-grid";
import { UIPreview } from "@/components/visual/ui-preview";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Partners",
  "Partner with CIRCLE on creator perks, studio discounts, event sponsorship, and free community education.",
  "/partners",
);

const partnerTracks = [
  {
    icon: Camera,
    title: "Gear & Production Tech",
    body: "Offer member discounts on camera packages, lenses, lighting, and audio equipment.",
  },
  {
    icon: Building,
    title: "Studios & Venues",
    body: "Host in-person creator meetups, video shoots, and production bootcamps.",
  },
  {
    icon: Laptop,
    title: "Editing Software & Tools",
    body: "Provide extended trials or preferred pricing on editing, motion, and AI creator software.",
  },
  {
    icon: Award,
    title: "Events & Bootcamps",
    body: "Support annual creator awards, vertical video challenges, and hands-on workshops.",
  },
];

const benefits = [
  "Dedicated perk listing in our member toolkit.",
  "Direct distribution to verified creators and clippers across India.",
  "Co-branded masterclasses on our official learning calendar.",
  "Logo accreditation across award ceremonies and workshop assets.",
];

export default function PartnersPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* Editorial Header */}
      <div className="max-w-4xl">
        <StatementLine
          indexLabel="PARTNERSHIPS //"
          statement="Collaborate on creator perks, studio spaces, and masterclasses."
          highlightWord="creator"
          subline="Connect your tools, spaces, and services directly with India's emerging creative workforce."
        />
      </div>

      {/* Partner Tracks Bento Grid */}
      <section className="mt-12">
        <p className="text-xs font-mono uppercase tracking-wider text-lime">Partnership Tracks</p>
        <h2 className="font-display mt-2 text-2xl font-bold uppercase text-white sm:text-3xl">
          Who we collaborate with
        </h2>
        <BentoGrid className="mt-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {partnerTracks.map((track) => {
            const Icon = track.icon;
            return (
              <BentoCard key={track.title} spanCol="col-span-1" className="p-6">
                <div className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface-raised text-lime">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold uppercase text-white">
                  {track.title}
                </h3>
                <p className="mt-2 text-xs text-silver leading-relaxed">{track.body}</p>
              </BentoCard>
            );
          })}
        </BentoGrid>
      </section>

      {/* Perk Preview & Partner Value */}
      <section className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-lime">Member Distribution</p>
          <h2 className="font-display mt-2 text-2xl font-bold uppercase text-white sm:text-3xl">
            How your perk appears to members
          </h2>
          <p className="mt-4 text-sm text-silver leading-relaxed">
            Approved partner perks are published in the member toolkit and highlighted across our learning workshops. Members access your discount or trial via verified redemption codes.
          </p>
          <div className="mt-6 space-y-3">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lime" />
                <span className="text-sm text-silver">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live UI Preview of Perk Card */}
        <div className="w-full">
          <UIPreview title="member-toolkit // perk-card" badge="Verified Perk">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="rounded-md border border-border bg-surface-raised px-2.5 py-1 text-[11px] font-mono text-lime uppercase">
                    Studio Partner
                  </span>
                  <span className="text-xs font-mono text-silver">Kochi, Kerala</span>
                </div>
                <Ticket className="size-4 text-lime" />
              </div>
              <h4 className="font-display mt-4 text-lg font-bold text-white uppercase">
                20% off Studio Floors & Cyclorama
              </h4>
              <p className="mt-2 text-xs text-silver leading-relaxed">
                Full-day bookings for verified CIRCLE creators including 3-point Godox lighting setup and sound baffle isolation.
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <div className="font-mono text-xs text-silver">
                  Partner: <span className="text-white">Lumina Studios</span>
                </div>
                <div className="rounded-lg border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-xs font-semibold text-lime">
                  CIRCLE20
                </div>
              </div>
            </div>
          </UIPreview>
        </div>
      </section>

      {/* Partner Application Form */}
      <section className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider text-lime">Submit Proposal</p>
          <h2 className="font-display mt-2 text-2xl font-bold uppercase text-white sm:text-3xl">
            Partner with CIRCLE
          </h2>
          <p className="mt-2 text-sm text-silver leading-relaxed">
            Tell us about your brand, gear facility, studio, or event concept. Our partnerships team will review your proposal within 2 business days.
          </p>
        </div>
        <div className="mt-8 max-w-xl">
          <PartnerForm />
        </div>
      </section>
    </Container>
  );
}
