import Image from "next/image"
import { Download, ExternalLink } from "lucide-react"
import { SectionContainer, SectionHeader } from "@/components/ui/section-container"
import { Button } from "@/components/ui/button"

export default function AboutSection() {
  return (
    <SectionContainer id="about" className="pt-10 md:pt-12">
      <SectionHeader title="About" />

      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-16">
        <div className="max-w-prose space-y-4 text-secondary-text">
          <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            Open to work
          </p>
          <p>
            I&apos;m a web developer, AI enthusiast, and community organizer based in Bengaluru. I completed my
            B.Tech in Computer Science and Engineering at Marwadi University in February 2026.
          </p>
          <p>
            I work with Next.js and open-source tools, and I&apos;ve led technical and STEM education initiatives
            through community programs.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <Button asChild>
              <a href="/CV.pdf" download="Soumya_Singh_Resume.pdf">
                <Download aria-hidden="true" /> Download résumé
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://www.linkedin.com/in/mentrauz-soumyasingh/" target="_blank" rel="noopener noreferrer">
                LinkedIn <ExternalLink aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <div className="relative aspect-[2/1] overflow-hidden rounded-xl border border-border bg-card">
          <Image src="/hello.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 440px" className="object-cover object-center" />
        </div>
      </div>
    </SectionContainer>
  )
}
