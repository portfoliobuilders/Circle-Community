import type { Metadata } from "next";
import Link from "next/link";

import { LegalSection } from "@/components/legal/legal-section";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Privacy",
  "Draft privacy notice for CIRCLE, aligned to the Digital Personal Data Protection Act, 2023.",
  "/legal/privacy",
);

const rows = [
  ["Account & credentials", "Provide secure account access", "Duration of active account; erased within 30 days of deletion request"],
  ["Profile, handles, follower counts", "Public directory listing and collab discovery", "Duration of active account; erased within 30 days of deletion request"],
  ["Collab, bid, and payout records", "Marketplace transaction log and escrow audit", "7 years in accordance with Indian commercial accounting laws"],
  ["Event registration", "Manage event logistics and attendance verification", "180 days post-event completion"],
  ["Contact & support inquiries", "Inquiry resolution and dispute handling", "90 days following inquiry resolution"],
  ["Newsletter subscription", "Send platform dispatches and updates upon consent", "Until you unsubscribe, then permanently removed within 14 days"],
  ["Technical & security logs", "Prevent fraud, abuse, and secure infrastructure", "90 days for network diagnostic and security audit purposes"],
];

export default function PrivacyPage() {
  return (
    <>
      <h1 className="font-display text-display-sm font-medium tracking-tight uppercase">
        Privacy notice
      </h1>
      <p className="mt-4 text-silver">
        {site.operator} decides why personal data on CIRCLE is processed. This notice is formulated in compliance with India&apos;s Digital Personal Data Protection Act, 2023.
      </p>
      <LegalSection title="Data we collect">
        <p>Depending on what platform features you use, we collect:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Account credentials: email address and authenticated sign-in provider tokens.</li>
          <li>Profile information: display name, creator handle, city, bio, platform links, self-reported and verified follower metrics, and rates.</li>
          <li>Marketplace activity: collab briefs, bids, deliverable submissions, and payout milestone records.</li>
          <li>Event registrations and attendance confirmations.</li>
          <li>Support tickets, contact messages, and partnership proposals.</li>
          <li>Newsletter email address and double opt-in confirmation status.</li>
          <li>Technical access logs (IP address, browser user-agent, and security request logs).</li>
        </ul>
        <p>CIRCLE never asks for, captures, or stores your social media account passwords.</p>
      </LegalSection>
      <LegalSection title="Why and on what basis">
        <p>
          We process personal data solely to operate the community platform, facilitate brand-creator transactions, respond to inquiries, and send platform dispatches when explicitly requested. The lawful basis is your consent, or legitimate operational use under the DPDP Act, 2023. We do not sell or rent personal information to third parties.
        </p>
      </LegalSection>
      <LegalSection title="Who we share with">
        <p>Public profile information is viewable on the directory in accordance with your account visibility settings. Backend processors utilized by CIRCLE include:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Supabase (`@supabase/supabase-js`, `@supabase/ssr`) for cloud database storage, session auth, and row-level security.</li>
          <li>Resend (`resend`) for operational transactional emails and double opt-in newsletter verifications.</li>
          <li>Vercel for serverless edge compute and application hosting.</li>
        </ul>
        <p>These cloud infrastructure providers maintain servers in the Asia-Pacific (including Mumbai/Singapore) and North American regions under strict enterprise data protection agreements.</p>
      </LegalSection>
      <LegalSection title="Retention">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-small">
            <thead>
              <tr className="border-b border-border text-text">
                <th className="py-2 pr-4 font-medium">Data Category</th>
                <th className="py-2 pr-4 font-medium">Processing Purpose</th>
                <th className="py-2 font-medium">Retention Period</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} className="border-b border-border">
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className="py-3 pr-4 align-top text-silver">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </LegalSection>
      <LegalSection title="Your rights">
        <p>
          Under the Digital Personal Data Protection Act, 2023, you have the right to access a summary of your personal data, request correction of inaccurate data, request erasure, and nominate a representative to exercise your rights. You may withdraw consent at any time via <Link className="text-text underline" href="/contact">our support desk</Link> or through your account settings. Grievances may be escalated directly to our <Link className="text-text underline" href="/legal/grievance">Grievance Officer</Link>.
        </p>
      </LegalSection>
      <LegalSection title="Children">
        <p>
          CIRCLE collabs and clipping campaigns are strictly restricted to individuals who are 18 years of age or older. We do not knowingly process personal data of minors for commercial activities.
        </p>
      </LegalSection>
      <LegalSection title="Security">
        <p>
          All database access is enforced with PostgreSQL Row-Level Security (RLS). Service role keys remain exclusively on server runtimes and are never exposed to client browsers. All form payloads are validated server-side using strict Zod schemas.
        </p>
      </LegalSection>
      <LegalSection title="Contact">
        <p>
          {site.operator}, {site.address}. Direct data protection inquiries to <a className="text-text underline" href={`mailto:${site.email}`}>{site.email}</a> or submit through the <Link className="text-text underline" href="/contact">contact form</Link>.
        </p>
      </LegalSection>
    </>
  );
}
