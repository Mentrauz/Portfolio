"use client"

import { useIsClient } from "@/hooks/use-is-client"
import { colorThemes, useExtendedTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"

const modes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]

export function ThemePreview() {
  const { theme, setTheme, colorTheme, setColorTheme } = useExtendedTheme()
  const mounted = useIsClient()

  return (
    <div className="space-y-4">
      <fieldset disabled={!mounted}>
        <legend className="mb-2 text-sm font-medium">Appearance</legend>
        <div className="flex flex-wrap gap-2">
          {modes.map(({ value, label }) => (
            <Button
              key={value}
              type="button"
              variant={mounted && theme === value ? "secondary" : "outline"}
              size="sm"
              aria-pressed={mounted && theme === value}
              onClick={() => setTheme(value)}
            >
              {label}
            </Button>
          ))}
        </div>
      </fieldset>
      <fieldset disabled={!mounted}>
        <legend className="mb-2 text-sm font-medium">Accent color</legend>
        <div className="grid grid-cols-2 gap-1">
          {colorThemes.map((option) => (
            <Button
              key={option}
              type="button"
              variant={mounted && colorTheme === option ? "secondary" : "ghost"}
              size="sm"
              aria-pressed={mounted && colorTheme === option}
              onClick={() => setColorTheme(option)}
              className="justify-start capitalize"
            >
              <span className={`theme-${option} size-3 shrink-0 rounded-sm bg-primary`} aria-hidden="true" />
              {option === "default" ? "Terracotta" : option}
            </Button>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
