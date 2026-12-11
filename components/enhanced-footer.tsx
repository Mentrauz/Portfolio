"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Mail, ArrowUp, MapPin, Phone, Calendar } from "lucide-react"
import { siGithub } from "simple-icons"
import { ThemePreview } from "@/components/theme-preview"
import { Tooltip } from "@/components/ui/animated-tooltip"
import Image from "next/image"

export default function EnhancedFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="contact"
      className="border-t border-border bg-card py-12"
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="mb-4 text-xl font-medium">Soumya Singh</div>
            <p className="text-secondary-text mb-6 font-medium">
              Web Developer specializing in Next.js, learning ML and DevOps.
            </p>

            <div className="flex flex-wrap gap-3">
              <SocialButton
                icon={
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={siGithub.path} />
                  </svg>
                }
                url="https://github.com/Mentrauz"
                label="GitHub"
                tooltipContent={
                  <div className="w-[600px] h-auto">
                    <Image
                      src="/github.png"
                      alt="GitHub Profile"
                      width={600}
                      height={400}
                      className="rounded-lg object-cover w-full h-auto"
                      style={{ width: "100%", height: "auto" }}
                    />
                  </div>
                }
              />
              <SocialButton
                icon={
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                }
                url="https://www.linkedin.com/in/mentrauz-soumyasingh/"
                label="LinkedIn"
                tooltipContent={
                  <div className="w-[500px] h-auto">
                    <Image
                      src="/linkedin.png"
                      alt="LinkedIn Profile"
                      width={500}
                      height={300}
                      className="rounded-lg object-cover w-full h-auto"
                      style={{ width: "100%", height: "auto" }}
                    />
                  </div>
                }
              />
              <SocialButton
                icon={
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                }
                url="https://twitter.com/mentrauz"
                label="Twitter"
                tooltipContent={
                  <div className="w-[400px] h-auto">
                    <Image
                      src="/twitter.png"
                      alt="Twitter Profile"
                      width={400}
                      height={300}
                      className="rounded-lg object-cover w-full h-auto"
                      style={{ width: "100%", height: "auto" }}
                    />
                  </div>
                }
              />
              <SocialButton
                icon={<Mail className="h-5 w-5" />}
                url="mailto:11soumyasingh2@gmail.com"
                label="Email"
              />
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <FooterLink href="#home" label="Home" />
              <FooterLink href="#skills" label="Skills" />
              <FooterLink href="#experience" label="Experience" />
              <FooterLink href="#projects" label="Projects" />
              <FooterLink href="#education" label="Education" />
              <FooterLink href="#contact" label="Contact" />
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-secondary-text">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0 break-all font-medium">11soumyasingh2@gmail.com</span>
              </li>
              <li className="flex items-center gap-3 text-secondary-text">
                <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="font-medium">+91 9641564644</span>
              </li>
              <li className="flex items-center gap-3 text-secondary-text">
                <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="font-medium">Bengaluru, India</span>
              </li>
              <li className="flex items-center gap-3 text-secondary-text">
                <Calendar className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="font-medium">Available for projects</span>
              </li>
            </ul>
          </div>

          <div>
            <ThemePreview />
          </div>
        </div>

        <div className="border-t border-border/30 pt-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-secondary-text mb-4 md:mb-0 font-medium">
            © {currentYear} Soumya Singh. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              asChild
            >
              <a href="#home" aria-label="Scroll to top"><ArrowUp aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}

interface SocialButtonProps {
  icon: React.ReactNode
  url: string
  label: string
  tooltipContent?: React.ReactNode
}

function SocialButton({ icon, url, label, tooltipContent }: SocialButtonProps) {
  const button = (
    <Button
      variant="outline"
      size="icon"
      asChild
    >
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
        {icon}
      </a>
    </Button>
  )

  if (tooltipContent) {
    return (
      <Tooltip content={tooltipContent}>
        {button}
      </Tooltip>
    )
  }

  return button
}

interface FooterLinkProps {
  href: string
  label: string
}

function FooterLink({ href, label }: FooterLinkProps) {
  return (
    <li>
      <a
        href={href}
        className="text-secondary-text hover:text-primary transition-colors duration-200 inline-block font-medium hover:underline"
      >
        {label}
      </a>
    </li>
  )
}
