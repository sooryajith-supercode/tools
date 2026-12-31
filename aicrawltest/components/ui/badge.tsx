import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#178582] text-[#FBFAF6]",
        secondary: "bg-[#E2DBCB] text-[#2E3B4A]",
        destructive: "bg-[#b53333]/10 text-[#b53333]",
        outline: "border border-[#E2DBCB] text-[#3E4C5C]",
        success: "bg-[#3a7c52]/10 text-[#3a7c52]",
        warning: "bg-[#8a6a1a]/10 text-[#8a6a1a]",
        error: "bg-[#b53333]/10 text-[#b53333]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
