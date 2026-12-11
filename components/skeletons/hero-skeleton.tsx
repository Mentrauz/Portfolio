import { Skeleton } from "@/components/ui/skeleton"

export function HeroSkeleton() {
  return (
    <div aria-hidden="true" className="container grid min-h-[calc(100svh-4rem)] content-center items-center gap-8 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12 md:py-20 lg:gap-16">
      <div>
        <Skeleton className="mb-4 h-4 w-32" />
        <Skeleton className="h-12 w-full max-w-md md:h-16" />
        <Skeleton className="mt-5 h-6 w-full max-w-sm" />
        <div className="mt-8 flex gap-3">
          <Skeleton className="h-12 w-36" />
          <Skeleton className="h-12 w-24" />
        </div>
      </div>
      <Skeleton className="mx-auto w-full max-w-[28rem] aspect-[4/3] rounded-2xl sm:aspect-[16/10] md:aspect-[5/4]" />
    </div>
  )
}
