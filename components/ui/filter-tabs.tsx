"use client"

import type { LucideIcon } from "lucide-react"
import { TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

export interface FilterTab {
  id: string
  label: string
  shortLabel?: string
  icon: LucideIcon
}

interface FilterTabsProps {
  tabs: FilterTab[]
  ariaLabel: string
  className?: string
}

export function FilterTabs({ tabs, ariaLabel, className }: FilterTabsProps) {
  return (
    <TabsList
      aria-label={ariaLabel}
      className={cn("h-auto w-full flex-wrap justify-start gap-1 rounded-xl border border-border bg-muted/40 p-1", className)}
    >
      {tabs.map(({ id, label, shortLabel, icon: Icon }) => (
        <TabsTrigger
          key={id}
          value={id}
          className="min-h-11 flex-auto gap-2 rounded-lg px-3 transition-colors hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none"
        >
          <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
          {shortLabel ? (
            <>
              <span className="sm:hidden">{shortLabel}</span>
              <span className="hidden sm:inline">{label}</span>
            </>
          ) : label}
        </TabsTrigger>
      ))}
    </TabsList>
  )
}
