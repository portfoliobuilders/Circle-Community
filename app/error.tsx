"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log exception to error monitoring
    console.error("Unhandled runtime error:", error);
  }, [error]);

  return (
    <Container className="py-24 sm:py-32">
      <div className="max-w-3xl">
        <StatementLine
          indexLabel="SYSTEM ERROR //"
          statement="An unexpected application error occurred."
          highlightWord="error"
          subline="Our operations team is notified of unhandled runtime exceptions."
        />
      </div>

      {error.digest ? (
        <div className="mt-6 font-mono text-xs text-silver">
          Error Digest: <code className="text-lime">{error.digest}</code>
        </div>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-lime px-6 text-sm font-bold uppercase text-bg hover:opacity-95 transition-opacity"
        >
          <RefreshCw className="mr-2 size-4" />
          <span>Try again</span>
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-6 text-sm font-medium text-silver hover:border-silver/40 hover:text-white transition-colors"
        >
          Return to home
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-6 text-sm font-medium text-silver hover:border-silver/40 hover:text-white transition-colors"
        >
          Contact support
        </Link>
      </div>
    </Container>
  );
}
