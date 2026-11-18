import Link from "next/link";
import { Compass, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { MagneticButton } from "@/components/ui-motion/magnetic-button";
import { noIndex } from "@/lib/seo";

export const metadata = {
  title: "Page not found",
  robots: noIndex,
};

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <div className="max-w-3xl">
        <StatementLine
          indexLabel="ERROR 404 //"
          statement="This page does not exist on CIRCLE."
          highlightWord="exist"
          subline="The link may be outdated, or the resource has moved."
        />
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <MagneticButton href="/">
          Return to home
        </MagneticButton>
        <Link
          href="/directory"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-6 text-sm font-medium text-silver hover:border-silver/40 hover:text-white transition-colors"
        >
          Explore directory
        </Link>
      </div>

      <div className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-8 max-w-xl">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-lime">
          <Compass className="size-4" />
          <span>Quick Directory</span>
        </div>
        <p className="mt-2 text-sm text-silver">
          Looking for a specific section? Jump directly to key platform surfaces:
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-3 text-xs font-mono">
          <li>
            <Link href="/collabs" className="text-silver hover:text-lime inline-flex items-center gap-1">
              <span>Brand Collabs</span>
              <ArrowUpRight className="size-3" />
            </Link>
          </li>
          <li>
            <Link href="/clipping" className="text-silver hover:text-lime inline-flex items-center gap-1">
              <span>Video Clipping</span>
              <ArrowUpRight className="size-3" />
            </Link>
          </li>
          <li>
            <Link href="/events" className="text-silver hover:text-lime inline-flex items-center gap-1">
              <span>Community Events</span>
              <ArrowUpRight className="size-3" />
            </Link>
          </li>
          <li>
            <Link href="/help" className="text-silver hover:text-lime inline-flex items-center gap-1">
              <span>Help & FAQ</span>
              <ArrowUpRight className="size-3" />
            </Link>
          </li>
        </ul>
      </div>
    </Container>
  );
}
