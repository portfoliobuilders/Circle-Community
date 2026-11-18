import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Clock } from "lucide-react";

import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Grievance officer",
  "Statutory grievance redressal details for CIRCLE under the Information Technology Rules, 2021 and DPDP Act, 2023.",
  "/legal/grievance",
);

export default function GrievancePage() {
  return (
    <>
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-lime">
        <ShieldCheck className="size-4" />
        <span>Statutory Compliance</span>
      </div>
      <h1 className="font-display mt-2 text-display-sm font-medium tracking-tight uppercase">
        Grievance redressal
      </h1>
      <p className="mt-4 text-sm text-silver leading-relaxed">
        In compliance with Rule 3(2) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 and the Digital Personal Data Protection Act, 2023, the details of the designated Grievance Officer for {site.operator} are published below:
      </p>

      {/* Statutory Disclosures Card */}
      <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <dl className="grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-mono uppercase text-silver">Officer</dt>
            <dd className="mt-1 font-display text-base font-bold text-white uppercase">Compliance & Grievance Desk</dd>
          </div>
          <div>
            <dt className="text-xs font-mono uppercase text-silver">Designation</dt>
            <dd className="mt-1 font-mono text-sm text-white">Nodal Grievance Officer</dd>
          </div>
          <div>
            <dt className="text-xs font-mono uppercase text-silver">Operating Entity</dt>
            <dd className="mt-1 text-sm text-white">Portfolix Enterprise Pvt Ltd</dd>
          </div>
          <div>
            <dt className="text-xs font-mono uppercase text-silver">Official Grievance Email</dt>
            <dd className="mt-1 font-mono text-sm text-lime">
              <a href="mailto:grievance@circlecommunity.in" className="hover:underline">
                grievance@circlecommunity.in
              </a>
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-mono uppercase text-silver">Postal Address</dt>
            <dd className="mt-1 text-sm text-silver">
              Portfolix Enterprise Pvt Ltd, {site.address}
            </dd>
          </div>
        </dl>
      </div>

      {/* Redressal Timelines */}
      <section className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <h2 className="font-display text-base font-bold uppercase text-white">
          Statutory Redressal Standards
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border/70 bg-surface-raised p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-lime uppercase">
              <Clock className="size-3.5" />
              <span>Acknowledgment</span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-white">Within 24 Hours</p>
            <p className="mt-1 text-xs text-silver">All formal complaints receive an official tracking ticket and receipt confirmation.</p>
          </div>
          <div className="rounded-xl border border-border/70 bg-surface-raised p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-lime uppercase">
              <Clock className="size-3.5" />
              <span>Disposal & Resolution</span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-white">Within 15 Days</p>
            <p className="mt-1 text-xs text-silver">Final determination and written resolution provided in accordance with IT Rules.</p>
          </div>
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center rounded-full bg-lime px-6 text-xs font-bold uppercase text-bg hover:opacity-95"
        >
          Submit via contact form
        </Link>
        <Link
          href="/legal/terms"
          className="text-xs font-mono text-silver hover:text-white underline underline-offset-4"
        >
          View terms of use
        </Link>
      </div>
    </>
  );
}
