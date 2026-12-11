import Image from "next/image"
import { ArrowDownRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function RedesignedHero() {
  return (
    <section id="home" className="container grid min-h-[calc(100svh-4rem)] content-center items-center gap-8 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12 md:py-20 lg:gap-16">
      <div>
        <p className="mb-4 font-mono text-xs text-muted-foreground">Based in Bengaluru</p>
        <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.04em]">
          Soumya Singh
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-secondary-text md:text-xl">
          I build web apps and AI workflows.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <a href="#projects">View projects <ArrowDownRight aria-hidden="true" /></a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#contact">Contact</a>
          </Button>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[28rem] aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card sm:aspect-[16/10] md:aspect-[5/4]">
        <Image
          src="/cat.jpg"
          alt="Pixel art of a sleeping cat beside a woodland pond"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 495px) calc(100vw - 48px), 448px"
          className="object-cover object-[center_62%]"
        />
      </div>
    </section>
  )
}
