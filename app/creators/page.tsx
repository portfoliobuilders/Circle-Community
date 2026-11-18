import type { Metadata } from "next"
import Link from "next/link"

import { LeadForm } from "@/components/leads/lead-form"
import { Container } from "@/components/site/container"
import { servicePath, servicesFor } from "@/lib/content/agency-services"
import { pageMetadata } from "@/lib/seo"
import { MagneticButton } from "@/components/ui-motion/magnetic-button"
import { StatementLine } from "@/components/visual/statement-line"
import { BentoGrid, BentoCard } from "@/components/ui-motion/bento-grid"
import { CategoryMarquee } from "@/components/ui-motion/category-marquee"
import { Check, ArrowRight } from "lucide-react"

export const metadata: Metadata = pageMetadata(
  "For creators",
  "Join CIRCLE free. Apply for paid brand collabs with a 10% platform fee, monetise viral shorts, and access creator workshops.",
  "/creators",
)

const creatorMarqueeItems = [
  { id: "c1", label: "Photographers", href: "/directory?category=photographers" },
  { id: "c2", label: "Videographers", href: "/directory?category=videographers" },
  { id: "c3", label: "Video Editors", href: "/directory?category=video-editors" },
  { id: "c4", label: "Script Writers", href: "/directory?category=script-writers" },
  { id: "c5", label: "Tech Reviewers", href: "/directory?category=tech" },
  { id: "c6", label: "Fashion & Lifestyle", href: "/directory?category=fashion" },
  { id: "c7", label: "Short-Form Clippers", href: "/clipping" },
  { id: "c8", label: "Podcast Hosts", href: "/directory?category=podcast" },
]

