import type React from "react"
import { cn } from "@/lib/utils"

interface SectionContainerProps {
  id?: string
  className?: string
  children: React.ReactNode
  fullWidth?: boolean
  as?: React.ElementType
  style?: React.CSSProperties
}

export function SectionContainer({
  id,
  className,
  children,
  fullWidth = false,
  as: Component = "section",
  style,
  ...props
}: SectionContainerProps & React.HTMLAttributes<HTMLElement>) {
  return (
    <Component
      id={id}
      className={cn("relative py-14 md:py-20", fullWidth ? "w-full" : "container", className)}
      style={style}
      {...props}
    >
      {children}
    </Component>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  align?: "left" | "center" | "right"
  titleClassName?: string
  subtitleClassName?: string
  decorative?: boolean
}

export function SectionHeader({
  title,
  subtitle,
  align = "left",
  titleClassName,
  subtitleClassName,
  decorative = false,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-5 md:mb-6", align === "center" && "text-center", align === "right" && "text-right")}>
      <h2
        className={cn(
          "text-3xl font-medium tracking-tight text-foreground md:text-4xl",
          titleClassName
        )}
        style={{
          borderBottom: decorative ? "1px solid hsl(var(--border))" : undefined,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-base md:text-lg text-secondary-text",
            align === "center" ? "mx-auto max-w-3xl" : "max-w-3xl",
            subtitleClassName,
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

