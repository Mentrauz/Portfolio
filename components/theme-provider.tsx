"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { ThemeProvider as NextThemesProvider, useTheme, type ThemeProviderProps } from "next-themes"

export const colorThemes = ["default", "ocean", "forest", "sunset", "lavender", "monochrome"] as const
export type ColorTheme = typeof colorThemes[number]

const ColorThemeContext = createContext<{
  colorTheme: ColorTheme
  setColorTheme: (value: ColorTheme) => void
} | null>(null)

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [colorTheme, setColorTheme] = useState<ColorTheme>(() => {
    if (typeof window === "undefined") return "default"

    const saved = window.localStorage.getItem("color-theme")
    return colorThemes.find((option) => option === saved) ?? "default"
  })

  useEffect(() => {
    const classes = document.documentElement.classList
    classes.remove(...colorThemes.map((option) => `theme-${option}`))
    classes.add(`theme-${colorTheme}`)
    window.localStorage.setItem("color-theme", colorTheme)
  }, [colorTheme])

  return (
    <NextThemesProvider {...props}>
      <ColorThemeContext.Provider value={{ colorTheme, setColorTheme }}>
        {children}
      </ColorThemeContext.Provider>
    </NextThemesProvider>
  )
}

export function useExtendedTheme() {
  const mode = useTheme()
  const accent = useContext(ColorThemeContext)

  if (!accent) throw new Error("Theme controls require ThemeProvider")

  return { ...mode, ...accent }
}
