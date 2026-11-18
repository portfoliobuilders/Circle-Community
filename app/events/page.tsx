import type { Metadata } from "next"
import { Suspense } from "react"

import { RegisterButton } from "@/components/events/register-button"
import { Container } from "@/components/site/container"
import { listEvents, type EventRow } from "@/lib/data/marketplace"
import { formatKolkata } from "@/lib/format"
import { pageMetadata } from "@/lib/seo"
import { EventFilterTabs } from "@/components/events/event-filter-tabs"
import { NewsletterForm } from "@/components/forms/newsletter-form"
import { Calendar, MapPin } from "lucide-react"

export const metadata: Metadata = pageMetadata(
  "Events",
  "Meetups, webinars, and bootcamps on CIRCLE. Community learning events are free to attend.",
  "/events",
)

export const instant = false

interface EventsPageProps {
  searchParams: Promise<{ kind?: string }>
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const params = await searchParams

  return (
    <Container className="py-16 sm:py-24">
      {/* 1. Header */}
      <div className="border-b border-border pb-8">
        <p className="text-small tracking-[0.18em] text-silver uppercase font-mono">Calendar // 02</p>
        <h1 className="font-display mt-3 text-display-sm font-medium tracking-tight uppercase text-white">
          Creator events & workshops
        </h1>
        <p className="mt-3 max-w-2xl text-lead text-silver">
          In-person meetups, vertical video bootcamps, and virtual masterclasses. All community learning sessions are free.
        </p>
      </div>

      {/* 2. Filter Strip */}
      <div className="mt-8">
        <Suspense fallback={<div className="h-10 w-64 rounded-full bg-card border border-border" />}>
          <EventFilterTabs activeKind={params.kind} />
        </Suspense>
      </div>

      {/* 3. Event Roster Feed */}
      <div className="mt-8">
        <Suspense fallback={<EventsLoadingSkeleton />}>
          <EventList activeKind={params.kind} />
        </Suspense>
      </div>
    </Container>
  )
}

async function EventList({ activeKind }: { activeKind?: string }) {
  const { rows, error } = await listEvents()

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center text-silver">
        <p>{error}</p>
      </div>
    )
  }

  const filtered = activeKind && activeKind !== "all"
    ? rows.filter((r) => r.kind.toLowerCase().includes(activeKind.toLowerCase()))
    : rows

  if (filtered.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 sm:p-12">
        <div className="max-w-xl mx-auto text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-surface border border-border text-lime">
            <Calendar className="size-6" />
          </div>
          <h3 className="font-display mt-4 text-xl font-medium text-white uppercase">
            No events scheduled right now
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-silver leading-relaxed">
            New community webinars and city meetups are posted bi-weekly. Enter your email below to get calendar notifications as soon as registration opens.
          </p>
          <div className="mt-6 max-w-md mx-auto">
            <NewsletterForm source="events_page" tone="lime" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {filtered.map((event: EventRow) => {
        // Date parsing for visual date badge
        const dateObj = new Date(event.starts_at)
        const month = dateObj.toLocaleString("en-US", { month: "short" }).toUpperCase()
        const day = dateObj.getDate()

        return (
          <div
            key={event.id}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-silver focus-within:border-lime"
          >
            <div>
              <div className="flex items-start gap-4">
                {/* 56px Calendar Date Block */}
                <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl border border-border bg-surface text-center font-mono">
                  <span className="text-[10px] font-semibold text-lime leading-none">{month}</span>
                  <span className="text-xl font-bold text-white leading-tight mt-0.5">{day}</span>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-mono text-silver uppercase">
                      {event.kind}
                    </span>
                    <span className="rounded-full border border-lime/30 bg-lime/10 px-2.5 py-0.5 text-[11px] font-mono font-medium text-lime">
                      Free RSVP
                    </span>
                  </div>
                  <h2 className="font-display mt-2 text-xl font-medium tracking-tight text-white group-hover:text-lime transition-colors">
                    {event.title}
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-silver line-clamp-2 leading-relaxed">
                {event.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-silver">
                <span>{formatKolkata(event.starts_at)}</span>
                {event.city && (
                  <>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3 text-silver" />
                      {event.city}
                    </span>
                  </>
                )}
              </div>

              <div>
                <RegisterButton eventId={event.id} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function EventsLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-48 rounded-2xl border border-border bg-card animate-pulse" />
      ))}
    </div>
  )
}
