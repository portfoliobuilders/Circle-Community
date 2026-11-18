import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Settings, LogOut, ArrowUpRight, PlusCircle } from "lucide-react";

import { signOutAccount } from "@/lib/actions/account";
import { ProfileForm } from "@/components/profile/profile-form";
import { Container } from "@/components/site/container";
import { StatementLine } from "@/components/visual/statement-line";
import { getOwnProfile } from "@/lib/data/marketplace";
import { noIndex } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: noIndex,
};

export default function DashboardPage() {
  return (
    <Container className="py-16 sm:py-24">
      {/* Editorial Header */}
      <div className="max-w-3xl">
        <StatementLine
          indexLabel="ACCOUNT HUB //"
          statement="Manage your verified profile and marketplace settings."
          highlightWord="profile"
          subline="Update your handles, portfolio services, and commercial deliverable rates."
        />
      </div>

      <div className="mt-10">
        <Suspense fallback={<p className="font-mono text-sm text-silver">Loading your profile...</p>}>
          <DashboardBody />
        </Suspense>
      </div>
    </Container>
  );
}

async function DashboardBody() {
  const { userId, profile, error } = await getOwnProfile();

  if (!userId) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center sm:p-12 max-w-xl">
        <h2 className="font-display text-xl font-bold uppercase text-white">Sign in required</h2>
        <p className="mt-2 text-sm text-silver">
          Sign in to your CIRCLE account to view and edit your profile, track bids, and check earnings.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center rounded-full bg-lime px-6 text-xs font-bold uppercase text-bg hover:opacity-95"
          >
            Sign in
          </Link>
          <Link
            href="/join"
            className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-6 text-xs font-medium text-silver hover:text-white"
          >
            Join free
          </Link>
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="mt-4 font-mono text-sm text-silver">{error}</p>;
  }

  if (!profile) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 max-w-xl">
        <h2 className="font-display text-lg font-bold uppercase text-white">Confirmation pending</h2>
        <p className="mt-2 text-sm text-silver leading-relaxed">
          Please confirm your email address through the verification link sent to your inbox, then sign in again. Your profile is initialized upon confirmation.
        </p>
      </div>
    );
  }

  const isBrand = profile.role === "brand";

  return (
    <div className="space-y-8">
      {/* Account Status Strip */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-xl border border-lime/40 bg-lime/10 text-lime font-mono font-bold text-lg">
            {profile.display_name?.charAt(0)?.toUpperCase() ?? "C"}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-lg font-bold uppercase text-white">
                {profile.display_name}
              </h2>
              <span className="rounded-full border border-border bg-surface-raised px-2.5 py-0.5 text-[11px] font-mono text-lime uppercase">
                {profile.role}
              </span>
            </div>
            <p className="mt-0.5 text-xs font-mono text-silver">
              Status: {profile.follower_status === "verified" ? "Verified Creator" : "Active Member"}
            </p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          {isBrand ? (
            <Link
              href="/collabs/new"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-lime px-5 text-xs font-bold uppercase text-bg hover:opacity-95"
            >
              <PlusCircle className="size-4" />
              <span>Post collab</span>
            </Link>
          ) : (
            <Link
              href="/collabs"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-lime px-5 text-xs font-bold uppercase text-bg hover:opacity-95"
            >
              <span>Browse collabs</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          )}

          <Link
            href="/dashboard/settings"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface px-4 text-xs font-medium text-silver hover:text-white"
          >
            <Settings className="size-3.5" />
            <span>Settings</span>
          </Link>

          <form action={signOutAccount}>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface px-4 text-xs font-medium text-silver hover:text-white transition-colors"
            >
              <LogOut className="size-3.5" />
              <span>Sign out</span>
            </button>
          </form>
        </div>
      </div>

      {/* Profile Form Container */}
      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <h3 className="font-display text-xl font-bold uppercase text-white">
          Edit profile information
        </h3>
        <p className="mt-1 text-xs text-silver">
          Update public handles, rates, and services displayed on the member directory.
        </p>
        <div className="mt-8">
          <ProfileForm profile={profile} />
        </div>
      </div>
    </div>
  );
}
