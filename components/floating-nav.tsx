"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Home, Code, Briefcase, FolderGit2, GraduationCap, Book, Send, Menu, X, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useLenis } from "@/components/smooth-scroll-provider"
import { useToast } from "@/components/ui/use-toast"

interface NavItem {
  name: string
  href: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  { name: "Home", href: "#", icon: <Home className="h-[18px] w-[18px]" /> },
  { name: "Skills", href: "#skills", icon: <Code className="h-[18px] w-[18px]" /> },
  { name: "Experience", href: "#experience", icon: <Briefcase className="h-[18px] w-[18px]" /> },
  { name: "Projects", href: "#projects", icon: <FolderGit2 className="h-[18px] w-[18px]" /> },
  { name: "Education", href: "#education", icon: <GraduationCap className="h-[18px] w-[18px]" /> },
  { name: "Contact", href: "#contact", icon: <Send className="h-[18px] w-[18px]" /> },
  { name: "Reading List", href: "/reading-list", icon: <Book className="h-[18px] w-[18px]" /> },
]

export default function FloatingNav() {
  const [activeSection, setActiveSection] = useState("")
  const [isVisible, setIsVisible] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()
  const lenis = useLenis()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      // Show nav after scrolling down a bit
      setIsVisible(window.scrollY > 300)

      // Show back to top button after scrolling down further
      setShowBackToTop(window.scrollY > 800)

      // Check if we're on a specific page route (like reading-list)
      const currentPath = window.location.pathname
      if (currentPath === '/reading-list') {
        setActiveSection('reading-list')
        return
      }

      // The active section is the last one whose top has reached the middle of the viewport, so it stays
      // lit through sections that aren't in the nav (like Testimonials) instead of falling back to Home
      const sections = navItems.map((item) => item.href.slice(1)).filter(Boolean)
      // The footer can be too short to ever reach the middle, so the bottom of the page always counts as Contact
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const currentSection = sections.reduce((current, section) => {
        const element = document.getElementById(section)
        if (!element) return current
        if (atBottom || element.getBoundingClientRect().top <= window.innerHeight / 2) return section
        return current
      }, "")

      setActiveSection(currentSection)
    }

    // Initial check needs a small delay to ensure DOM is fully loaded
    setTimeout(() => {
      handleScroll();
    }, 300);

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // If it's an external page (starts with /), let the browser handle it normally
    if (href.startsWith('/')) {
      setIsOpen(false) // Close mobile menu on click
      return
    }

    // If href is just "#", scroll to top
    if (href === "#") {
      e.preventDefault()
      if (lenis) {
        lenis.scrollTo(0, { lerp: 0.05 })
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
      setIsOpen(false) // Close mobile menu on click
      return
    }

    e.preventDefault()

    // If not on the home page, redirect there with the hash anchor
    if (window.location.pathname !== '/') {
      router.push('/' + href)
      setIsOpen(false)
      return
    }

    const element = document.querySelector(href)
    if (element) {
      if (lenis) {
        lenis.scrollTo(element as HTMLElement, { offset: 0, lerp: 0.05 })
      } else {
        element.scrollIntoView({ behavior: "smooth" })
      }
      setIsOpen(false) // Close mobile menu on click
    } else {
      toast({
        title: "Section not found",
        description: `The section "${href}" could not be found on the page.`,
        variant: "destructive",
      })
    }
  }

  return (
    <>
      {/* Desktop floating navigation */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 hidden md:block pt-4 pb-4"
          >
            {/* Full-width blurred band behind the pill, fading out at the bottom so it has no hard edge */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 backdrop-blur-md bg-background/40 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"
            />
            <div className="flex justify-center">
              <div className="backdrop-blur-md bg-background/80 rounded-full border shadow-lg p-1.5">
                <nav className="flex items-center gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleItemClick(e, item.href)}
                    aria-label={item.name}
                    title={item.name}
                    className={cn(
                      "relative px-3 lg:px-4 py-2 rounded-full flex items-center gap-2 whitespace-nowrap transition-all duration-300",
                      (activeSection === item.href.slice(1) || (item.href === '/reading-list' && activeSection === 'reading-list'))
                        ? "text-white bg-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent",
                    )}
                  >
                    {item.icon}
                    {/* Icon-only on tablets, where seven labelled items don't fit */}
                    <span className="hidden lg:inline">{item.name}</span>

                    {(activeSection === item.href.slice(1) || (item.href === '/reading-list' && activeSection === 'reading-list')) && (
                      <motion.span
                        layoutId="activeIndicator"
                        className="absolute inset-0 rounded-full bg-primary -z-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </a>
                ))}
                </nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile floating navigation button */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-50 md:hidden"
          >
            <Button
              size="icon"
              className="h-12 w-12 rounded-full shadow-lg bg-primary text-white"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile navigation menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-50 md:hidden"
          >
            <div className="bg-background/95 backdrop-blur-lg rounded-lg border shadow-lg p-2 flex flex-col gap-1 w-48 max-w-[calc(100vw-2rem)]">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleItemClick(e, item.href)}
                  className={cn(
                    "px-3 py-2 rounded-md flex items-center gap-3 transition-all duration-200",
                    (activeSection === item.href.slice(1) || (item.href === '/reading-list' && activeSection === 'reading-list'))
                      ? "bg-primary/10 text-primary"
                      : "hover:bg-accent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 z-50"
          >
            <Button
              size="icon"
              variant="outline"
              className="h-10 w-10 rounded-full shadow-md bg-background/80 backdrop-blur-sm hover:bg-accent"
              onClick={() => { if (lenis) { lenis.scrollTo(0, { lerp: 0.05 }) } else { window.scrollTo({ top: 0, behavior: "smooth" }) } }}
              title="Back to top"
              aria-label="Back to top"
            >
              <ChevronUp className="h-5 w-5" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

