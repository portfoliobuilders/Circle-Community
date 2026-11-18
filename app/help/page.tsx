import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { MessageSquareText } from "lucide-react";

import { NewsletterForm } from "@/components/forms/newsletter-form";
import { FaqList } from "@/components/help/faq-list";
import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { MagneticButton } from "@/components/ui-motion/magnetic-button";
import { getPublishedFaqs } from "@/lib/content/load-faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Help & FAQ",
  "Clear answers about joining CIRCLE, brand collabs, 10% platform fees, video clipping, verification, and accounts.",
  "/help",
);

export default function HelpPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* Editorial Header */}
      <div className="max-w-4xl">
        <StatementLine
          indexLabel="HELP & FAQ //"
          statement="Clear answers about membership, collabs, clipping, and fees."
          highlightWord="Clear"
          subline="Browse frequently asked questions or connect with our support desk."
        />
      </div>

      {/* FAQ Search and Filterable Accordion */}
      <div className="mt-12">
        <Suspense fallback={<p className="mt-10 font-mono text-sm text-silver">Loading knowledge base...</p>}>
          <HelpFaqContent />
        </Suspense>
      </div>

      {/* Escalation Support Card */}
      <section className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-lime uppercase">
              <MessageSquareText className="size-4" />
              <span>Need further assistance?</span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold uppercase text-white">
              Still have questions?
            </h2>
            <p className="mt-2 text-sm text-silver leading-relaxed">
              Our operations and moderation desk replies to all creator and brand queries within 1 business day.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="/contact">
              Contact support
            </MagneticButton>
            <Link
              href="/guidelines"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-5 text-sm font-medium text-silver hover:border-silver/40 hover:text-white transition-colors"
            >
              Community guidelines
            </Link>
          </div>
        </div>
      </section>

      {/* Community Newsletter Strip */}
      <section className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="max-w-xl">
          <p className="text-xs font-mono tracking-wider text-silver uppercase">Platform Updates</p>
          <h2 className="font-display mt-2 text-xl font-bold uppercase text-white sm:text-2xl">
            Stay informed on platform changes
          </h2>
          <p className="mt-2 text-sm text-silver leading-relaxed">
            Direct dispatches on new collab features, clipping bounites, and creator bootcamps. No marketing noise.
          </p>
        </div>
        <div className="mt-6 max-w-md">
          <NewsletterForm source="help_page" tone="lime" />
        </div>
      </section>
    </Container>
  );
}

async function HelpFaqContent() {
  const faqs = await getPublishedFaqs();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer_md },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FaqList faqs={faqs} />
    </>
  );
}
