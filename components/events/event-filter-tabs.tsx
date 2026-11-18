"use client"

import { useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { SlidingTabs, type TabItem } from "@/components/ui-motion/sliding-tabs"

const tabs: TabItem[] = [
  { id: "all", label: "All Sessions" },
  { id: "webinar", label: "Webinars" },
  { id: "meetup", label: "Meetups" },
  { id: "bootcamp", label: "Bootcamps" },
]

interface EventFilterTabsProps {
  activeKind?: string
}

export function EventFilterTabs({ activeKind }: EventFilterTabsProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [, startTransition] = useTransition()

  const currentTab = activeKind || "all"

  function handleTabChange(tabId: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (tabId === "all") {
      params.delete("kind")
    } else {
      params.set("kind", tabId)
    }

    startTransition(() => {
      const query = params.toString()
      router.push(query ? `/events?${query}` : "/events", { scroll: false })
    })
  }

  return (
    <div className="flex items-center">
      <SlidingTabs
        tabs={tabs}
        activeId={currentTab}
        onChange={handleTabChange}
        layoutId="event-filter-pill"
      />
    </div>
  )
}
