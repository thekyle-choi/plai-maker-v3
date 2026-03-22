import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const iconBadgeVariants = cva(
  "inline-flex items-center justify-center rounded-lg transition-colors [&>svg]:size-6",
  {
    variants: {
      variant: {
        default:
          "bg-primary-subtle text-primary group-hover:bg-primary-soft",
        secondary:
          "bg-secondary text-secondary-foreground group-hover:bg-secondary/80",
        tertiary:
          "bg-tertiary text-tertiary-foreground group-hover:bg-tertiary/80",
        success:
          "bg-success/10 text-success group-hover:bg-success/20",
        warning:
          "bg-warning/10 text-warning group-hover:bg-warning/20",
        info:
          "bg-info/10 text-info group-hover:bg-info/20",
        destructive:
          "bg-destructive/10 text-destructive group-hover:bg-destructive/20",
        muted:
          "bg-muted text-muted-foreground group-hover:bg-muted-soft",
      },
      size: {
        sm: "p-2 [&>svg]:size-4",
        default: "p-3 [&>svg]:size-6",
        lg: "p-4 [&>svg]:size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function IconBadge({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof iconBadgeVariants>) {
  return (
    <div
      data-slot="icon-badge"
      className={cn(iconBadgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { IconBadge, iconBadgeVariants }
