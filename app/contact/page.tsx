import type { Metadata } from "next";
import { Mail, Clock, MapPin, ShieldAlert, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { pageMetadata } from "@/lib/seo";
import { site, social } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Write to CIRCLE about membership, partnerships, brand collabs, press, or moderation support.",
  "/contact",
);

const slas = [
  {
    topic: "General Support",
    time: "Within 24 hours",
    detail: "Account issues, badge verification questions, and profile edits.",
  },
  {
    topic: "Collab & Escrow Inquiries",
    time: "Within 1 business day",
    detail: "Brand campaign scoping, deliverable submission issues, and payout inquiries.",
  },
  {
    topic: "Statutory Grievances",
    time: "24h acknowledgment / 15d resolution",
    detail: "Formal DPDP Act 2023 and IT Rules complaints under Grievance Officer oversight.",
  },
];

export default function ContactPage() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="max-w-4xl">
        <StatementLine
          indexLabel="GET IN TOUCH //"
          statement="Direct support for creators, clippers, and brands."
          highlightWord="Direct"
          subline="Every inquiry is routed directly to our operations and moderation team in Kochi."
        />
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: Contact Form */}
        <div>
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold uppercase text-white sm:text-2xl">
              Send a message
            </h2>
            <p className="mt-2 text-sm text-silver">
              Fill in your details below. For profile or collab issues, select the appropriate topic for faster routing.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Right: Operational SLA & Channel Rail */}
        <div className="space-y-6">
          {/* Operational SLAs Card */}
          <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-lime uppercase">
              <Clock className="size-4" />
              <span>Operational SLAs</span>
            </div>
            <h3 className="font-display mt-2 text-lg font-bold uppercase text-white">
              Response standards
            </h3>
            <ul className="mt-5 space-y-4">
              {slas.map((item) => (
                <li key={item.topic} className="rounded-xl border border-border/70 bg-surface-raised p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase text-silver">{item.topic}</span>
                    <span className="font-mono text-xs text-lime">{item.time}</span>
                  </div>
                  <p className="mt-2 text-xs text-silver leading-relaxed">{item.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Direct Channels Card */}
          <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold uppercase text-white">
              Direct channels
            </h3>
            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-border/70 bg-surface-raised p-4">
                <Mail className="mt-0.5 size-4 shrink-0 text-lime" />
                <div>
                  <p className="text-xs font-mono uppercase text-silver">Direct Email</p>
                  <a href={`mailto:${site.email}`} className="mt-1 font-mono text-sm text-white hover:text-lime underline">
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border/70 bg-surface-raised p-4">
                <MapPin className="mt-0.5 size-4 shrink-0 text-lime" />
                <div>
                  <p className="text-xs font-mono uppercase text-silver">Registered Office</p>
                  <p className="mt-1 text-xs text-silver leading-relaxed">
                    Portfolix Enterprise Pvt Ltd, {site.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border/70 bg-surface-raised p-4">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-silver" />
                <div>
                  <p className="text-xs font-mono uppercase text-silver">Statutory Redressal</p>
                  <p className="mt-1 text-xs text-silver leading-relaxed">
                    Need to escalate a grievance under IT Rules or DPDP Act?
                  </p>
                  <Link href="/legal/grievance" className="mt-2 inline-flex items-center gap-1 text-xs font-mono text-lime hover:underline">
                    <span>Contact Grievance Officer</span>
                    <ArrowUpRight className="size-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 border-t border-border pt-4">
              <p className="text-xs font-mono uppercase text-silver">Community Hubs</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <a
                  href={social.whatsappCommunity.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border bg-surface-raised px-3 py-1.5 text-silver hover:text-white hover:border-lime/40"
                >
                  WhatsApp Community
                </a>
                <a
                  href={social.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border bg-surface-raised px-3 py-1.5 text-silver hover:text-white hover:border-lime/40"
                >
                  Instagram
                </a>
                <a
                  href={social.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border bg-surface-raised px-3 py-1.5 text-silver hover:text-white hover:border-lime/40"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Container>
  );
}