export default function CreatorsPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* 1. Hero Section */}
      <div className="max-w-4xl">
        <p className="text-small tracking-[0.18em] text-silver uppercase font-mono">
          For Creators // 01
        </p>
        <h1 className="font-display mt-4 text-display-sm sm:text-display font-medium tracking-tight uppercase text-white">
          Get booked for collabs. Monetise clips.
        </h1>
        <div className="mt-4">
          <StatementLine statement="Free membership with verified milestone escrow and performance rewards." />
        </div>
        <p className="mt-6 max-w-2xl text-lead text-silver">
          Discover open brand briefs across India. Membership is free to join. Completed brand collabs and clipping campaigns carry a transparent 10% platform fee.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <MagneticButton href="/signup?role=creator" variant="primary">
            Create creator account
          </MagneticButton>
          <MagneticButton href="/collabs" variant="secondary">
            Browse open collabs
          </MagneticButton>
        </div>
      </div>

      {/* 2. Creator Growth Paths Bento Grid */}
      <section className="mt-20">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
            Ecosystem Growth Tracks
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white uppercase">
            Three Ways to Earn
          </h2>
          <p className="mt-2 text-sm text-silver">
            From direct brand partnerships to performance short-form clipping and skill-building bootcamps.
          </p>
        </div>

        <BentoGrid className="grid-cols-1 md:grid-cols-3">
          {/* Card 1: Direct Collabs */}
          <BentoCard spanCol="col-span-1" className="flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
                Collabs // 01
              </span>
              <h3 className="font-display mt-2 text-xl font-medium tracking-tight text-white uppercase">
                Brand Collabs
              </h3>
              <p className="mt-2 text-xs text-silver leading-relaxed">
                Apply to fixed-rate briefs or submit custom bids for sponsored content with milestone escrow security.
              </p>
              <ul className="mt-6 space-y-2.5 text-xs text-silver">
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-lime shrink-0" />
                  <span>Free to browse and pitch briefs</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-lime shrink-0" />
                  <span>Transparent 10% platform fee on completed deals</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-lime shrink-0" />
                  <span>ASCI #ad disclosure compliance tag</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-border">
              <Link href="/collabs" className="text-xs font-mono font-medium text-lime hover:underline inline-flex items-center gap-1">
                <span>Explore brand collabs</span>
                <ArrowRight className="size-3" />
              </Link>
            </div>
          </BentoCard>

          {/* Card 2: Video Clipping & PR */}
          <BentoCard spanCol="col-span-1" className="flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
                Performance // 02
              </span>
              <h3 className="font-display mt-2 text-xl font-medium tracking-tight text-white uppercase">
                Video Clipping & PR
              </h3>
              <p className="mt-2 text-xs text-silver leading-relaxed">
                Turn long-form source footage into viral vertical edits, or run sponsored PR posts on established 10K+ pages.
              </p>
              <ul className="mt-6 space-y-2.5 text-xs text-silver">
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-lime shrink-0" />
                  <span>Earn ₹10–₹200 per 1,000 verified views</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-lime shrink-0" />
                  <span>10% fee on Day 7 lock · Weekly UPI payout</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-lime shrink-0" />
                  <span>Zero follower minimum for clippers</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-border">
              <Link href="/clipping" className="text-xs font-mono font-medium text-lime hover:underline inline-flex items-center gap-1">
                <span>Browse clipping briefs</span>
                <ArrowRight className="size-3" />
              </Link>
            </div>
          </BentoCard>

          {/* Card 3: Free Learning & Perks */}
          <BentoCard spanCol="col-span-1" className="flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
                Academy // 03
              </span>
              <h3 className="font-display mt-2 text-xl font-medium tracking-tight text-white uppercase">
                Academy & Perks
              </h3>
              <p className="mt-2 text-xs text-silver leading-relaxed">
                Access free creator masterclasses, legal agreement templates, rate calculators, and community giveaways.
              </p>
              <ul className="mt-6 space-y-2.5 text-xs text-silver">
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-lime shrink-0" />
                  <span>Free interactive webinars and bootcamps</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-lime shrink-0" />
                  <span>Official ASCI compliance guidelines</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 text-lime shrink-0" />
                  <span>Community points and recognition badges</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-border">
              <Link href="/learn" className="text-xs font-mono font-medium text-lime hover:underline inline-flex items-center gap-1">
                <span>View free curriculum</span>
                <ArrowRight className="size-3" />
              </Link>
            </div>
          </BentoCard>
        </BentoGrid>
      </section>

      {/* 3. Category Marquee */}
      <section className="mt-20 border-t border-border pt-16">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
            Creator Specialties
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white uppercase">
            Active Niches Across India
          </h2>
          <p className="mt-2 text-sm text-silver">
            From technical software developers to fashion, automotive, and podcast clippers.
          </p>
        </div>

        <CategoryMarquee items={creatorMarqueeItems} />
      </section>

      {/* 4. Creator Services */}
      <section className="mt-20 border-t border-border pt-16">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight uppercase text-white">
          Creator Services by Portfolix
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-silver">
          Portfolix offers professional profile audits, media kit positioning, and dedicated account management for full-time creators.
        </p>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {servicesFor("creator").map((service) => (
            <li key={service.slug} className="bg-card">
              <Link
                href={servicePath(service)}
                className="flex min-h-12 items-center px-6 py-4 text-sm font-medium text-white hover:text-lime transition-colors"
              >
                {service.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Creator Lead Consultation Form */}
      <section
        id="lead-form"
        className="mt-20 scroll-mt-24 max-w-2xl rounded-2xl border border-border bg-card p-6 sm:p-10"
      >
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-lime">
          Creator Consultation
        </span>
        <h2 className="font-display mt-2 text-xl sm:text-2xl font-medium tracking-tight text-white uppercase">
          Request a Profile Audit
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-silver leading-relaxed">
          Tell us about your channels and target collaborations. Portfolix reviews your positioning and replies with actionable recommendations. We never request account passwords.
        </p>
        <div className="mt-6">
          <LeadForm audience="creator" />
        </div>
      </section>
    </Container>
  )
}
