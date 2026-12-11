"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { Button } from "@/components/ui/button"
import { rafThrottle } from "@/lib/throttle"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Home", section: "home" },
  { name: "Skills", section: "skills" },
  { name: "Experience", section: "experience" },
  { name: "Projects", section: "projects" },
  { name: "Education", section: "education" },
  { name: "Contact", section: "contact" },
]

export default function ResponsiveHeader() {
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState("home")
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = navItems.map(({ section }) => document.getElementById(section))
    const update = rafThrottle(() => {
      setIsScrolled(window.scrollY > 48)
      const threshold = window.innerHeight / 3
      const current = sections.findLast((section) => section && section.getBoundingClientRect().top <= threshold)
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActiveSection(atBottom && sections.at(-1) ? "contact" : current?.id ?? "home")
    })

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [pathname])

  const links = [
    ...navItems.map(({ name, section }) => ({
      name,
      href: `/#${section}`,
      active: pathname === "/" && activeSection === section,
      current: section === "home" ? "page" as const : "location" as const,
    })),
    { name: "Reading list", href: "/reading-list", active: pathname === "/reading-list", current: "page" as const },
  ]

  function renderLinks() {
    return links.map(({ name, href, active, current }) => (
      <Link
        key={href}
        href={href}
        aria-current={active ? current : undefined}
        onClick={() => setMenuOpen(false)}
        className={cn("flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md px-2 text-sm transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring", active ? "text-foreground" : "text-secondary-text")}
      >
        {active && <span className="pixel-mark" aria-hidden="true" />}
        {name}
      </Link>
    ))
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background">
      <div className={cn("container flex items-center justify-between gap-4", isScrolled ? "h-14" : "h-16")}>
        <Link href="/#home" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 whitespace-nowrap rounded-md font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
          <span className="pixel-mark" aria-hidden="true" />
          Soumya Singh
        </Link>

        <nav aria-label="Main" className="hidden items-center xl:flex">
          {renderLinks()}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-11 xl:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-navigation" : undefined}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Main" className="container grid max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border py-3 xl:hidden">
          {renderLinks()}
        </nav>
      )}
    </header>
  )
}
