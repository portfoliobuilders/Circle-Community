import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, UserCheck, FileCheck, Ban } from "lucide-react";

import { LegalBanner } from "@/components/legal/legal-banner";
import { LegalSection } from "@/components/legal/legal-section";
import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { BentoGrid, BentoCard } from "@/components/ui-motion/bento-grid";
import { MagneticButton } from "@/components/ui-motion/magnetic-button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Community guidelines",
  "Rules for profiles, collabs, service listings, safety, and enforcement across the CIRCLE community.",
  "/guidelines",
);

const toc = [
  "Our standard",
  "Profiles",
  "Collabs",
  "Service listings",
  "Not allowed",
  "Minors",
  "Enforcement",
  "How to report",
];

const pillars = [
  {
    icon: UserCheck,
    title: "Real Identity",
    summary: "One person, one account. Self-reported follower metrics must be accurate. Bought followers or fake profiles result in immediate removal.",
  },
  {
    icon: FileCheck,
    title: "Fair Deal Scopes",
    summary: "Honest budgets: fixed, open bid, or barter. Pay on agreed terms. Disclose paid promotions with #ad or #collab in accordance with ASCI.",
  },
  {
    icon: ShieldCheck,
    title: "Protection of Minors",
    summary: "Users under 18 cannot enter paid collabs or clipping campaigns. Commercial solicitation of minors is strictly prohibited.",
  },
  {
    icon: Ban,
    title: "Zero Tolerance",
    summary: "Immediate removal for fraud, impersonation, hate speech, harassment, fake engagement rings, and deceptive financial schemes.",
  },
];

export default function GuidelinesPage() {
  return (
    <Container className="py-16 sm:py-24">
      <LegalBanner />

      {/* Editorial Header */}
      <div className="mt-8 max-w-4xl">
        <StatementLine
          indexLabel="COMMUNITY STANDARDS //"
          statement="Clear rules for profiles, collabs, and member safety."
          highlightWord="safety"
          subline="Every member, creator, and brand agrees to these standards upon joining CIRCLE."
        />
      </div>

      {/* Quick Summary Bento Grid */}
      <section className="mt-12">
        <p className="text-xs font-mono uppercase tracking-wider text-lime">Core Conduct Summary</p>
        <BentoGrid className="mt-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <BentoCard key={item.title} spanCol="col-span-1" className="p-6">
                <div className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface-raised text-lime">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold uppercase text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-silver leading-relaxed">{item.summary}</p>
              </BentoCard>
            );
          })}
        </BentoGrid>
      </section>

      {/* Indexed Navigation & Full Policy Body */}
      <div className="mt-16 grid gap-12 lg:grid-cols-[240px_1fr]">
        {/* Sticky Table of Contents */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-2xl border border-border bg-surface p-5">
            <p className="text-xs font-mono uppercase tracking-wider text-lime">Index Nav</p>
            <nav aria-label="On this page" className="mt-4">
              <ul className="space-y-2 text-xs font-mono">
                {toc.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      className="text-silver hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        {/* Detailed Legal Sections */}
        <div className="max-w-2xl divide-y divide-border/60">
          <LegalSection title="Our standard">
            <p className="text-sm leading-relaxed text-silver">
              Be respectful. Be honest. Credit other creators&apos; work. Do not misrepresent a collab deliverable, an audience metric, or a portfolio asset. We build community trust on visible, verifiable deliverables.
            </p>
          </LegalSection>

          <LegalSection title="Profiles">
            <p className="text-sm leading-relaxed text-silver">
              Use your genuine identity. Self-reported follower metrics must accurately reflect your current platforms. Bot engagement, fake followers, and coordinated engagement rings are grounds for immediate permanent expulsion. One person, one account. A brand account must represent an incorporated or registered commercial business.
            </p>
          </LegalSection>

          <LegalSection title="Collabs">
            <p className="text-sm leading-relaxed text-silver">
              Brands must designate the budget type accurately: fixed budget in INR, open bid, or barter goods. Settle agreed disbursements promptly upon deliverable approval. Never disguise unpaid spec work as a test. Creators must produce the agreed assets and tag all live content with <code className="font-mono text-lime">#ad</code> or <code className="font-mono text-lime">#collab</code>. CIRCLE charges a transparent 10% platform fee on completed disbursements to maintain verification and escrow security.
            </p>
          </LegalSection>

          <LegalSection title="Service listings">
            <p className="text-sm leading-relaxed text-silver">
              Portfolio samples must be your own authentic work. Starting rates declared on services must be genuine starting costs, not misleading hooks.
            </p>
          </LegalSection>

          <LegalSection title="Not allowed">
            <p className="text-sm leading-relaxed text-silver">
              Financial fraud, fake collabs, harassment, defamatory content, sexually explicit material, unsolicited mass direct messages, identity impersonation, unauthorized sharing of personal contact data, buying or selling social media accounts, and unsubstantiated health or financial claims.
            </p>
          </LegalSection>

          <LegalSection title="Minors">
            <p className="text-sm leading-relaxed text-silver">
              Under-18 users may attend community webinars and workshops but cannot participate in paid collabs or clipping campaigns. No user or brand may solicit minors for commercial work, content creation, or private contact.
            </p>
          </LegalSection>

          <LegalSection title="Enforcement">
            <p className="text-sm leading-relaxed text-silver">
              CIRCLE enforces a progressive compliance ladder: Formal Warning → Content Removal → Account Suspension → Permanent Expulsion. Suspected financial fraud, severe harassment, or child safety violations trigger immediate termination without prior warning. Appeals may be filed within 14 days via <Link className="text-lime underline" href="/contact">our support desk</Link>.
            </p>
          </LegalSection>

          <LegalSection title="How to report">
            <p className="text-sm leading-relaxed text-silver">
              Use the Report button on any live profile, collab brief, or clipping campaign card. You can also contact our moderation desk directly with screenshots and transaction details.
            </p>
            <div className="mt-6">
              <MagneticButton href="/contact">
                Report a violation
              </MagneticButton>
            </div>
          </LegalSection>
        </div>
      </div>
    </Container>
  );
}
